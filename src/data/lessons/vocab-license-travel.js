import { selectCards } from "../shared.js";

const shared_0 = {"article":"die","word":"Führerscheinprüfung","gender":"feminine","exampleWord":"Führerscheinprüfung"};
const shared_1 = {"mode":"text","scope":"word","accepted":["schaffen"],"caseSensitive":false,"punctuationSensitive":false};

const cards = [
  {"id":"vocab-fuehrerschein-recall","targetId":"vocab-fuehrerschein","type":"recall","word":"der Führerschein","category":"FÜHRERSCHEIN · REISEN","example":"Ich habe den Führerschein.","exampleTranslation":"Я маю водійське посвідчення.","noun":{"article":"der","word":"Führerschein","gender":"masculine","exampleWord":"Führerschein"},"translation":"водійське посвідчення","promptText":"водійське посвідчення","response":{"mode":"text","scope":"phrase","accepted":["der Führerschein"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Führerschein — чоловічий рід: der. Після haben стоїть Akkusativ: den Führerschein."},
  {"id":"vocab-fuehrerschein-reverse","targetId":"vocab-fuehrerschein","type":"recall-reverse","word":"der Führerschein","category":"FÜHRERSCHEIN · REISEN","example":"Ich habe den Führerschein.","exampleTranslation":"Я маю водійське посвідчення.","noun":{"article":"der","word":"Führerschein","gender":"masculine","exampleWord":"Führerschein"},"translation":"водійське посвідчення / водійські права","promptText":"der Führerschein","response":{"mode":"text","scope":"word","accepted":["водійське посвідчення","водійські права"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-pruefung-recall","targetId":"vocab-pruefung","type":"recall","word":"die Führerscheinprüfung","category":"FÜHRERSCHEIN · REISEN","example":"Die Führerscheinprüfung war schwer.","exampleTranslation":"Іспит на водійське посвідчення був важкий.","noun":shared_0,"translation":"іспит на водійське посвідчення","promptText":"іспит на водійське посвідчення","response":{"mode":"text","scope":"phrase","accepted":["die Führerscheinprüfung"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Складений іменник має артикль останнього слова: die Prüfung → die Führerscheinprüfung."},
  {"id":"vocab-pruefung-reverse","targetId":"vocab-pruefung","type":"recall-reverse","word":"die Führerscheinprüfung","category":"FÜHRERSCHEIN · REISEN","example":"Die Führerscheinprüfung war schwer.","exampleTranslation":"Іспит на водійське посвідчення був важкий.","noun":shared_0,"translation":"іспит на водійське посвідчення / іспит на водійські права","promptText":"die Führerscheinprüfung","response":{"mode":"text","scope":"word","accepted":["іспит на водійське посвідчення","іспит на водійські права"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-motorrad-recall","targetId":"vocab-motorrad","type":"recall","word":"das Motorrad","category":"FÜHRERSCHEIN · REISEN","example":"Er fährt mit dem Motorrad.","exampleTranslation":"Він їде на мотоциклі.","noun":{"article":"das","word":"Motorrad","gender":"neuter","exampleWord":"Motorrad"},"translation":"мотоцикл","promptText":"мотоцикл","response":{"mode":"text","scope":"phrase","accepted":["das Motorrad"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Motorrad — середній рід: das. Після mit стоїть Dativ: dem Motorrad."},
  {"id":"vocab-motorrad-reverse","targetId":"vocab-motorrad","type":"recall-reverse","word":"das Motorrad","category":"FÜHRERSCHEIN · REISEN","example":"Er fährt mit dem Motorrad.","exampleTranslation":"Він їде на мотоциклі.","noun":{"article":"das","word":"Motorrad","gender":"neuter","exampleWord":"Motorrad"},"translation":"мотоцикл","promptText":"das Motorrad","response":{"mode":"text","scope":"word","accepted":["мотоцикл"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-reisen-recall","targetId":"vocab-reisen","type":"recall","word":"reisen","category":"FÜHRERSCHEIN · REISEN","example":"Wir reisen gern nach Italien.","exampleTranslation":"Ми охоче подорожуємо до Італії.","translation":"подорожувати","promptText":"подорожувати (інфінітив)","response":{"mode":"text","scope":"word","accepted":["reisen"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"reisen — подорожувати. Не плутайте з die Reise — подорож."},
  {"id":"vocab-reisen-reverse","targetId":"vocab-reisen","type":"recall-reverse","word":"reisen","category":"FÜHRERSCHEIN · REISEN","example":"Wir reisen gern nach Italien.","exampleTranslation":"Ми охоче подорожуємо до Італії.","translation":"подорожувати","promptText":"reisen","response":{"mode":"text","scope":"word","accepted":["подорожувати"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-durch-recall","targetId":"vocab-durch","type":"recall","word":"durch","category":"FÜHRERSCHEIN · REISEN","example":"Wir fahren durch den Tunnel.","exampleTranslation":"Ми їдемо через тунель.","translation":"через","promptText":"через","response":{"mode":"text","scope":"word","accepted":["durch"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"durch завжди стоїть з Akkusativ: durch den Tunnel, durch die Stadt, durch das Feld."},
  {"id":"vocab-durch-reverse","targetId":"vocab-durch","type":"recall-reverse","word":"durch","category":"FÜHRERSCHEIN · REISEN","example":"Wir fahren durch den Tunnel.","exampleTranslation":"Ми їдемо через тунель.","translation":"через / крізь","promptText":"durch","response":{"mode":"text","scope":"word","accepted":["через","крізь"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-schaffen-recall","targetId":"vocab-schaffen","type":"recall","word":"schaffen","category":"FÜHRERSCHEIN · REISEN","example":"Das schaffe ich!","exampleTranslation":"Я з цим впораюся!","translation":"впоратися","promptText":"впоратися (інфінітив)","response":shared_1,"explanation":"schaffen — впоратися або встигнути. З ich: schaffe, з er/sie/es: schafft."},
  {"id":"vocab-schaffen-reverse","targetId":"vocab-schaffen","type":"recall-reverse","word":"schaffen","category":"FÜHRERSCHEIN · REISEN","example":"Das schaffe ich!","exampleTranslation":"Я з цим впораюся!","translation":"впоратися / встигнути","promptText":"schaffen","response":{"mode":"text","scope":"word","accepted":["впоратися","встигнути"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"vocab-schaffen-appointment","targetId":"vocab-schaffen","type":"recall","word":"schaffen","translation":"встигнути","promptText":"встигнути (інфінітив)","support":"Я сьогодні не встигну на зустріч.","example":"Ich schaffe es heute nicht zum Termin.","exampleTranslation":"Я сьогодні не встигну на зустріч.","explanation":"Es zum Termin schaffen означає встигнути на зустріч.","category":"FÜHRERSCHEIN · REISEN","practiceVariants":false,"response":shared_1},
  {"id":"vocab-geschafft-recall","targetId":"vocab-geschafft","type":"recall","word":"geschafft","category":"FÜHRERSCHEIN · REISEN","example":"Ich habe es geschafft!","exampleTranslation":"Я впорався!","translation":"впорався / впоралася","promptText":"впорався / впоралася","response":{"mode":"text","scope":"word","accepted":["geschafft"],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Partizip II від schaffen — geschafft. Разом із haben: habe … geschafft."},
  {"id":"vocab-geschafft-reverse","targetId":"vocab-geschafft","type":"recall-reverse","word":"geschafft","category":"FÜHRERSCHEIN · REISEN","example":"Ich habe es geschafft!","exampleTranslation":"Я впорався!","translation":"впорався / впоралася","promptText":"geschafft","response":{"mode":"text","scope":"word","accepted":["впорався","впоралася"],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Водійське посвідчення і подорожі",
  "label": "Водійське посвідчення і подорожі",
  "badge": "V",
  "tip": "Learn each noun with its article. Compound nouns take the article of their last part: die Führerscheinprüfung.",
  "guide": {
    "title": "Водійське посвідчення і подорожі",
    "intro": "Ці слова стосуються водійського посвідчення, мотоцикла, подорожей і складання іспиту. Спочатку вивчіть слово з артиклем, а потім перевірте, як воно змінюється в реченні.",
    "rules": [
      {
        "title": "Складені іменники мають артикль останнього слова",
        "detail": "Рід складеного іменника визначає його остання частина. Prüfung — жіночий рід, тож і Führerscheinprüfung — die.",
        "formula": "die Prüfung → die Führerscheinprüfung"
      },
      {
        "title": "Akkusativ після haben і durch",
        "detail": "У знахідному відмінку чоловічий рід змінює der на den. Після durch завжди стоїть Akkusativ.",
        "formula": "Ich habe den Führerschein. · Wir fahren durch den Tunnel."
      },
      {
        "title": "Dativ після mit",
        "detail": "Після mit стоїть Dativ: das Motorrad → dem Motorrad.",
        "formula": "Er fährt mit dem Motorrad."
      },
      {
        "title": "Дієслова reisen і schaffen",
        "detail": "Для ich пишемо -e, а для er/sie/es — -t: reisen і schaffen відмінюються так само, як інші дієслова з цим закінченням.",
        "formula": "ich reise · er reist · ich schaffe · er schafft"
      },
      {
        "title": "geschafft у Perfekt",
        "detail": "Partizip II від schaffen — geschafft. Разом із haben воно утворює минулий час: habe … geschafft.",
        "formula": "Ich habe es geschafft!"
      }
    ]
  },
  "id": "vocab-license-travel",
  "catalog": {"title":"Водійське посвідчення і подорожі","germanTitle":"Führerschein und Reisen","outcome":"Пригадувати німецькі слова про водійське посвідчення, мотоцикл і подорожі та їхні українські значення.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "vocab-license-travel-learn",
      "title": "Вивчення: Водійське посвідчення і подорожі",
      "objective": "Вивчіть німецькі слова з артиклями, українськими значеннями та прикладами. Звертайте увагу на форми, які змінюються.",
      "mode": "learn",
      "chapter": "Водійське посвідчення і подорожі",
      "phase": "Вивчення",
      "progressId": "vocab-license-travel-learn",
      cards: selectCards(cardsByKey, [
        "vocab-fuehrerschein-recall",
        "vocab-pruefung-recall",
        "vocab-motorrad-recall",
        "vocab-reisen-recall",
        "vocab-durch-recall",
        "vocab-schaffen-recall",
        "vocab-schaffen-appointment",
        "vocab-geschafft-recall"
      ]),
    },
    {
      "id": "vocab-license-travel-practice",
      "title": "Практика: Водійське посвідчення і подорожі",
      "objective": "Напишіть німецьке слово за українським значенням або українське значення за німецьким словом.",
      "mode": "input",
      "chapter": "Водійське посвідчення і подорожі",
      "phase": "Практика",
      "progressId": "vocab-license-travel-practice",
      cards: selectCards(cardsByKey, [
        "vocab-fuehrerschein-recall",
        "vocab-fuehrerschein-reverse",
        "vocab-pruefung-recall",
        "vocab-pruefung-reverse",
        "vocab-motorrad-recall",
        "vocab-motorrad-reverse",
        "vocab-reisen-recall",
        "vocab-reisen-reverse",
        "vocab-durch-recall",
        "vocab-durch-reverse",
        "vocab-schaffen-recall",
        "vocab-schaffen-reverse",
        "vocab-schaffen-appointment",
        "vocab-geschafft-recall",
        "vocab-geschafft-reverse"
      ]),
    },
  ],
};
