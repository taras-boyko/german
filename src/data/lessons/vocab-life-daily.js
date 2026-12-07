import { selectCards } from "../shared.js";

const cards = [
  {"id":"vocab-verdienen-recall","targetId":"vocab-verdienen","type":"recall","word":"verdienen","category":"ALLTAG · LEBEN","example":"Er verdient viel Geld.","exampleTranslation":"Він заробляє багато грошей.","translation":"заробляти","promptText":"заробляти (інфінітив)","response":{"mode":"text","scope":"word","accepted":["verdienen"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"verdienen — заробляти, заробити. З er: verdient."},
  {"id":"vocab-verdienen-reverse","targetId":"vocab-verdienen","type":"recall-reverse","word":"verdienen","category":"ALLTAG · LEBEN","example":"Er verdient viel Geld.","exampleTranslation":"Він заробляє багато грошей.","translation":"заробляти / заробити","promptText":"verdienen","response":{"mode":"text","scope":"word","accepted":["заробляти","заробити"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-heiraten-recall","targetId":"vocab-heiraten","type":"recall","word":"heiraten","category":"ALLTAG · LEBEN","example":"Sie will im Sommer heiraten.","exampleTranslation":"Вона хоче одружитися влітку.","translation":"одружуватися","promptText":"одружуватися (інфінітив)","response":{"mode":"text","scope":"word","accepted":["heiraten"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"heiraten — одружуватися. Кого? Akkusativ: Er heiratet Anna."},
  {"id":"vocab-heiraten-reverse","targetId":"vocab-heiraten","type":"recall-reverse","word":"heiraten","category":"ALLTAG · LEBEN","example":"Sie will im Sommer heiraten.","exampleTranslation":"Вона хоче одружитися влітку.","translation":"одружуватися / одружитися / вийти заміж","promptText":"heiraten","response":{"mode":"text","scope":"word","accepted":["одружуватися","одружитися","вийти заміж"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-leute-recall","targetId":"vocab-leute","type":"recall","word":"die Leute","category":"ALLTAG · LEBEN","example":"Viele Leute kommen zum Fest.","exampleTranslation":"На свято прийде багато людей.","noun":{"article":"die","word":"Leute","gender":"plural","exampleWord":"Leute"},"translation":"люди","promptText":"люди","response":{"mode":"text","scope":"phrase","accepted":["die Leute"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Leute — лише множина з артиклем die."},
  {"id":"vocab-leute-reverse","targetId":"vocab-leute","type":"recall-reverse","word":"die Leute","category":"ALLTAG · LEBEN","example":"Viele Leute kommen zum Fest.","exampleTranslation":"На свято прийде багато людей.","noun":{"article":"die","word":"Leute","gender":"plural","exampleWord":"Leute"},"translation":"люди","promptText":"die Leute","response":{"mode":"text","scope":"word","accepted":["люди"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-darf-cloze","targetId":"vocab-darf","type":"cloze","word":"darf","category":"ALLTAG · LEBEN","example":"Darf ich hier sitzen?","exampleTranslation":"Можна тут сісти?","translation":"можна","promptText":"___ ich hier sitzen?","support":"Можна тут сісти?","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["darf"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"dürfen — мати дозвіл. З ich і er/sie/es: darf; з du: darfst."},
  {"id":"vocab-darf-reverse","targetId":"vocab-darf","type":"recall-reverse","word":"darf","category":"ALLTAG · LEBEN","example":"Darf ich hier sitzen?","exampleTranslation":"Можна тут сісти?","translation":"можу / можна / може","promptText":"darf","response":{"mode":"text","scope":"word","accepted":["можу","можна","може"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-lied-recall","targetId":"vocab-lied","type":"recall","word":"das Lied","category":"ALLTAG · LEBEN","example":"Ich höre das Lied gern.","exampleTranslation":"Я охоче слухаю цю пісню.","noun":{"article":"das","word":"Lied","gender":"neuter","exampleWord":"Lied"},"translation":"пісня","promptText":"пісня","response":{"mode":"text","scope":"phrase","accepted":["das Lied"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Lied — середній рід: das."},
  {"id":"vocab-lied-reverse","targetId":"vocab-lied","type":"recall-reverse","word":"das Lied","category":"ALLTAG · LEBEN","example":"Ich höre das Lied gern.","exampleTranslation":"Я охоче слухаю цю пісню.","noun":{"article":"das","word":"Lied","gender":"neuter","exampleWord":"Lied"},"translation":"пісня","promptText":"das Lied","response":{"mode":"text","scope":"word","accepted":["пісня"],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Життя і щодня",
  "label": "Життя і щодня",
  "badge": "L",
  "tip": "Remember the forms of dürfen: ich darf, du darfst, er darf. Leute is always plural.",
  "guide": {
    "title": "Життя і щодня",
    "intro": "Ці слова стосуються життя, людей і щоденних справ. Звертайте увагу на форми dürfen, слово Leute, яке вживається лише в множині, та Akkusativ після heiraten.",
    "rules": [
      {
        "title": "dürfen: ich darf",
        "detail": "dürfen означає «мати дозвіл». Форми: ich darf, du darfst, er/sie/es darf.",
        "formula": "Darf ich? · du darfst · er darf"
      },
      {
        "title": "die Leute — лише множина",
        "detail": "Leute вживається лише в множині з артиклем die і означає «люди» як групу.",
        "formula": "Viele Leute kommen zum Fest."
      },
      {
        "title": "heiraten з Akkusativ",
        "detail": "Кого? — Akkusativ: Er heiratet Anna.",
        "formula": "Er heiratet Anna."
      },
      {
        "title": "verdienen з -t",
        "detail": "У формі er/sie/es додається -t, а для ich — -e.",
        "formula": "ich verdiene · er verdient"
      },
      {
        "title": "das Lied — середній рід",
        "detail": "Lied має артикль das, і в знахідному відмінку він не змінюється.",
        "formula": "Ich höre das Lied gern."
      }
    ]
  },
  "id": "vocab-life-daily",
  "catalog": {"title":"Життя і щодня","germanTitle":"Leben und Alltag","outcome":"Пригадувати німецькі слова про життя, сім’ю і щоденні справи та їхні українські значення.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "vocab-life-daily-learn",
      "title": "Вивчення: Життя і щодня",
      "objective": "Вивчіть німецькі слова з артиклями, українськими значеннями та прикладами. Звертайте увагу на форми, які змінюються.",
      "mode": "learn",
      "chapter": "Життя і щодня",
      "phase": "Вивчення",
      "progressId": "vocab-life-daily-learn",
      cards: selectCards(cardsByKey, [
        "vocab-verdienen-recall",
        "vocab-heiraten-recall",
        "vocab-leute-recall",
        "vocab-darf-cloze",
        "vocab-lied-recall"
      ]),
    },
    {
      "id": "vocab-life-daily-practice",
      "title": "Практика: Життя і щодня",
      "objective": "Напишіть німецьке слово за українським значенням або українське значення за німецьким словом.",
      "mode": "input",
      "chapter": "Життя і щодня",
      "phase": "Практика",
      "progressId": "vocab-life-daily-practice",
      cards: selectCards(cardsByKey, [
        "vocab-verdienen-recall",
        "vocab-verdienen-reverse",
        "vocab-heiraten-recall",
        "vocab-heiraten-reverse",
        "vocab-leute-recall",
        "vocab-leute-reverse",
        "vocab-darf-cloze",
        "vocab-darf-reverse",
        "vocab-lied-recall",
        "vocab-lied-reverse"
      ]),
    },
  ],
};
