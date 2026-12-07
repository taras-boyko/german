import { selectCards } from "../shared.js";

const cards = [
  {"id":"vocab-nachricht-recall","targetId":"vocab-nachricht","type":"recall","word":"die Nachricht","category":"POST · VERTRÄGE","example":"Ich habe eine Nachricht bekommen.","exampleTranslation":"Я отримав повідомлення.","noun":{"article":"die","word":"Nachricht","gender":"feminine","exampleWord":"Nachricht"},"translation":"повідомлення","promptText":"повідомлення","response":{"mode":"text","scope":"phrase","accepted":["die Nachricht"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Nachricht — жіночий рід: die. Залежно від контексту — повідомлення або новина."},
  {"id":"vocab-nachricht-reverse","targetId":"vocab-nachricht","type":"recall-reverse","word":"die Nachricht","category":"POST · VERTRÄGE","example":"Ich habe eine Nachricht bekommen.","exampleTranslation":"Я отримав повідомлення.","noun":{"article":"die","word":"Nachricht","gender":"feminine","exampleWord":"Nachricht"},"translation":"повідомлення / новина","promptText":"die Nachricht","response":{"mode":"text","scope":"word","accepted":["повідомлення","новина"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-schicken-recall","targetId":"vocab-schicken","type":"recall","word":"schicken","category":"POST · VERTRÄGE","example":"Ich schicke dir die Unterlagen morgen.","exampleTranslation":"Я надішлю тобі документи завтра.","translation":"надсилати","promptText":"надсилати (інфінітив)","response":{"mode":"text","scope":"word","accepted":["schicken"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"schicken — надсилати. Кому? dir (Dativ). Що? die Unterlagen (Akkusativ)."},
  {"id":"vocab-schicken-reverse","targetId":"vocab-schicken","type":"recall-reverse","word":"schicken","category":"POST · VERTRÄGE","example":"Ich schicke dir die Unterlagen morgen.","exampleTranslation":"Я надішлю тобі документи завтра.","translation":"надсилати / відправляти","promptText":"schicken","response":{"mode":"text","scope":"word","accepted":["надсилати","відправляти"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-unterlagen-recall","targetId":"vocab-unterlagen","type":"recall","word":"die Unterlagen","category":"POST · VERTRÄGE","example":"Bitte schicken Sie mir die Unterlagen.","exampleTranslation":"Будь ласка, надішліть мені документи.","noun":{"article":"die","word":"Unterlagen","gender":"plural","exampleWord":"Unterlagen"},"translation":"документи","promptText":"документи","response":{"mode":"text","scope":"phrase","accepted":["die Unterlagen"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Unterlagen — лише множина, тому завжди die."},
  {"id":"vocab-unterlagen-reverse","targetId":"vocab-unterlagen","type":"recall-reverse","word":"die Unterlagen","category":"POST · VERTRÄGE","example":"Bitte schicken Sie mir die Unterlagen.","exampleTranslation":"Будь ласка, надішліть мені документи.","noun":{"article":"die","word":"Unterlagen","gender":"plural","exampleWord":"Unterlagen"},"translation":"документи / матеріали","promptText":"die Unterlagen","response":{"mode":"text","scope":"word","accepted":["документи","матеріали"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-vertrag-recall","targetId":"vocab-vertrag","type":"recall","word":"den Vertrag","category":"POST · VERTRÄGE","example":"Ich habe den Vertrag gelesen.","exampleTranslation":"Я прочитав договір.","translation":"договір","promptText":"договір","response":{"mode":"text","scope":"phrase","accepted":["den Vertrag"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Der Vertrag у знахідному відмінку — den Vertrag. Чоловічий рід змінює der на den."},
  {"id":"vocab-vertrag-reverse","targetId":"vocab-vertrag","type":"recall-reverse","word":"den Vertrag","category":"POST · VERTRÄGE","example":"Ich habe den Vertrag gelesen.","exampleTranslation":"Я прочитав договір.","translation":"договір","promptText":"den Vertrag","response":{"mode":"text","scope":"word","accepted":["договір"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-abschliessen-recall","targetId":"vocab-abschliessen","type":"recall","word":"abschließen","category":"POST · VERTRÄGE","example":"Wir schließen den Vertrag ab.","exampleTranslation":"Ми укладаємо договір.","translation":"укладати; завершувати","promptText":"укладати; завершувати (інфінітив)","response":{"mode":"text","scope":"word","accepted":["abschließen","abschliessen"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"abschließen — відокремлюване дієслово. У головному реченні ab стоїть у кінці."},
  {"id":"vocab-abschliessen-reverse","targetId":"vocab-abschliessen","type":"recall-reverse","word":"abschließen","category":"POST · VERTRÄGE","example":"Wir schließen den Vertrag ab.","exampleTranslation":"Ми укладаємо договір.","translation":"укладати / завершувати","promptText":"abschließen","response":{"mode":"text","scope":"word","accepted":["укладати","завершувати"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-zeichnung-recall","targetId":"vocab-zeichnung","type":"recall","word":"eine Zeichnung","category":"POST · VERTRÄGE","example":"Das ist eine schöne Zeichnung.","exampleTranslation":"Це гарний малюнок.","translation":"малюнок; креслення","promptText":"малюнок; креслення","response":{"mode":"text","scope":"phrase","accepted":["eine Zeichnung"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Zeichnung — жіночий рід: die. Eine — неозначений артикль. Залежно від контексту — малюнок або креслення."},
  {"id":"vocab-zeichnung-reverse","targetId":"vocab-zeichnung","type":"recall-reverse","word":"eine Zeichnung","category":"POST · VERTRÄGE","example":"Das ist eine schöne Zeichnung.","exampleTranslation":"Це гарний малюнок.","translation":"малюнок / креслення","promptText":"eine Zeichnung","response":{"mode":"text","scope":"word","accepted":["малюнок","креслення"],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Пошта і договори",
  "label": "Пошта і договори",
  "badge": "P",
  "tip": "Use Dativ for the recipient and Akkusativ for the thing: schicken dir die Unterlagen.",
  "guide": {
    "title": "Пошта і договори",
    "intro": "Ці слова стосуються листів, документів і договорів. Звертайте увагу на відмінки після дієслова schicken та на відокремлюване дієслово abschließen.",
    "rules": [
      {
        "title": "Dativ і Akkusativ з schicken",
        "detail": "Кому? — Dativ, що? — Akkusativ. Займенник dir стоїть у Dativ, а die Unterlagen — в Akkusativ.",
        "formula": "Ich schicke dir die Unterlagen."
      },
      {
        "title": "Unterlagen лише в множині",
        "detail": "Слово Unterlagen вживається тільки в множині з артиклем die: документи, матеріали.",
        "formula": "die Unterlagen"
      },
      {
        "title": "den Vertrag — Akkusativ",
        "detail": "Чоловічий рід у знахідному відмінку змінює der на den: der Vertrag → den Vertrag.",
        "formula": "Ich habe den Vertrag gelesen."
      },
      {
        "title": "Відокремлюване abschließen",
        "detail": "У головному реченні відокремлювана частина ab стоїть у кінці речення.",
        "formula": "Wir schließen den Vertrag ab."
      },
      {
        "title": "eine Zeichnung — малюнок або креслення",
        "detail": "Zeichnung — жіночий рід, тож артикль die. Неозначений артикль eine. Значення залежить від контексту.",
        "formula": "eine Zeichnung · die Zeichnung"
      }
    ]
  },
  "id": "vocab-post-contracts",
  "catalog": {"title":"Пошта і договори","germanTitle":"Post und Verträge","outcome":"Пригадувати німецькі слова про листи, документи й договори та їхні українські значення.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "vocab-post-contracts-learn",
      "title": "Вивчення: Пошта і договори",
      "objective": "Вивчіть німецькі слова з артиклями, українськими значеннями та прикладами. Звертайте увагу на форми, які змінюються.",
      "mode": "learn",
      "chapter": "Пошта і договори",
      "phase": "Вивчення",
      "progressId": "vocab-post-contracts-learn",
      cards: selectCards(cardsByKey, [
        "vocab-nachricht-recall",
        "vocab-schicken-recall",
        "vocab-unterlagen-recall",
        "vocab-vertrag-recall",
        "vocab-abschliessen-recall",
        "vocab-zeichnung-recall"
      ]),
    },
    {
      "id": "vocab-post-contracts-practice",
      "title": "Практика: Пошта і договори",
      "objective": "Напишіть німецьке слово за українським значенням або українське значення за німецьким словом.",
      "mode": "input",
      "chapter": "Пошта і договори",
      "phase": "Практика",
      "progressId": "vocab-post-contracts-practice",
      cards: selectCards(cardsByKey, [
        "vocab-nachricht-recall",
        "vocab-nachricht-reverse",
        "vocab-schicken-recall",
        "vocab-schicken-reverse",
        "vocab-unterlagen-recall",
        "vocab-unterlagen-reverse",
        "vocab-vertrag-recall",
        "vocab-vertrag-reverse",
        "vocab-abschliessen-recall",
        "vocab-abschliessen-reverse",
        "vocab-zeichnung-recall",
        "vocab-zeichnung-reverse"
      ]),
    },
  ],
};
