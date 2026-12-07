import { selectCards } from "../shared.js";

const cardsByKey = {
  "everyday-routine-learn:zuerst:jtadei:recall:qn5mei": {"word":"zuerst","translation":"спочатку","category":"ALLTAG · ABLAUF","example":"Zuerst lese ich den Text.","exampleTranslation":"Спочатку я читаю текст.","id":"everyday-routine-learn:zuerst:jtadei:recall:qn5mei","targetId":"everyday-routine-learn:zuerst:jtadei","type":"recall","promptText":"спочатку","response":{"mode":"text","scope":"word","accepted":["zuerst"],"caseSensitive":false,"punctuationSensitive":false}},
  "everyday-routine-learn:danach:x5rtrr:recall:1xyapq": {"word":"danach","translation":"після цього","category":"ALLTAG · ABLAUF","example":"Danach mache ich die Aufgabe.","exampleTranslation":"Після цього я роблю завдання.","id":"everyday-routine-learn:danach:x5rtrr:recall:1xyapq","targetId":"everyday-routine-learn:danach:x5rtrr","type":"recall","promptText":"після цього","response":{"mode":"text","scope":"word","accepted":["danach"],"caseSensitive":false,"punctuationSensitive":false}},
  "everyday-routine-learn:anfangen:1sn5plf:recall:afmkbw": {"word":"anfangen","translation":"починати","category":"ALLTAG · VERB","example":"Der Kurs fängt um neun Uhr an.","exampleTranslation":"Курс починається о дев'ятій годині.","explanation":"Anfangen — відокремлюване дієслово: fängt стоїть на другому місці, а an — у кінці головного речення.","id":"everyday-routine-learn:anfangen:1sn5plf:recall:afmkbw","targetId":"everyday-routine-learn:anfangen:1sn5plf","type":"recall","promptText":"починати","response":{"mode":"text","scope":"word","accepted":["anfangen"],"caseSensitive":false,"punctuationSensitive":false}},
  "everyday-routine-learn:besprechen:iplk7g:recall:gpyp2k": {"word":"besprechen","translation":"обговорювати","category":"ALLTAG · VERB","example":"Wir besprechen die Aufgabe zusammen.","exampleTranslation":"Ми обговорюємо завдання разом.","id":"everyday-routine-learn:besprechen:iplk7g:recall:gpyp2k","targetId":"everyday-routine-learn:besprechen:iplk7g","type":"recall","promptText":"обговорювати","response":{"mode":"text","scope":"word","accepted":["besprechen"],"caseSensitive":false,"punctuationSensitive":false}},
  "everyday-routine-learn:bearbeiten:16f5rfa:recall:no9igy": {"word":"bearbeiten","translation":"опрацьовувати","category":"ALLTAG · VERB","example":"Ich bearbeite heute den Text.","exampleTranslation":"Я сьогодні опрацьовую текст.","id":"everyday-routine-learn:bearbeiten:16f5rfa:recall:no9igy","targetId":"everyday-routine-learn:bearbeiten:16f5rfa","type":"recall","promptText":"опрацьовувати","response":{"mode":"text","scope":"word","accepted":["bearbeiten"],"caseSensitive":false,"punctuationSensitive":false}},
  "everyday-food-learn:der-krautertee:w03wm7:recall:16cogn5": {"word":"der Kräutertee","translation":"трав'яний чай","category":"ALLTAG · ESSEN & TRINKEN","example":"Am Abend trinke ich Kräutertee.","exampleTranslation":"Увечері я п'ю трав'яний чай.","noun":{"article":"der","word":"Kräutertee","gender":"masculine","exampleWord":"Kräutertee"},"picture":"teacup-without-handle","id":"everyday-food-learn:der-krautertee:w03wm7:recall:16cogn5","targetId":"everyday-food-learn:der-krautertee:w03wm7","type":"recall","promptText":"трав'яний чай","response":{"mode":"text","scope":"phrase","accepted":["der Kräutertee"],"caseSensitive":false,"punctuationSensitive":false}},
  "everyday-food-learn:die-su-igkeiten:uxh4w3:recall:irils2": {"word":"die Süßigkeiten","translation":"солодощі","category":"ALLTAG · ESSEN & TRINKEN","example":"Die Süßigkeiten sind für die Kinder.","exampleTranslation":"Солодощі для дітей.","noun":{"article":"die","word":"Süßigkeiten","gender":"plural","exampleWord":"Süßigkeiten"},"picture":"candy","id":"everyday-food-learn:die-su-igkeiten:uxh4w3:recall:irils2","targetId":"everyday-food-learn:die-su-igkeiten:uxh4w3","type":"recall","promptText":"солодощі","response":{"mode":"text","scope":"phrase","accepted":["die Süßigkeiten"],"caseSensitive":false,"punctuationSensitive":false}},
  "everyday-food-learn:der-kaugummi:12zy38s:recall:1uu2ru9": {"word":"der Kaugummi","translation":"жувальна гумка","category":"ALLTAG · ESSEN & TRINKEN","example":"Ich kaufe einen Kaugummi.","exampleTranslation":"Я купую жувальну гумку.","noun":{"article":"der","word":"Kaugummi","gender":"masculine","exampleWord":"Kaugummi"},"id":"everyday-food-learn:der-kaugummi:12zy38s:recall:1uu2ru9","targetId":"everyday-food-learn:der-kaugummi:12zy38s","type":"recall","promptText":"жувальна гумка","response":{"mode":"text","scope":"phrase","accepted":["der Kaugummi"],"caseSensitive":false,"punctuationSensitive":false}},
  "everyday-food-learn:der-brei:yclinj:recall:h3onoz": {"word":"der Brei","translation":"каша","category":"ALLTAG · ESSEN & TRINKEN","example":"Das Baby isst Brei.","exampleTranslation":"Дитина їсть кашу.","noun":{"article":"der","word":"Brei","gender":"masculine","exampleWord":"Brei"},"picture":"bowl-with-spoon","id":"everyday-food-learn:der-brei:yclinj:recall:h3onoz","targetId":"everyday-food-learn:der-brei:yclinj","type":"recall","promptText":"каша","response":{"mode":"text","scope":"phrase","accepted":["der Brei"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"zuerst","translation":"спочатку","category":"ALLTAG · ABLAUF","example":"Zuerst lese ich den Text.","exampleTranslation":"Спочатку я читаю текст."},
  {"word":"danach","translation":"після цього","category":"ALLTAG · ABLAUF","example":"Danach mache ich die Aufgabe.","exampleTranslation":"Після цього я роблю завдання."},
  {"word":"anfangen","translation":"починати","category":"ALLTAG · VERB","example":"Der Kurs fängt um neun Uhr an.","exampleTranslation":"Курс починається о дев'ятій годині.","explanation":"Anfangen — відокремлюване дієслово: fängt стоїть на другому місці, а an — у кінці головного речення."},
  {"word":"besprechen","translation":"обговорювати","category":"ALLTAG · VERB","example":"Wir besprechen die Aufgabe zusammen.","exampleTranslation":"Ми обговорюємо завдання разом."},
  {"word":"bearbeiten","translation":"опрацьовувати","category":"ALLTAG · VERB","example":"Ich bearbeite heute den Text.","exampleTranslation":"Я сьогодні опрацьовую текст."},
  {"word":"der Kräutertee","translation":"трав'яний чай","category":"ALLTAG · ESSEN & TRINKEN","example":"Am Abend trinke ich Kräutertee.","exampleTranslation":"Увечері я п'ю трав'яний чай.","noun":{"article":"der","word":"Kräutertee","gender":"masculine","exampleWord":"Kräutertee"},"picture":"teacup-without-handle"},
  {"word":"die Süßigkeiten","translation":"солодощі","category":"ALLTAG · ESSEN & TRINKEN","example":"Die Süßigkeiten sind für die Kinder.","exampleTranslation":"Солодощі для дітей.","noun":{"article":"die","word":"Süßigkeiten","gender":"plural","exampleWord":"Süßigkeiten"},"picture":"candy"},
  {"word":"der Kaugummi","translation":"жувальна гумка","category":"ALLTAG · ESSEN & TRINKEN","example":"Ich kaufe einen Kaugummi.","exampleTranslation":"Я купую жувальну гумку.","noun":{"article":"der","word":"Kaugummi","gender":"masculine","exampleWord":"Kaugummi"}},
  {"word":"der Brei","translation":"каша","category":"ALLTAG · ESSEN & TRINKEN","example":"Das Baby isst Brei.","exampleTranslation":"Дитина їсть кашу.","noun":{"article":"der","word":"Brei","gender":"masculine","exampleWord":"Brei"},"picture":"bowl-with-spoon"}
];

export default {
  "title": "Повсякденна лексика",
  "label": "Повсякденна лексика",
  "badge": "Alltag",
  "tip": "Learn sequence words in pairs and nouns with their articles.",
  "guide": {
    "title": "Повсякденна лексика",
    "intro": "Цей урок поєднує слова для опису послідовності дій із базовою лексикою про їжу та напої.",
    "rules": [
      {
        "title": "Zuerst і danach",
        "detail": "Ці прислівники допомагають показати порядок дій.",
        "formula": "Zuerst lese ich. Danach mache ich die Aufgabe."
      },
      {
        "title": "Anfangen — відокремлюване дієслово",
        "detail": "У простому реченні an стоїть у кінці.",
        "formula": "Der Kurs fängt um neun Uhr an.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Der Kurs"
              },
              {
                "role": "verb",
                "text": "fängt"
              },
              {
                "role": "middle",
                "text": "um neun Uhr"
              },
              {
                "role": "end",
                "text": "an"
              }
            ]
          ]
        }
      },
      {
        "title": "Вивчайте іменники з артиклем",
        "detail": "Артикль показує рід іменника. Süßigkeiten уживається у множині.",
        "formula": "der Kräutertee · die Süßigkeiten · der Kaugummi · der Brei",
        "visual": {
          "pictures": [
            {
              "picture": "teacup-without-handle",
              "noun": {
                "article": "der",
                "word": "Kräutertee",
                "gender": "masculine",
                "exampleWord": "Kräutertee"
              }
            },
            {
              "picture": "candy",
              "noun": {
                "article": "die",
                "word": "Süßigkeiten",
                "gender": "plural",
                "exampleWord": "Süßigkeiten"
              }
            },
            {
              "picture": "bowl-with-spoon",
              "noun": {
                "article": "der",
                "word": "Brei",
                "gender": "masculine",
                "exampleWord": "Brei"
              }
            }
          ]
        }
      }
    ]
  },
  "id": "everyday-vocabulary",
  "catalog": {"title":"Повсякденна лексика","germanTitle":"Alltagswortschatz","outcome":"Уживати поширені слова про щоденні справи, їжу та напої.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "everyday-routine-learn",
      "title": "Вивчення: щоденні справи",
      "objective": "Вивчіть слова послідовності й корисні дієслова для роботи з текстом або завданням.",
      "mode": "learn",
      "chapter": "Щоденні справи",
      "phase": "Вивчення",
      "progressId": "everyday-routine-learn",
      cards: selectCards(cardsByKey, [
        "everyday-routine-learn:zuerst:jtadei:recall:qn5mei",
        "everyday-routine-learn:danach:x5rtrr:recall:1xyapq",
        "everyday-routine-learn:anfangen:1sn5plf:recall:afmkbw",
        "everyday-routine-learn:besprechen:iplk7g:recall:gpyp2k",
        "everyday-routine-learn:bearbeiten:16f5rfa:recall:no9igy"
      ]),
    },
    {
      "id": "everyday-routine-recall",
      "title": "Практика: щоденні справи",
      "objective": "Напишіть відповідь німецькою за українським значенням. Вивчіть слова послідовності й корисні дієслова для роботи з текстом або завданням.",
      "mode": "input",
      "chapter": "Щоденні справи",
      "phase": "Практика",
      "progressId": "everyday-routine-recall",
      cards: selectCards(cardsByKey, [
        ["everyday-routine-learn:zuerst:jtadei:recall:qn5mei",{"id":"everyday-routine-recall:zuerst:jtadei:recall:qn5mei","targetId":"everyday-routine-recall:zuerst:jtadei"}],
        ["everyday-routine-learn:danach:x5rtrr:recall:1xyapq",{"id":"everyday-routine-recall:danach:x5rtrr:recall:1xyapq","targetId":"everyday-routine-recall:danach:x5rtrr"}],
        ["everyday-routine-learn:anfangen:1sn5plf:recall:afmkbw",{"id":"everyday-routine-recall:anfangen:1sn5plf:recall:afmkbw","targetId":"everyday-routine-recall:anfangen:1sn5plf"}],
        ["everyday-routine-learn:besprechen:iplk7g:recall:gpyp2k",{"id":"everyday-routine-recall:besprechen:iplk7g:recall:gpyp2k","targetId":"everyday-routine-recall:besprechen:iplk7g"}],
        ["everyday-routine-learn:bearbeiten:16f5rfa:recall:no9igy",{"id":"everyday-routine-recall:bearbeiten:16f5rfa:recall:no9igy","targetId":"everyday-routine-recall:bearbeiten:16f5rfa"}]
      ]),
    },
    {
      "id": "everyday-food-learn",
      "title": "Вивчення: їжа й ласощі",
      "objective": "Вивчіть поширені назви їжі й напоїв разом з артиклями.",
      "mode": "learn",
      "chapter": "Їжа й ласощі",
      "phase": "Вивчення",
      "progressId": "everyday-food-learn",
      cards: selectCards(cardsByKey, [
        "everyday-food-learn:der-krautertee:w03wm7:recall:16cogn5",
        "everyday-food-learn:die-su-igkeiten:uxh4w3:recall:irils2",
        "everyday-food-learn:der-kaugummi:12zy38s:recall:1uu2ru9",
        "everyday-food-learn:der-brei:yclinj:recall:h3onoz"
      ]),
    },
    {
      "id": "everyday-food-recall",
      "title": "Практика: їжа й ласощі",
      "objective": "Напишіть відповідь німецькою за українським значенням. Вивчіть поширені назви їжі й напоїв разом з артиклями.",
      "mode": "input",
      "chapter": "Їжа й ласощі",
      "phase": "Практика",
      "progressId": "everyday-food-recall",
      cards: selectCards(cardsByKey, [
        ["everyday-food-learn:der-krautertee:w03wm7:recall:16cogn5",{"id":"everyday-food-recall:der-krautertee:w03wm7:recall:16cogn5","targetId":"everyday-food-recall:der-krautertee:w03wm7"}],
        ["everyday-food-learn:die-su-igkeiten:uxh4w3:recall:irils2",{"id":"everyday-food-recall:die-su-igkeiten:uxh4w3:recall:irils2","targetId":"everyday-food-recall:die-su-igkeiten:uxh4w3"}],
        ["everyday-food-learn:der-kaugummi:12zy38s:recall:1uu2ru9",{"id":"everyday-food-recall:der-kaugummi:12zy38s:recall:1uu2ru9","targetId":"everyday-food-recall:der-kaugummi:12zy38s"}],
        ["everyday-food-learn:der-brei:yclinj:recall:h3onoz",{"id":"everyday-food-recall:der-brei:yclinj:recall:h3onoz","targetId":"everyday-food-recall:der-brei:yclinj"}]
      ]),
    },
  ],
};
