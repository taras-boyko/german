import { frequencyScale, selectCards } from "../shared.js";

const cardsByKey = {
  "frequency-scale-learn:immer:8jny8j:recall:1e8wq5i": {"word":"immer","translation":"завжди","category":"FREQUENCY ADVERB","example":"Ich trinke immer Kaffee.","exampleTranslation":"Я завжди п'ю каву.","frequency":{"scale":frequencyScale,"active":7},"id":"frequency-scale-learn:immer:8jny8j:recall:1e8wq5i","targetId":"frequency-scale-learn:immer:8jny8j","type":"recall","promptText":"завжди","response":{"mode":"text","scope":"word","accepted":["immer"],"caseSensitive":false,"punctuationSensitive":false}},
  "frequency-scale-learn:fast-immer:1ygp618:recall:pex2ix": {"word":"fast immer","translation":"майже завжди","category":"FREQUENCY ADVERB","example":"Sie kommt fast immer pünktlich.","exampleTranslation":"Вона майже завжди приходить вчасно.","frequency":{"scale":frequencyScale,"active":6},"id":"frequency-scale-learn:fast-immer:1ygp618:recall:pex2ix","targetId":"frequency-scale-learn:fast-immer:1ygp618","type":"recall","promptText":"майже завжди","response":{"mode":"text","scope":"phrase","accepted":["fast immer"],"caseSensitive":false,"punctuationSensitive":false}},
  "frequency-scale-learn:meistens:1xwtzsy:recall:1xng036": {"word":"meistens","translation":"здебільшого / зазвичай","category":"FREQUENCY ADVERB","example":"Wir essen meistens zu Hause.","exampleTranslation":"Ми зазвичай їмо вдома.","frequency":{"scale":frequencyScale,"active":5},"id":"frequency-scale-learn:meistens:1xwtzsy:recall:1xng036","targetId":"frequency-scale-learn:meistens:1xwtzsy","type":"recall","promptText":"здебільшого / зазвичай","response":{"mode":"text","scope":"word","accepted":["meistens"],"caseSensitive":false,"punctuationSensitive":false}},
  "frequency-scale-learn:oft:1nf646v:recall:1gzjwhn": {"word":"oft","translation":"часто","category":"FREQUENCY ADVERB","example":"Er geht oft ins Kino.","exampleTranslation":"Він часто ходить у кіно.","frequency":{"scale":frequencyScale,"active":4},"id":"frequency-scale-learn:oft:1nf646v:recall:1gzjwhn","targetId":"frequency-scale-learn:oft:1nf646v","type":"recall","promptText":"часто","response":{"mode":"text","scope":"word","accepted":["oft"],"caseSensitive":false,"punctuationSensitive":false}},
  "frequency-scale-learn:manchmal:1bnffdm:recall:q7rqqd": {"word":"manchmal","translation":"іноді","category":"FREQUENCY ADVERB","example":"Ich höre manchmal Musik.","exampleTranslation":"Я іноді слухаю музику.","frequency":{"scale":frequencyScale,"active":3},"id":"frequency-scale-learn:manchmal:1bnffdm:recall:q7rqqd","targetId":"frequency-scale-learn:manchmal:1bnffdm","type":"recall","promptText":"іноді","response":{"mode":"text","scope":"word","accepted":["manchmal"],"caseSensitive":false,"punctuationSensitive":false}},
  "frequency-scale-learn:selten:15ztkj8:recall:12d10dc": {"word":"selten","translation":"рідко","category":"FREQUENCY ADVERB","example":"Sie fährt selten mit dem Taxi.","exampleTranslation":"Вона рідко їздить таксі.","frequency":{"scale":frequencyScale,"active":2},"id":"frequency-scale-learn:selten:15ztkj8:recall:12d10dc","targetId":"frequency-scale-learn:selten:15ztkj8","type":"recall","promptText":"рідко","response":{"mode":"text","scope":"word","accepted":["selten"],"caseSensitive":false,"punctuationSensitive":false}},
  "frequency-scale-learn:fast-nie:14biu4t:recall:1tqsxm3": {"word":"fast nie","translation":"майже ніколи","category":"FREQUENCY ADVERB","example":"Du kommst fast nie zu spät.","exampleTranslation":"Ти майже ніколи не запізнюєшся.","frequency":{"scale":frequencyScale,"active":1},"id":"frequency-scale-learn:fast-nie:14biu4t:recall:1tqsxm3","targetId":"frequency-scale-learn:fast-nie:14biu4t","type":"recall","promptText":"майже ніколи","response":{"mode":"text","scope":"phrase","accepted":["fast nie"],"caseSensitive":false,"punctuationSensitive":false}},
  "frequency-scale-learn:nie:1n65w6j:recall:1tdpdsb": {"word":"nie","translation":"ніколи","category":"FREQUENCY ADVERB","example":"Wir essen nie Fleisch.","exampleTranslation":"Ми ніколи не їмо м'яса.","frequency":{"scale":frequencyScale,"active":0},"id":"frequency-scale-learn:nie:1n65w6j:recall:1tdpdsb","targetId":"frequency-scale-learn:nie:1n65w6j","type":"recall","promptText":"ніколи","response":{"mode":"text","scope":"word","accepted":["nie"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"immer","translation":"завжди","category":"FREQUENCY ADVERB","example":"Ich trinke immer Kaffee.","exampleTranslation":"Я завжди п'ю каву.","frequency":{"scale":frequencyScale,"active":7}},
  {"word":"fast immer","translation":"майже завжди","category":"FREQUENCY ADVERB","example":"Sie kommt fast immer pünktlich.","exampleTranslation":"Вона майже завжди приходить вчасно.","frequency":{"scale":frequencyScale,"active":6}},
  {"word":"meistens","translation":"здебільшого / зазвичай","category":"FREQUENCY ADVERB","example":"Wir essen meistens zu Hause.","exampleTranslation":"Ми зазвичай їмо вдома.","frequency":{"scale":frequencyScale,"active":5}},
  {"word":"oft","translation":"часто","category":"FREQUENCY ADVERB","example":"Er geht oft ins Kino.","exampleTranslation":"Він часто ходить у кіно.","frequency":{"scale":frequencyScale,"active":4}},
  {"word":"manchmal","translation":"іноді","category":"FREQUENCY ADVERB","example":"Ich höre manchmal Musik.","exampleTranslation":"Я іноді слухаю музику.","frequency":{"scale":frequencyScale,"active":3}},
  {"word":"selten","translation":"рідко","category":"FREQUENCY ADVERB","example":"Sie fährt selten mit dem Taxi.","exampleTranslation":"Вона рідко їздить таксі.","frequency":{"scale":frequencyScale,"active":2}},
  {"word":"fast nie","translation":"майже ніколи","category":"FREQUENCY ADVERB","example":"Du kommst fast nie zu spät.","exampleTranslation":"Ти майже ніколи не запізнюєшся.","frequency":{"scale":frequencyScale,"active":1}},
  {"word":"nie","translation":"ніколи","category":"FREQUENCY ADVERB","example":"Wir essen nie Fleisch.","exampleTranslation":"Ми ніколи не їмо м'яса.","frequency":{"scale":frequencyScale,"active":0}}
];

export default {
  "title": "Прислівники частотності",
  "label": "Прислівники частотності",
  "badge": "oft",
  "tip": "Frequency adverbs such as oft and nie normally stay in the middle of the sentence after the conjugated verb.",
  "guide": {
    "title": "Прислівники частоти",
    "intro": "Прислівники частоти показують, як часто щось відбувається. Вони не змінюють форму й зазвичай стоять у середині речення.",
    "rules": [
      {
        "title": "Вивчайте шкалу частоти",
        "detail": "Від найбільшої до найменшої частоти: immer, fast immer, meistens, oft, manchmal, selten, fast nie, nie.",
        "formula": "immer → oft → manchmal → selten → nie",
        "visual": {
          "frequency": {
            "scale": frequencyScale
          }
        }
      },
      {
        "title": "Ставте прислівник після відмінюваного дієслова",
        "detail": "У простому реченні прислівник частоти зазвичай стоїть після дієслова.",
        "formula": "Ich lerne oft Deutsch.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Ich"
              },
              {
                "role": "verb",
                "text": "lerne"
              },
              {
                "role": "middle",
                "text": "oft Deutsch"
              }
            ]
          ]
        }
      },
      {
        "title": "Зберігайте дієслово на другому місці",
        "detail": "Якщо речення починається з часу, підмет і прислівник ідуть після відмінюваного дієслова.",
        "formula": "Am Sonntag lese ich manchmal ein Buch.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Am Sonntag"
              },
              {
                "role": "verb",
                "text": "lese"
              },
              {
                "role": "middle",
                "text": "ich manchmal ein Buch"
              }
            ]
          ]
        }
      },
      {
        "title": "Використовуйте nie без nicht",
        "detail": "Nie уже означає заперечення «ніколи», тому в таких реченнях nicht не потрібне.",
        "formula": "Wir essen nie Fleisch."
      }
    ]
  },
  "id": "frequency",
  "catalog": {"title":"Прислівники частотності","germanTitle":"Häufigkeitsadverbien","outcome":"Точно виражати частотність: від immer до nie.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "frequency-scale-learn",
      "title": "Вивчення шкали частотності",
      "objective": "Ознайомтеся з прислівниками від immer до nie, а потім потренуйте кожен із них.",
      "mode": "learn",
      "chapter": "Шкала частотності",
      "phase": "Вивчення",
      "progressId": "frequency-scale-learn",
      cards: selectCards(cardsByKey, [
        "frequency-scale-learn:immer:8jny8j:recall:1e8wq5i",
        "frequency-scale-learn:fast-immer:1ygp618:recall:pex2ix",
        "frequency-scale-learn:meistens:1xwtzsy:recall:1xng036",
        "frequency-scale-learn:oft:1nf646v:recall:1gzjwhn",
        "frequency-scale-learn:manchmal:1bnffdm:recall:q7rqqd",
        "frequency-scale-learn:selten:15ztkj8:recall:12d10dc",
        "frequency-scale-learn:fast-nie:14biu4t:recall:1tqsxm3",
        "frequency-scale-learn:nie:1n65w6j:recall:1tdpdsb"
      ]),
    },
    {
      "id": "frequency-scale-recall",
      "title": "Практика шкали частотності",
      "objective": "Напишіть лише німецький прислівник частотності за українським значенням.",
      "mode": "input",
      "chapter": "Шкала частотності",
      "phase": "Практика",
      "progressId": "frequency-scale-recall",
      cards: selectCards(cardsByKey, [
        ["frequency-scale-learn:immer:8jny8j:recall:1e8wq5i",{"id":"frequency-scale-recall:immer:8jny8j:recall:1e8wq5i","targetId":"frequency-scale-recall:immer:8jny8j"}],
        ["frequency-scale-learn:fast-immer:1ygp618:recall:pex2ix",{"id":"frequency-scale-recall:fast-immer:1ygp618:recall:pex2ix","targetId":"frequency-scale-recall:fast-immer:1ygp618"}],
        ["frequency-scale-learn:meistens:1xwtzsy:recall:1xng036",{"id":"frequency-scale-recall:meistens:1xwtzsy:recall:1xng036","targetId":"frequency-scale-recall:meistens:1xwtzsy"}],
        ["frequency-scale-learn:oft:1nf646v:recall:1gzjwhn",{"id":"frequency-scale-recall:oft:1nf646v:recall:1gzjwhn","targetId":"frequency-scale-recall:oft:1nf646v"}],
        ["frequency-scale-learn:manchmal:1bnffdm:recall:q7rqqd",{"id":"frequency-scale-recall:manchmal:1bnffdm:recall:q7rqqd","targetId":"frequency-scale-recall:manchmal:1bnffdm"}],
        ["frequency-scale-learn:selten:15ztkj8:recall:12d10dc",{"id":"frequency-scale-recall:selten:15ztkj8:recall:12d10dc","targetId":"frequency-scale-recall:selten:15ztkj8"}],
        ["frequency-scale-learn:fast-nie:14biu4t:recall:1tqsxm3",{"id":"frequency-scale-recall:fast-nie:14biu4t:recall:1tqsxm3","targetId":"frequency-scale-recall:fast-nie:14biu4t"}],
        ["frequency-scale-learn:nie:1n65w6j:recall:1tdpdsb",{"id":"frequency-scale-recall:nie:1n65w6j:recall:1tdpdsb","targetId":"frequency-scale-recall:nie:1n65w6j"}]
      ]),
    },
  ],
};
