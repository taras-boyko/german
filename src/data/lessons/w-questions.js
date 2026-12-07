import { selectCards } from "../shared.js";

const cardsByKey = {
  "w-questions-learn:warum:15ubv79:recall:65cd0g": {"word":"Warum?","translation":"Чому?","category":"QUESTION WORD","filter":"time","example":"Warum fährst du heute mit dem Bus?","exampleTranslation":"Чому ти сьогодні їдеш автобусом?","id":"w-questions-learn:warum:15ubv79:recall:65cd0g","targetId":"w-questions-learn:warum:15ubv79","type":"recall","promptText":"Чому?","response":{"mode":"text","scope":"word","accepted":["Warum?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:wer:17t586p:recall:s3ci1v": {"word":"Wer?","translation":"Хто?","category":"QUESTION WORD","filter":"basics","example":"Wer ist das?","exampleTranslation":"Хто це?","id":"w-questions-learn:wer:17t586p:recall:s3ci1v","targetId":"w-questions-learn:wer:17t586p","type":"recall","promptText":"Хто?","response":{"mode":"text","scope":"word","accepted":["Wer?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:was:152t4m7:recall:arczd5": {"word":"Was?","translation":"Що?","category":"QUESTION WORD","filter":"basics","example":"Was machst du heute Abend?","exampleTranslation":"Що ти робиш сьогодні ввечері?","id":"w-questions-learn:was:152t4m7:recall:arczd5","targetId":"w-questions-learn:was:152t4m7","type":"recall","promptText":"Що?","response":{"mode":"text","scope":"word","accepted":["Was?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:wohin:18blwch:recall:15a8677": {"word":"Wohin?","translation":"Куди?","category":"PLACE & DIRECTION","filter":"place","example":"Wohin fährst du morgen?","exampleTranslation":"Куди ти їдеш завтра?","id":"w-questions-learn:wohin:18blwch:recall:15a8677","targetId":"w-questions-learn:wohin:18blwch","type":"recall","promptText":"Куди?","response":{"mode":"text","scope":"word","accepted":["Wohin?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:wann:1p8qzh:recall:1tguctv": {"word":"Wann?","translation":"Коли?","category":"TIME & REASON","filter":"time","example":"Wann kommst du nach Hause?","exampleTranslation":"Коли ти приходиш додому?","id":"w-questions-learn:wann:1p8qzh:recall:1tguctv","targetId":"w-questions-learn:wann:1p8qzh","type":"recall","promptText":"Коли?","response":{"mode":"text","scope":"word","accepted":["Wann?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:wie:hzmnv0:recall:wipgag": {"word":"Wie?","translation":"Як?","category":"QUESTION WORD","filter":"basics","example":"Wie geht es dir?","exampleTranslation":"Як у тебе справи?","id":"w-questions-learn:wie:hzmnv0:recall:wipgag","targetId":"w-questions-learn:wie:hzmnv0","type":"recall","promptText":"Як?","response":{"mode":"text","scope":"word","accepted":["Wie?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:wo:fike0k:recall:1aofru": {"word":"Wo?","translation":"Де?","category":"PLACE & DIRECTION","filter":"place","example":"Wo liegt das Buch?","exampleTranslation":"Де лежить книга?","id":"w-questions-learn:wo:fike0k:recall:1aofru","targetId":"w-questions-learn:wo:fike0k","type":"recall","promptText":"Де?","response":{"mode":"text","scope":"word","accepted":["Wo?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:woher:bzlz5j:recall:1hwcehz": {"word":"Woher?","translation":"Звідки?","category":"PLACE & DIRECTION","filter":"place","example":"Woher kommst du?","exampleTranslation":"Звідки ти?","id":"w-questions-learn:woher:bzlz5j:recall:1hwcehz","targetId":"w-questions-learn:woher:bzlz5j","type":"recall","promptText":"Звідки?","response":{"mode":"text","scope":"word","accepted":["Woher?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:welche:2jq1lv:recall:1gkqmnu": {"word":"Welche?","translation":"Котрий / яка / яке?","category":"QUESTION WORD","filter":"basics","example":"Welche Sprache sprichst du?","exampleTranslation":"Якою мовою ти розмовляєш?","id":"w-questions-learn:welche:2jq1lv:recall:1gkqmnu","targetId":"w-questions-learn:welche:2jq1lv","type":"recall","promptText":"Котрий / яка / яке?","response":{"mode":"text","scope":"word","accepted":["Welche?"],"caseSensitive":false,"punctuationSensitive":false}},
  "w-questions-learn:wie-viele:1sw9ncp:recall:pfru4u": {"word":"Wie viele?","translation":"Скільки?","category":"QUESTION WORD","filter":"basics","example":"Wie viele Katzen habt ihr?","exampleTranslation":"Скільки у вас котів?","id":"w-questions-learn:wie-viele:1sw9ncp:recall:pfru4u","targetId":"w-questions-learn:wie-viele:1sw9ncp","type":"recall","promptText":"Скільки?","response":{"mode":"text","scope":"phrase","accepted":["Wie viele?"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"Warum?","translation":"Чому?","category":"QUESTION WORD","filter":"time","example":"Warum fährst du heute mit dem Bus?","exampleTranslation":"Чому ти сьогодні їдеш автобусом?"},
  {"word":"Wer?","translation":"Хто?","category":"QUESTION WORD","filter":"basics","example":"Wer ist das?","exampleTranslation":"Хто це?"},
  {"word":"Was?","translation":"Що?","category":"QUESTION WORD","filter":"basics","example":"Was machst du heute Abend?","exampleTranslation":"Що ти робиш сьогодні ввечері?"},
  {"word":"Wohin?","translation":"Куди?","category":"PLACE & DIRECTION","filter":"place","example":"Wohin fährst du morgen?","exampleTranslation":"Куди ти їдеш завтра?"},
  {"word":"Wann?","translation":"Коли?","category":"TIME & REASON","filter":"time","example":"Wann kommst du nach Hause?","exampleTranslation":"Коли ти приходиш додому?"},
  {"word":"Wie?","translation":"Як?","category":"QUESTION WORD","filter":"basics","example":"Wie geht es dir?","exampleTranslation":"Як у тебе справи?"},
  {"word":"Wo?","translation":"Де?","category":"PLACE & DIRECTION","filter":"place","example":"Wo liegt das Buch?","exampleTranslation":"Де лежить книга?"},
  {"word":"Woher?","translation":"Звідки?","category":"PLACE & DIRECTION","filter":"place","example":"Woher kommst du?","exampleTranslation":"Звідки ти?"},
  {"word":"Welche?","translation":"Котрий / яка / яке?","category":"QUESTION WORD","filter":"basics","example":"Welche Sprache sprichst du?","exampleTranslation":"Якою мовою ти розмовляєш?"},
  {"word":"Wie viele?","translation":"Скільки?","category":"QUESTION WORD","filter":"basics","example":"Wie viele Katzen habt ihr?","exampleTranslation":"Скільки у вас котів?"}
];

export default {
  "title": "Питальні слова",
  "label": "Питальні слова",
  "badge": "W",
  "tip": "W-questions always come first in a question, followed by the verb.",
  "guide": {
    "title": "W-Fragen: запитання",
    "intro": "Оберіть питальне слово відповідно до потрібної інформації, а потім побудуйте речення навколо відмінюваного дієслова.",
    "rules": [
      {
        "detail": "Питальне слово стоїть на першому місці, а відмінюване дієслово — на другому: Wo wohnst du?",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Wo"
              },
              {
                "role": "verb",
                "text": "wohnst"
              },
              {
                "role": "middle",
                "text": "du"
              }
            ]
          ]
        }
      },
      {
        "detail": "Підмет зазвичай стоїть після дієслова: Wann kommt ihr? Решта інформації йде далі.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Wann"
              },
              {
                "role": "verb",
                "text": "kommt"
              },
              {
                "role": "middle",
                "text": "ihr"
              }
            ]
          ]
        }
      },
      "Використовуйте wo для місця, wohin для руху до місця, а woher — для місця, звідки хтось прибуває.",
      "На W-Fragen не можна відповісти лише ja або nein: вони потребують конкретної інформації."
    ]
  },
  "id": "w-questions",
  "catalog": {"title":"Питальні слова","germanTitle":"W-Fragen","outcome":"Добирати потрібне питальне слово й ставити запитання німецькою.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "w-questions-learn",
      "title": "Вивчення питальних слів",
      "objective": "Прочитайте кожне питальне слово з прикладом, а потім перевірте, як ви їх запам’ятали.",
      "mode": "learn",
      "chapter": "Питальні слова",
      "phase": "Вивчення",
      "progressId": "w-questions:learn",
      cards: selectCards(cardsByKey, [
        "w-questions-learn:warum:15ubv79:recall:65cd0g",
        "w-questions-learn:wer:17t586p:recall:s3ci1v",
        "w-questions-learn:was:152t4m7:recall:arczd5",
        "w-questions-learn:wohin:18blwch:recall:15a8677",
        "w-questions-learn:wann:1p8qzh:recall:1tguctv",
        "w-questions-learn:wie:hzmnv0:recall:wipgag",
        "w-questions-learn:wo:fike0k:recall:1aofru",
        "w-questions-learn:woher:bzlz5j:recall:1hwcehz",
        "w-questions-learn:welche:2jq1lv:recall:1gkqmnu",
        "w-questions-learn:wie-viele:1sw9ncp:recall:pfru4u"
      ]),
    },
    {
      "id": "w-questions-practice",
      "title": "Практика питальних слів",
      "objective": "Пригадайте всі питальні слова в змішаному підході. Повторюйте набір, щоб краще розрізняти типи запитань.",
      "mode": "input",
      "chapter": "Питальні слова",
      "phase": "Практика",
      "progressId": "w-questions:practice",
      cards: selectCards(cardsByKey, [
        ["w-questions-learn:warum:15ubv79:recall:65cd0g",{"id":"w-questions-practice:warum:15ubv79:recall:65cd0g","targetId":"w-questions-practice:warum:15ubv79"}],
        ["w-questions-learn:wer:17t586p:recall:s3ci1v",{"id":"w-questions-practice:wer:17t586p:recall:s3ci1v","targetId":"w-questions-practice:wer:17t586p"}],
        ["w-questions-learn:was:152t4m7:recall:arczd5",{"id":"w-questions-practice:was:152t4m7:recall:arczd5","targetId":"w-questions-practice:was:152t4m7"}],
        ["w-questions-learn:wohin:18blwch:recall:15a8677",{"id":"w-questions-practice:wohin:18blwch:recall:15a8677","targetId":"w-questions-practice:wohin:18blwch"}],
        ["w-questions-learn:wann:1p8qzh:recall:1tguctv",{"id":"w-questions-practice:wann:1p8qzh:recall:1tguctv","targetId":"w-questions-practice:wann:1p8qzh"}],
        ["w-questions-learn:wie:hzmnv0:recall:wipgag",{"id":"w-questions-practice:wie:hzmnv0:recall:wipgag","targetId":"w-questions-practice:wie:hzmnv0"}],
        ["w-questions-learn:wo:fike0k:recall:1aofru",{"id":"w-questions-practice:wo:fike0k:recall:1aofru","targetId":"w-questions-practice:wo:fike0k"}],
        ["w-questions-learn:woher:bzlz5j:recall:1hwcehz",{"id":"w-questions-practice:woher:bzlz5j:recall:1hwcehz","targetId":"w-questions-practice:woher:bzlz5j"}],
        ["w-questions-learn:welche:2jq1lv:recall:1gkqmnu",{"id":"w-questions-practice:welche:2jq1lv:recall:1gkqmnu","targetId":"w-questions-practice:welche:2jq1lv"}],
        ["w-questions-learn:wie-viele:1sw9ncp:recall:pfru4u",{"id":"w-questions-practice:wie-viele:1sw9ncp:recall:pfru4u","targetId":"w-questions-practice:wie-viele:1sw9ncp"}]
      ]),
    },
  ],
};
