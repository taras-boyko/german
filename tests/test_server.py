from __future__ import annotations

import json
import tempfile
import threading
import unittest
from http.client import HTTPConnection
from pathlib import Path

import server

FIXTURE_PATH = Path(__file__).resolve().parent / "fixtures" / "state-parity.json"
FIXTURES = json.loads(FIXTURE_PATH.read_text(encoding="utf-8"))


class ServerStateParityTests(unittest.TestCase):
    def test_recent_variants_preserves_pools_over_100(self) -> None:
        case = FIXTURES["recentVariantsOver100"]
        current = server.normalize_history(case["current"])
        incoming_ids = [f"v{index:03d}" for index in range(1, case["incomingCount"] + 1)]
        incoming = server.normalize_history(
            {
                "version": 5,
                "lessons": {},
                "recentVariants": {case["sequenceId"]: incoming_ids},
            }
        )
        merged = server.merge_history(current, incoming)
        self.assertEqual(
            len(merged["recentVariants"][case["sequenceId"]]),
            case["expectedCount"],
        )

    def test_timestamp_comparison_respects_timezone_offsets(self) -> None:
        case = FIXTURES["timezoneTimestamps"]
        current = server.normalize_history(case["current"])
        incoming = server.normalize_history(case["incomingOlderWithPlusOffset"])
        merged = server.merge_history(current, incoming)
        self.assertEqual(
            merged["lessons"]["w-questions"]["lastPracticedAt"],
            case["expected"]["lastPracticedAt"],
        )
        self.assertEqual(
            merged["activeSession"]["sequenceId"],
            case["expected"]["activeSequenceId"],
        )
        self.assertIsNone(
            merged["suspendedSessions"]["w-questions::w-practice"]["session"]
        )

    def test_device_contributions_accumulate_across_devices(self) -> None:
        case = FIXTURES["deviceContributionsMerge"]
        current = server.normalize_history(case["current"])
        incoming = server.normalize_history(case["incoming"])
        merged = server.merge_history(current, incoming)
        lesson = merged["lessons"]["w-questions"]
        self.assertEqual(lesson["attempts"], case["expected"]["attempts"])
        self.assertEqual(lesson["firstAttempts"], case["expected"]["firstAttempts"])
        self.assertEqual(
            lesson["firstAttemptCorrect"], case["expected"]["firstAttemptCorrect"]
        )
        self.assertEqual(lesson["completedLearn"], case["expected"]["completedLearn"])
        self.assertEqual(
            lesson["masteredPractice"], case["expected"]["masteredPractice"]
        )
        self.assertEqual(
            lesson["learnedTargets"]["s1"], case["expected"]["learnedTargetsS1"]
        )
        self.assertEqual(
            merged["activityByDate"]["2026-04-01"]["attempts"],
            case["expected"]["day1Attempts"],
        )
        self.assertEqual(
            merged["activityByDate"]["2026-04-02"]["attempts"],
            case["expected"]["day2Attempts"],
        )
        self.assertEqual(
            merged["activityByDate"]["2026-04-02"]["mastered"],
            case["expected"]["day2Mastered"],
        )

    def test_pending_completions_reconcile_resolved_entries(self) -> None:
        case = FIXTURES["pendingCompletionReconciliation"]
        current = server.normalize_history(case["current"])
        incoming = server.normalize_history(case["incoming"])
        merged = server.merge_history(current, incoming)
        self.assertEqual(merged["pendingCompletion"]["id"], case["expectedPendingId"])
        self.assertEqual(
            merged["pendingCompletionUpdatedAt"], case["expectedUpdatedAt"]
        )

    def test_version_two_migration_clamps_correct_answers(self) -> None:
        case = FIXTURES["versionTwoMigration"]
        migrated = server.normalize_history(case["input"])
        lesson = migrated["lessons"]["w-questions"]
        self.assertEqual(migrated["version"], case["expected"]["version"])
        self.assertEqual(lesson["attempts"], case["expected"]["attempts"])
        self.assertEqual(lesson["firstAttempts"], case["expected"]["firstAttempts"])
        self.assertEqual(
            lesson["firstAttemptCorrect"], case["expected"]["firstAttemptCorrect"]
        )
        self.assertEqual(lesson["completedLearn"], case["expected"]["completedLearn"])
        self.assertEqual(
            migrated["activityByDate"]["2026-03-01"]["attempts"],
            case["expected"]["dayAttempts"],
        )

    def test_future_version_raises_unsupported_error(self) -> None:
        with self.assertRaises(server.UnsupportedHistoryVersion):
            server.normalize_history({"version": 99, "lessons": {}})


class ServerHttpApiTests(unittest.TestCase):
    def setUp(self) -> None:
        self.tmpdir = tempfile.TemporaryDirectory()
        self.history_path = Path(self.tmpdir.name) / "lesson-history.json"
        self.httpd = server.create_server("127.0.0.1", 0, history_path=self.history_path, quiet=True)
        self.port = self.httpd.server_address[1]
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self) -> None:
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=2)
        self.tmpdir.cleanup()

    def request(
        self, method: str, path: str, body: bytes | None = None, headers: dict[str, str] | None = None
    ) -> tuple[int, bytes]:
        conn = HTTPConnection("127.0.0.1", self.port, timeout=5)
        try:
            conn.request(method, path, body=body, headers=headers or {})
            response = conn.getresponse()
            return response.status, response.read()
        finally:
            conn.close()

    def test_get_and_put_history_persists_to_disk(self) -> None:
        status, payload = self.request("GET", "/api/lesson-history")
        self.assertEqual(status, 200)
        initial = json.loads(payload)
        self.assertEqual(initial["version"], 5)

        update = FIXTURES["deviceContributionsMerge"]["current"]
        raw = json.dumps(update).encode("utf-8")
        status, _ = self.request(
            "PUT",
            "/api/lesson-history",
            body=raw,
            headers={"Content-Type": "application/json", "Content-Length": str(len(raw))},
        )
        self.assertEqual(status, 204)
        self.assertTrue(self.history_path.exists())

        status, payload = self.request("GET", "/api/lesson-history")
        self.assertEqual(status, 200)
        stored = json.loads(payload)
        self.assertEqual(stored["lessons"]["w-questions"]["attempts"], 5)

    def test_put_rejects_bad_json_and_oversized_payload(self) -> None:
        bad = b"{not-json"
        status, _ = self.request(
            "PUT",
            "/api/lesson-history",
            body=bad,
            headers={"Content-Length": str(len(bad))},
        )
        self.assertEqual(status, 400)

        status, _ = self.request(
            "PUT",
            "/api/lesson-history",
            body=b"",
            headers={"Content-Length": str(server.MAX_HISTORY_BYTES + 1)},
        )
        self.assertEqual(status, 413)

    def test_future_version_on_disk_blocks_put_with_409(self) -> None:
        self.httpd.shutdown()
        self.httpd.server_close()
        self.thread.join(timeout=2)

        self.history_path.write_text(
            json.dumps({"version": 99, "lessons": {}}), encoding="utf-8"
        )
        self.httpd = server.create_server("127.0.0.1", 0, history_path=self.history_path, quiet=True)
        self.port = self.httpd.server_address[1]
        self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
        self.thread.start()

        status, payload = self.request("GET", "/api/lesson-history")
        self.assertEqual(status, 200)
        self.assertEqual(json.loads(payload)["version"], 99)

        raw = json.dumps(server.empty_history()).encode("utf-8")
        status, _ = self.request(
            "PUT",
            "/api/lesson-history",
            body=raw,
            headers={"Content-Length": str(len(raw))},
        )
        self.assertEqual(status, 409)

    def test_static_allowlist_serves_app_and_blocks_private_paths(self) -> None:
        for allowed in (
            "/",
            "/index.html",
            "/styles.css",
            "/lesson-journey.css",
            "/src/main.js",
            "/src/ui/app.js",
            "/src/data/index.js",
        ):
            status, _ = self.request("GET", allowed)
            self.assertEqual(status, 200, allowed)

        for blocked in (
            "/app.js",
            "/script.js",
            "/data/lesson-history.json",
            "/.git/HEAD",
            "/tests/test_server.py",
            "/server.py",
            "/docs/project-constitution.md",
            "/../etc/passwd",
        ):
            status, _ = self.request("GET", blocked)
            self.assertEqual(status, 404, blocked)


if __name__ == "__main__":
    unittest.main()
