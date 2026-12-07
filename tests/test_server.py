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

    def test_clock_skew_resolution_does_not_resurrect_completion(self) -> None:
        case = FIXTURES["clockSkewCompletionResolution"]
        merged = server.merge_history(
            server.normalize_history(case["current"]),
            server.normalize_history(case["incoming"]),
        )
        self.assertIsNone(merged["pendingCompletion"])
        self.assertEqual(merged["pendingCompletions"], {})

    def test_edge_timestamps_match_utc_and_deterministic_sort(self) -> None:
        case = FIXTURES["edgeTimestampsParity"]
        merged = server.merge_history(
            server.normalize_history(case["current"]),
            server.normalize_history(case["incoming"]),
        )
        self.assertEqual(
            merged["lessons"]["w-questions"]["lastPracticedAt"],
            case["expected"]["lastPracticedAt"],
        )
        self.assertEqual(
            merged["pendingCompletion"]["id"],
            case["expected"]["pendingId"],
        )

    def test_resolved_completions_and_tombstones_are_bounded(self) -> None:
        case = FIXTURES["boundedTombstonesAndResolved"]
        resolved = {
            f"c-{index:04d}": f"2026-04-01T{index // 60:02d}:{index % 60:02d}:00Z"
            for index in range(case["resolvedCount"])
        }
        suspended = {
            f"lesson::tomb-{index:04d}": {
                "session": None,
                "updatedAt": f"2026-04-01T{index // 60:02d}:{index % 60:02d}:00Z",
            }
            for index in range(case["tombstoneCount"])
        }
        for index in range(case["activeSuspendedCount"]):
            suspended[f"lesson::active-{index}"] = {
                "session": {
                    "lessonId": "w-questions",
                    "sequenceId": f"s-{index}",
                    "mode": "practice",
                    "order": ["c1"],
                    "index": 0,
                },
                "updatedAt": f"2025-01-01T00:0{index}:00Z",
            }
        normalized = server.normalize_history(
            {
                "version": 5,
                "lessons": {},
                "resolvedCompletions": resolved,
                "suspendedSessions": suspended,
            }
        )
        self.assertEqual(
            len(normalized["resolvedCompletions"]),
            case["expectedResolvedLimit"],
        )
        self.assertIn(f"c-{case['resolvedCount'] - 1:04d}", normalized["resolvedCompletions"])
        self.assertNotIn("c-0000", normalized["resolvedCompletions"])
        tombstones = [
            key
            for key, entry in normalized["suspendedSessions"].items()
            if entry["session"] is None
        ]
        actives = [
            key
            for key, entry in normalized["suspendedSessions"].items()
            if entry["session"] is not None
        ]
        self.assertEqual(len(tombstones), case["expectedTombstoneLimit"])
        self.assertEqual(len(actives), case["activeSuspendedCount"])
        self.assertIn(f"lesson::tomb-{case['tombstoneCount'] - 1:04d}", tombstones)
        self.assertNotIn("lesson::tomb-0000", tombstones)

    def test_non_v5_versions_raise_unsupported_error(self) -> None:
        for bad_version in (None, 1, 2, 3, 4, 99):
            payload = {"lessons": {}} if bad_version is None else {"version": bad_version, "lessons": {}}
            with self.assertRaises(server.UnsupportedHistoryVersion):
                server.normalize_history(payload)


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

    def test_unsupported_version_on_disk_blocks_put_with_409_and_non_v5_put_returns_400(self) -> None:
        raw_v4 = json.dumps({"version": 4, "lessons": {}}).encode("utf-8")
        status, _ = self.request(
            "PUT",
            "/api/lesson-history",
            body=raw_v4,
            headers={"Content-Length": str(len(raw_v4))},
        )
        self.assertEqual(status, 400)

        for bad_disk_version in (99, 2):
            self.httpd.shutdown()
            self.httpd.server_close()
            self.thread.join(timeout=2)

            self.history_path.write_text(
                json.dumps({"version": bad_disk_version, "lessons": {}}), encoding="utf-8"
            )
            self.httpd = server.create_server("127.0.0.1", 0, history_path=self.history_path, quiet=True)
            self.port = self.httpd.server_address[1]
            self.thread = threading.Thread(target=self.httpd.serve_forever, daemon=True)
            self.thread.start()

            status, payload = self.request("GET", "/api/lesson-history")
            self.assertEqual(status, 200)
            self.assertEqual(json.loads(payload)["version"], bad_disk_version)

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
