import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"word","accepted":["ehren"],"caseSensitive":false,"punctuationSensitive":false};

const cards = [
  {"id":"vocab-vielleicht-recall","targetId":"vocab-vielleicht","type":"recall","word":"vielleicht","category":"GESPRÄCHE · GEFÜHLE","example":"Vielleicht komme ich morgen.","exampleTranslation":"Можливо, я прийду завтра.","translation":"можливо","promptText":"можливо","response":{"mode":"text","scope":"word","accepted":["vielleicht"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"vielleicht — можливо. Після нього одразу стоїть дієслово: Vielleicht komme ich."},
  {"id":"vocab-vielleicht-reverse","targetId":"vocab-vielleicht","type":"recall-reverse","word":"vielleicht","category":"GESPRÄCHE · GEFÜHLE","example":"Vielleicht komme ich morgen.","exampleTranslation":"Можливо, я прийду завтра.","translation":"можливо / може","promptText":"vielleicht","response":{"mode":"text","scope":"word","accepted":["можливо","може"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-unbedingt-recall","targetId":"vocab-unbedingt","type":"recall","word":"unbedingt","category":"GESPRÄCHE · GEFÜHLE","example":"Du musst unbedingt kommen!","exampleTranslation":"Ти обов'язково маєш прийти!","translation":"обов'язково","promptText":"обов'язково","response":{"mode":"text","scope":"word","accepted":["unbedingt"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"unbedingt — обов'язково, неодмінно. Стоїть перед інфінітивом: musst unbedingt kommen."},
  {"id":"vocab-unbedingt-reverse","targetId":"vocab-unbedingt","type":"recall-reverse","word":"unbedingt","category":"GESPRÄCHE · GEFÜHLE","example":"Du musst unbedingt kommen!","exampleTranslation":"Ти обов'язково маєш прийти!","translation":"обов'язково / неодмінно","promptText":"unbedingt","response":{"mode":"text","scope":"word","accepted":["обов'язково","неодмінно"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-niemand-recall","targetId":"vocab-niemand","type":"recall","word":"niemand","category":"GESPRÄCHE · GEFÜHLE","example":"Niemand kommt heute.","exampleTranslation":"Сьогодні ніхто не прийде.","translation":"ніхто","promptText":"ніхто","response":{"mode":"text","scope":"word","accepted":["niemand"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"niemand — ніхто. Як підмет не змінюється: Niemand kommt. У знахідному відмінку — niemanden."},
  {"id":"vocab-niemand-reverse","targetId":"vocab-niemand","type":"recall-reverse","word":"niemand","category":"GESPRÄCHE · GEFÜHLE","example":"Niemand kommt heute.","exampleTranslation":"Сьогодні ніхто не прийде.","translation":"ніхто","promptText":"niemand","response":{"mode":"text","scope":"word","accepted":["ніхто"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-erwarten-recall","targetId":"vocab-erwarten","type":"recall","word":"erwarten","category":"GESPRÄCHE · GEFÜHLE","example":"Ich erwarte dich um acht.","exampleTranslation":"Я чекаю на тебе о восьмій.","translation":"очікувати","promptText":"очікувати (інфінітив)","response":{"mode":"text","scope":"word","accepted":["erwarten"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"erwarten — очікувати. Людину, яку очікують, ставимо в Akkusativ: dich."},
  {"id":"vocab-erwarten-reverse","targetId":"vocab-erwarten","type":"recall-reverse","word":"erwarten","category":"GESPRÄCHE · GEFÜHLE","example":"Ich erwarte dich um acht.","exampleTranslation":"Я чекаю на тебе о восьмій.","translation":"очікувати / чекати","promptText":"erwarten","response":{"mode":"text","scope":"word","accepted":["очікувати","чекати"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-lacht-cloze","targetId":"vocab-lacht","type":"cloze","word":"lacht","category":"GESPRÄCHE · GEFÜHLE","example":"Er lacht laut.","exampleTranslation":"Він голосно сміється.","translation":"сміється","promptText":"Er ___ laut.","support":"Він голосно сміється.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["lacht"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"lachen → er lacht: для er, sie, es до основи додається -t."},
  {"id":"vocab-lacht-reverse","targetId":"vocab-lacht","type":"recall-reverse","word":"lacht","category":"GESPRÄCHE · GEFÜHLE","example":"Er lacht laut.","exampleTranslation":"Він голосно сміється.","translation":"сміється","promptText":"lacht","response":{"mode":"text","scope":"word","accepted":["сміється"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-erklaert-cloze","targetId":"vocab-erklaert","type":"cloze","word":"erklärt","category":"GESPRÄCHE · GEFÜHLE","example":"Der Lehrer erklärt die Regel.","exampleTranslation":"Учитель пояснює правило.","translation":"пояснює","promptText":"Der Lehrer ___ die Regel.","support":"Учитель пояснює правило.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["erklärt","erklaert"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"erklären → er erklärt: -t, як у lacht."},
  {"id":"vocab-erklaert-reverse","targetId":"vocab-erklaert","type":"recall-reverse","word":"erklärt","category":"GESPRÄCHE · GEFÜHLE","example":"Der Lehrer erklärt die Regel.","exampleTranslation":"Учитель пояснює правило.","translation":"пояснює / заявляє","promptText":"erklärt","response":{"mode":"text","scope":"word","accepted":["пояснює","заявляє"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-zeigt-cloze","targetId":"vocab-zeigt","type":"cloze","word":"zeigt","category":"GESPRÄCHE · GEFÜHLE","example":"Sie zeigt mir das Foto.","exampleTranslation":"Вона показує мені фото.","translation":"показує","promptText":"Sie ___ mir das Foto.","support":"Вона показує мені фото.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["zeigt"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"zeigen → sie zeigt: -t. Кому? mir — Dativ."},
  {"id":"vocab-zeigt-reverse","targetId":"vocab-zeigt","type":"recall-reverse","word":"zeigt","category":"GESPRÄCHE · GEFÜHLE","example":"Sie zeigt mir das Foto.","exampleTranslation":"Вона показує мені фото.","translation":"показує","promptText":"zeigt","response":{"mode":"text","scope":"word","accepted":["показує"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-ehren-lehrer","targetId":"vocab-ehren","type":"recall","word":"ehren","translation":"вшановувати","promptText":"вшановувати (інфінітив)","support":"Ми хочемо вшанувати нашу вчительку.","example":"Wir möchten unsere Lehrerin ehren.","exampleTranslation":"Ми хочемо вшанувати нашу вчительку.","explanation":"Ehren означає вшановувати; у звертанні Sehr geehrte Frau вживається інша форма.","category":"GESPRÄCHE · GEFÜHLE","practiceVariants":false,"response":shared_0},
  {"id":"vocab-ehren-menschen","targetId":"vocab-ehren","type":"recall","word":"ehren","translation":"вшановувати","promptText":"вшановувати (інфінітив)","support":"Вони хочуть вшанувати цих людей.","example":"Sie wollen diese Menschen ehren.","exampleTranslation":"Вони хочуть вшанувати цих людей.","explanation":"Ehren означає вшановувати; у звертанні Sehr geehrte Frau вживається інша форма.","category":"GESPRÄCHE · GEFÜHLE","practiceVariants":false,"response":shared_0},
  {"id":"vocab-ehren-gaeste","targetId":"vocab-ehren","type":"recall","word":"ehren","translation":"вшановувати","promptText":"вшановувати (інфінітив)","support":"Місто хоче вшанувати своїх гостей.","example":"Die Stadt möchte ihre Gäste ehren.","exampleTranslation":"Місто хоче вшанувати своїх гостей.","explanation":"Ehren означає вшановувати; у звертанні Sehr geehrte Frau вживається інша форма.","category":"GESPRÄCHE · GEFÜHLE","practiceVariants":false,"response":shared_0},
  {"id":"vocab-ehren-reverse","targetId":"vocab-ehren","type":"recall-reverse","word":"ehren","translation":"вшановувати / шанувати","promptText":"ehren","example":"Wir möchten unsere Lehrerin ehren.","exampleTranslation":"Ми хочемо вшанувати нашу вчительку.","category":"GESPRÄCHE · GEFÜHLE","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["вшановувати","шанувати"],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Розмови і почуття",
  "label": "Розмови і почуття",
  "badge": "C",
  "tip": "Add -t for er, sie, es: er lacht, er erklärt, sie zeigt.",
  "guide": {
    "title": "Розмови і почуття",
    "intro": "Ці слова допомагають говорити про думки, почуття та дії. Звертайте увагу на закінчення -t, порядок слів після vielleicht і форми niemand та erwarten.",
    "rules": [
      {
        "title": "Закінчення -t у er, sie, es",
        "detail": "У формах er, sie і es до основи дієслова додається -t.",
        "formula": "er lacht · er erklärt · sie zeigt"
      },
      {
        "title": "Порядок слів після vielleicht",
        "detail": "Після vielleicht дієслово стоїть на другому місці, тобто одразу після нього.",
        "formula": "Vielleicht komme ich morgen."
      },
      {
        "title": "niemand — ніхто",
        "detail": "Як підмет niemand не змінюється. У знахідному відмінку це niemanden.",
        "formula": "Niemand kommt. · Ich sehe niemanden."
      },
      {
        "title": "erwarten і unbedingt",
        "detail": "erwarten вимагає Akkusativ: Ich erwarte dich. Слово unbedingt стоїть перед інфінітивом.",
        "formula": "Ich erwarte dich. · Du musst unbedingt kommen."
      }
    ]
  },
  "id": "vocab-talk-feelings",
  "catalog": {"title":"Розмови і почуття","germanTitle":"Gespräche und Gefühle","outcome":"Пригадувати німецькі слова для розмов, думок і дій та їхні українські значення.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "vocab-talk-feelings-learn",
      "title": "Вивчення: Розмови і почуття",
      "objective": "Вивчіть німецькі слова з артиклями, українськими значеннями та прикладами. Звертайте увагу на форми, які змінюються.",
      "mode": "learn",
      "chapter": "Розмови і почуття",
      "phase": "Вивчення",
      "progressId": "vocab-talk-feelings-learn",
      cards: selectCards(cardsByKey, [
        "vocab-vielleicht-recall",
        "vocab-unbedingt-recall",
        "vocab-niemand-recall",
        "vocab-erwarten-recall",
        "vocab-lacht-cloze",
        "vocab-erklaert-cloze",
        "vocab-zeigt-cloze"
      ]),
    },
    {
      "id": "vocab-talk-feelings-practice",
      "title": "Практика: Розмови і почуття",
      "objective": "Напишіть німецьке слово за українським значенням або українське значення за німецьким словом.",
      "mode": "input",
      "chapter": "Розмови і почуття",
      "phase": "Практика",
      "progressId": "vocab-talk-feelings-practice",
      cards: selectCards(cardsByKey, [
        "vocab-vielleicht-recall",
        "vocab-vielleicht-reverse",
        "vocab-unbedingt-recall",
        "vocab-unbedingt-reverse",
        "vocab-niemand-recall",
        "vocab-niemand-reverse",
        "vocab-erwarten-recall",
        "vocab-erwarten-reverse",
        "vocab-lacht-cloze",
        "vocab-lacht-reverse",
        "vocab-erklaert-cloze",
        "vocab-erklaert-reverse",
        "vocab-zeigt-cloze",
        "vocab-zeigt-reverse"
      ]),
    },
    {
      "id": "vocab-ehren-learn",
      "title": "Вивчення: Вшанування",
      "objective": "Вивчіть німецькі слова з артиклями, українськими значеннями та прикладами. Звертайте увагу на форми, які змінюються.",
      "mode": "learn",
      "chapter": "Вшанування",
      "phase": "Вивчення",
      "progressId": "vocab-ehren-learn",
      cards: selectCards(cardsByKey, [
        "vocab-ehren-lehrer",
        "vocab-ehren-menschen",
        "vocab-ehren-gaeste"
      ]),
    },
    {
      "id": "vocab-ehren-practice",
      "title": "Практика: Вшанування",
      "objective": "Напишіть німецьке слово за українським значенням або українське значення за німецьким словом.",
      "mode": "input",
      "chapter": "Вшанування",
      "phase": "Практика",
      "progressId": "vocab-ehren-practice",
      cards: selectCards(cardsByKey, [
        "vocab-ehren-lehrer",
        "vocab-ehren-menschen",
        "vocab-ehren-gaeste",
        "vocab-ehren-reverse"
      ]),
    },
  ],
};
