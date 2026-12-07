import { selectCards } from "../shared.js";

const cards = [
  {"id":"past-verbs-a2-duerfen-learn","targetId":"past-verb-a2-duerfen","type":"recall","word":"dürfen (darf) · durfte · hat gedurft","translation":"мати дозвіл","category":"VERB FORMS · A2","promptText":"мати дозвіл","example":"Als Kind durfte ich lange aufbleiben.","exampleTranslation":"У дитинстві мені дозволяли довго не спати.","explanation":"Präteritum: durfte. Perfekt: hat gedurft.","response":{"mode":"text","scope":"phrase","accepted":["dürfen (darf) · durfte · hat gedurft"],"caseSensitive":false,"punctuationSensitive":false},"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-koennen-learn","targetId":"past-verb-a2-koennen","type":"recall","word":"können (kann) · konnte · hat gekonnt","translation":"могти / вміти","category":"VERB FORMS · A2","promptText":"могти / вміти","example":"Als Kind konnte ich schon schwimmen.","exampleTranslation":"У дитинстві я вже вмів / вміла плавати.","explanation":"Präteritum: konnte. Perfekt: hat gekonnt.","response":{"mode":"text","scope":"phrase","accepted":["können (kann) · konnte · hat gekonnt"],"caseSensitive":false,"punctuationSensitive":false},"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-moegen-learn","targetId":"past-verb-a2-moegen","type":"recall","word":"mögen (mag) · mochte · hat gemocht","translation":"любити / подобатися","category":"VERB FORMS · A2","promptText":"любити / подобатися","example":"Früher mochte ich keinen Kaffee.","exampleTranslation":"Раніше я не любив / не любила каву.","explanation":"Präteritum: mochte. Perfekt: hat gemocht.","response":{"mode":"text","scope":"phrase","accepted":["mögen (mag) · mochte · hat gemocht"],"caseSensitive":false,"punctuationSensitive":false},"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-muessen-learn","targetId":"past-verb-a2-muessen","type":"recall","word":"müssen (muss) · musste · hat gemusst","translation":"мусити","category":"VERB FORMS · A2","promptText":"мусити","example":"Letzte Woche musste ich lange arbeiten.","exampleTranslation":"Минулого тижня мені довелося довго працювати.","explanation":"Präteritum: musste. Perfekt: hat gemusst.","response":{"mode":"text","scope":"phrase","accepted":["müssen (muss) · musste · hat gemusst"],"caseSensitive":false,"punctuationSensitive":false},"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-sollen-learn","targetId":"past-verb-a2-sollen","type":"recall","word":"sollen (soll) · sollte · hat gesollt","translation":"мати обов'язок / слід","category":"VERB FORMS · A2","promptText":"мати обов'язок / слід","example":"Der Arzt sagte, ich sollte zu Hause bleiben.","exampleTranslation":"Лікар сказав, що мені слід залишитися вдома.","explanation":"Präteritum: sollte. Perfekt: hat gesollt.","response":{"mode":"text","scope":"phrase","accepted":["sollen (soll) · sollte · hat gesollt"],"caseSensitive":false,"punctuationSensitive":false},"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-wollen-learn","targetId":"past-verb-a2-wollen","type":"recall","word":"wollen (will) · wollte · hat gewollt","translation":"хотіти","category":"VERB FORMS · A2","promptText":"хотіти","example":"Als Kind wollte ich Ärztin werden.","exampleTranslation":"У дитинстві я хотіла стати лікаркою.","explanation":"Präteritum: wollte. Perfekt: hat gewollt.","response":{"mode":"text","scope":"phrase","accepted":["wollen (will) · wollte · hat gewollt"],"caseSensitive":false,"punctuationSensitive":false},"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-werden-learn","targetId":"past-verb-a2-werden","type":"recall","word":"werden (wird) · wurde · ist geworden","translation":"ставати","category":"VERB FORMS · A2","promptText":"ставати","example":"Er wurde 1985 in Wien geboren.","exampleTranslation":"Він народився у Відні 1985 року.","explanation":"Präteritum: wurde. Perfekt: ist geworden.","response":{"mode":"text","scope":"phrase","accepted":["werden (wird) · wurde · ist geworden"],"caseSensitive":false,"punctuationSensitive":false},"practiceVariants":false,"auxiliary":{"verb":"sein","form":"ist"}},
  {"id":"past-verbs-a2-schreiben-learn","targetId":"past-verb-a2-schreiben","type":"recall","word":"schreiben (schreibt) · schrieb · hat geschrieben","translation":"писати","category":"VERB FORMS · A2","promptText":"писати","example":"Sie schrieb mir eine lange E-Mail.","exampleTranslation":"Вона написала мені довгий електронний лист.","explanation":"Präteritum: schrieb. Perfekt: hat geschrieben.","response":{"mode":"text","scope":"phrase","accepted":["schreiben (schreibt) · schrieb · hat geschrieben"],"caseSensitive":false,"punctuationSensitive":false},"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-duerfen-practice","targetId":"past-verb-a2-duerfen","type":"cloze","word":"dürfen (darf)","translation":"мати дозвіл","category":"PAST VERB FORMS · A2","promptText":"Schreibe Präteritum und Perfekt von dürfen.","example":"Als Kind durfte ich lange aufbleiben.","exampleTranslation":"У дитинстві мені дозволяли довго не спати.","explanation":"Präteritum: durfte. Perfekt: hat gedurft.","response":{"mode":"text","scope":"phrase","accepted":["durfte / hat gedurft"],"caseSensitive":false,"punctuationSensitive":false},"answer":"durfte / hat gedurft","answerTranslation":"durfte / hat gedurft","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-koennen-practice","targetId":"past-verb-a2-koennen","type":"cloze","word":"können (kann)","translation":"могти / вміти","category":"PAST VERB FORMS · A2","promptText":"Schreibe Präteritum und Perfekt von können.","example":"Als Kind konnte ich schon schwimmen.","exampleTranslation":"У дитинстві я вже вмів / вміла плавати.","explanation":"Präteritum: konnte. Perfekt: hat gekonnt.","response":{"mode":"text","scope":"phrase","accepted":["konnte / hat gekonnt"],"caseSensitive":false,"punctuationSensitive":false},"answer":"konnte / hat gekonnt","answerTranslation":"konnte / hat gekonnt","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-moegen-practice","targetId":"past-verb-a2-moegen","type":"cloze","word":"mögen (mag)","translation":"любити / подобатися","category":"PAST VERB FORMS · A2","promptText":"Schreibe Präteritum und Perfekt von mögen.","example":"Früher mochte ich keinen Kaffee.","exampleTranslation":"Раніше я не любив / не любила каву.","explanation":"Präteritum: mochte. Perfekt: hat gemocht.","response":{"mode":"text","scope":"phrase","accepted":["mochte / hat gemocht"],"caseSensitive":false,"punctuationSensitive":false},"answer":"mochte / hat gemocht","answerTranslation":"mochte / hat gemocht","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-muessen-practice","targetId":"past-verb-a2-muessen","type":"cloze","word":"müssen (muss)","translation":"мусити","category":"PAST VERB FORMS · A2","promptText":"Schreibe Präteritum und Perfekt von müssen.","example":"Letzte Woche musste ich lange arbeiten.","exampleTranslation":"Минулого тижня мені довелося довго працювати.","explanation":"Präteritum: musste. Perfekt: hat gemusst.","response":{"mode":"text","scope":"phrase","accepted":["musste / hat gemusst"],"caseSensitive":false,"punctuationSensitive":false},"answer":"musste / hat gemusst","answerTranslation":"musste / hat gemusst","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-sollen-practice","targetId":"past-verb-a2-sollen","type":"cloze","word":"sollen (soll)","translation":"мати обов'язок / слід","category":"PAST VERB FORMS · A2","promptText":"Schreibe Präteritum und Perfekt von sollen.","example":"Der Arzt sagte, ich sollte zu Hause bleiben.","exampleTranslation":"Лікар сказав, що мені слід залишитися вдома.","explanation":"Präteritum: sollte. Perfekt: hat gesollt.","response":{"mode":"text","scope":"phrase","accepted":["sollte / hat gesollt"],"caseSensitive":false,"punctuationSensitive":false},"answer":"sollte / hat gesollt","answerTranslation":"sollte / hat gesollt","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-wollen-practice","targetId":"past-verb-a2-wollen","type":"cloze","word":"wollen (will)","translation":"хотіти","category":"PAST VERB FORMS · A2","promptText":"Schreibe Präteritum und Perfekt von wollen.","example":"Als Kind wollte ich Ärztin werden.","exampleTranslation":"У дитинстві я хотіла стати лікаркою.","explanation":"Präteritum: wollte. Perfekt: hat gewollt.","response":{"mode":"text","scope":"phrase","accepted":["wollte / hat gewollt"],"caseSensitive":false,"punctuationSensitive":false},"answer":"wollte / hat gewollt","answerTranslation":"wollte / hat gewollt","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}},
  {"id":"past-verbs-a2-werden-practice","targetId":"past-verb-a2-werden","type":"cloze","word":"werden (wird)","translation":"ставати","category":"PAST VERB FORMS · A2","promptText":"Schreibe Präteritum und Perfekt von werden.","example":"Er wurde 1985 in Wien geboren.","exampleTranslation":"Він народився у Відні 1985 року.","explanation":"Präteritum: wurde. Perfekt: ist geworden.","response":{"mode":"text","scope":"phrase","accepted":["wurde / ist geworden"],"caseSensitive":false,"punctuationSensitive":false},"answer":"wurde / ist geworden","answerTranslation":"wurde / ist geworden","practiceVariants":false,"auxiliary":{"verb":"sein","form":"ist"}},
  {"id":"past-verbs-a2-schreiben-practice","targetId":"past-verb-a2-schreiben","type":"cloze","word":"schreiben (schreibt)","translation":"писати","category":"PAST VERB FORMS · A2","promptText":"Schreibe Präteritum und Perfekt von schreiben.","example":"Sie schrieb mir eine lange E-Mail.","exampleTranslation":"Вона написала мені довгий електронний лист.","explanation":"Präteritum: schrieb. Perfekt: hat geschrieben.","response":{"mode":"text","scope":"phrase","accepted":["schrieb / hat geschrieben"],"caseSensitive":false,"punctuationSensitive":false},"answer":"schrieb / hat geschrieben","answerTranslation":"schrieb / hat geschrieben","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Минулий час · A2",
  "label": "Минулий час · A2",
  "badge": "A2",
  "tip": "Use Präteritum for modal verbs and common biography facts; retain Perfekt for everyday past events.",
  "guide": {
    "title": "Минулий час A2: Präteritum і Perfekt",
    "intro": "Вивчайте дієслова рівня A2 як повний набір форм, щоб упізнавати минулий час у текстах і вживати Perfekt у розмові.",
    "rules": [
      {
        "title": "Präteritum",
        "detail": "Ця проста форма минулого часу часто трапляється в письмових текстах і розповідях.",
        "formula": "gehen → ging · finden → fand"
      },
      {
        "title": "Perfekt",
        "detail": "Perfekt складається з haben або sein та Partizip II.",
        "formula": "hat gefunden · ist gegangen"
      },
      {
        "title": "Haben або sein",
        "detail": "Дієслова руху та зміни стану зазвичай утворюють Perfekt з sein; деякі дієслова допускають обидва допоміжні дієслова залежно від значення.",
        "formula": "ist gefahren · hat das Auto gefahren",
        "visual": {
          "auxiliary": {}
        }
      },
      {
        "title": "Упізнавайте форми в парі",
        "detail": "Під час практики вводьте спочатку Präteritum, а потім Perfekt через похилу риску.",
        "formula": "begann / hat begonnen"
      }
    ]
  },
  "id": "past-verbs-a2",
  "catalog": {"title":"Минулий час · A2","germanTitle":"Vergangenheit · A2","outcome":"Уживати Präteritum модальних дієслів і поширені форми для розповіді про життя поряд із Perfekt.","className":"Морфологія","level":"A2"},
  cards,
  stages: [
    {
      "id": "past-verbs-a2-learn",
      "title": "Вивчення минулого часу · A2",
      "objective": "Прочитайте інфінітив, теперішній час, Präteritum і Perfekt кожного дієслова рівня A2.",
      "mode": "learn",
      "chapter": "Минулий час · A2",
      "phase": "Вивчення",
      "progressId": "past-verbs-a2-learn",
      cards: selectCards(cardsByKey, [
        "past-verbs-a2-duerfen-learn",
        "past-verbs-a2-koennen-learn",
        "past-verbs-a2-moegen-learn",
        "past-verbs-a2-muessen-learn",
        "past-verbs-a2-sollen-learn",
        "past-verbs-a2-wollen-learn",
        "past-verbs-a2-werden-learn",
        "past-verbs-a2-schreiben-learn"
      ]),
    },
    {
      "id": "past-verbs-a2-practice",
      "title": "Практика минулого часу · A2",
      "objective": "Введіть Präteritum і Perfekt кожного дієслова через похилу риску.",
      "mode": "input",
      "chapter": "Минулий час · A2",
      "phase": "Практика",
      "progressId": "past-verbs-a2-practice",
      cards: selectCards(cardsByKey, [
        "past-verbs-a2-duerfen-practice",
        "past-verbs-a2-koennen-practice",
        "past-verbs-a2-moegen-practice",
        "past-verbs-a2-muessen-practice",
        "past-verbs-a2-sollen-practice",
        "past-verbs-a2-wollen-practice",
        "past-verbs-a2-werden-practice",
        "past-verbs-a2-schreiben-practice"
      ]),
    },
  ],
};
