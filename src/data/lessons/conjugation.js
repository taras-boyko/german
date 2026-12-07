import { selectCards } from "../shared.js";

const shared_0 = [{"label":"ich"},{"label":"du"},{"label":"er/sie/es"},{"label":"wir"},{"label":"ihr"},{"label":"sie/Sie"}];
const shared_1 = [{"stem":"mach","ending":"e"},{"stem":"mach","ending":"st"},{"stem":"mach","ending":"t"},{"stem":"mach","ending":"en"},{"stem":"mach","ending":"t"},{"stem":"mach","ending":"en"}];
const shared_2 = {"label":"Präs.","title":"Präsens","cells":shared_1};
const shared_3 = [shared_2];
const shared_4 = {"title":"machen","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":0}};
const shared_5 = {"title":"machen","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":1}};
const shared_6 = {"title":"machen","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":2}};
const shared_7 = {"title":"machen","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":3}};
const shared_8 = {"title":"machen","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":4}};
const shared_9 = {"title":"machen","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":5}};
const shared_10 = [{"stem":"arbeit","ending":"e"},{"stem":"arbeit","ending":"est"},{"stem":"arbeit","ending":"et"},{"stem":"arbeit","ending":"en"},{"stem":"arbeit","ending":"et"},{"stem":"arbeit","ending":"en"}];
const shared_11 = {"label":"Präs.","title":"Präsens","cells":shared_10};
const shared_12 = [shared_11];
const shared_13 = {"title":"arbeiten · додаткове e","forms":true,"columns":shared_0,"rows":shared_12,"active":{"row":0,"column":0}};
const shared_14 = {"title":"arbeiten · додаткове e","forms":true,"columns":shared_0,"rows":shared_12,"active":{"row":0,"column":1}};
const shared_15 = {"title":"arbeiten · додаткове e","forms":true,"columns":shared_0,"rows":shared_12,"active":{"row":0,"column":2}};
const shared_16 = {"title":"arbeiten · додаткове e","forms":true,"columns":shared_0,"rows":shared_12,"active":{"row":0,"column":3}};
const shared_17 = {"title":"arbeiten · додаткове e","forms":true,"columns":shared_0,"rows":shared_12,"active":{"row":0,"column":4}};
const shared_18 = {"title":"arbeiten · додаткове e","forms":true,"columns":shared_0,"rows":shared_12,"active":{"row":0,"column":5}};
const shared_19 = [{"stem":"atm","ending":"e"},{"stem":"atm","ending":"est"},{"stem":"atm","ending":"et"},{"stem":"atm","ending":"en"},{"stem":"atm","ending":"et"},{"stem":"atm","ending":"en"}];
const shared_20 = {"label":"Präs.","title":"Präsens","cells":shared_19};
const shared_21 = [shared_20];
const shared_22 = {"title":"atmen · додаткове e","forms":true,"columns":shared_0,"rows":shared_21,"active":{"row":0,"column":1}};
const shared_23 = [{"stem":"land","ending":"e"},{"stem":"land","ending":"est"},{"stem":"land","ending":"et"},{"stem":"land","ending":"en"},{"stem":"land","ending":"et"},{"stem":"land","ending":"en"}];
const shared_24 = {"label":"Präs.","title":"Präsens","cells":shared_23};
const shared_25 = [shared_24];
const shared_26 = {"title":"landen · додаткове e","forms":true,"columns":shared_0,"rows":shared_25,"active":{"row":0,"column":2}};
const shared_27 = [{"stem":"rechn","ending":"e"},{"stem":"rechn","ending":"est"},{"stem":"rechn","ending":"et"},{"stem":"rechn","ending":"en"},{"stem":"rechn","ending":"et"},{"stem":"rechn","ending":"en"}];
const shared_28 = {"label":"Präs.","title":"Präsens","cells":shared_27};
const shared_29 = [shared_28];
const shared_30 = {"title":"rechnen · додаткове e","forms":true,"columns":shared_0,"rows":shared_29,"active":{"row":0,"column":4}};
const shared_31 = [{"stem":"heiß","ending":"e"},{"stem":"heiß","ending":"t"},{"stem":"heiß","ending":"t"},{"stem":"heiß","ending":"en"},{"stem":"heiß","ending":"t"},{"stem":"heiß","ending":"en"}];
const shared_32 = {"label":"Präs.","title":"Präsens","cells":shared_31};
const shared_33 = [shared_32];
const shared_34 = {"title":"heißen · du -t замість -st","forms":true,"columns":shared_0,"rows":shared_33,"active":{"row":0,"column":1}};
const shared_35 = [{"stem":"tanz","ending":"e"},{"stem":"tanz","ending":"t"},{"stem":"tanz","ending":"t"},{"stem":"tanz","ending":"en"},{"stem":"tanz","ending":"t"},{"stem":"tanz","ending":"en"}];
const shared_36 = {"label":"Präs.","title":"Präsens","cells":shared_35};
const shared_37 = [shared_36];
const shared_38 = {"title":"tanzen · du -t замість -st","forms":true,"columns":shared_0,"rows":shared_37,"active":{"row":0,"column":1}};
const shared_39 = [{"stem":"übersetz","ending":"e"},{"stem":"übersetz","ending":"t"},{"stem":"übersetz","ending":"t"},{"stem":"übersetz","ending":"en"},{"stem":"übersetz","ending":"t"},{"stem":"übersetz","ending":"en"}];
const shared_40 = {"label":"Präs.","title":"Präsens","cells":shared_39};
const shared_41 = [shared_40];
const shared_42 = {"title":"übersetzen · du -t замість -st","forms":true,"columns":shared_0,"rows":shared_41,"active":{"row":0,"column":1}};

const cardsByKey = {
  "conjugation-regular-learn:ich-mache:1dezuid:recall:1icat4u": {"word":"ich mache","translation":"я роблю","category":"WEAK VERB · MACHEN","example":"Ich mache heute die Hausaufgaben.","exampleTranslation":"Я сьогодні роблю домашнє завдання.","answerParts":{"stem":"mach","ending":"e"},"paradigm":shared_4,"id":"conjugation-regular-learn:ich-mache:1dezuid:recall:1icat4u","targetId":"conjugation-regular-learn:ich-mache:1dezuid","type":"recall","promptText":"я роблю","response":{"mode":"text","scope":"phrase","accepted":["ich mache"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-regular-learn:du-machst:dhtqrc:recall:smkphh": {"word":"du machst","translation":"ти робиш","category":"WEAK VERB · MACHEN","example":"Du machst das sehr gut.","exampleTranslation":"Ти робиш це дуже добре.","answerParts":{"stem":"mach","ending":"st"},"paradigm":shared_5,"id":"conjugation-regular-learn:du-machst:dhtqrc:recall:smkphh","targetId":"conjugation-regular-learn:du-machst:dhtqrc","type":"recall","promptText":"ти робиш","response":{"mode":"text","scope":"phrase","accepted":["du machst"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-regular-learn:er-sie-es-macht:1xyj2ti:recall:3yehjm": {"word":"er / sie / es macht","translation":"він / вона / воно робить","category":"WEAK VERB · MACHEN","example":"Sie macht jeden Morgen Sport.","exampleTranslation":"Вона щоранку займається спортом.","answerParts":{"stem":"mach","ending":"t"},"paradigm":shared_6,"id":"conjugation-regular-learn:er-sie-es-macht:1xyj2ti:recall:3yehjm","targetId":"conjugation-regular-learn:er-sie-es-macht:1xyj2ti","type":"recall","promptText":"він / вона / воно робить","response":{"mode":"text","scope":"phrase","accepted":["er / sie / es macht"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-regular-learn:wir-machen:wi7ogp:recall:p4vwtk": {"word":"wir machen","translation":"ми робимо","category":"WEAK VERB · MACHEN","example":"Wir machen eine Pause.","exampleTranslation":"Ми робимо перерву.","answerParts":{"stem":"mach","ending":"en"},"paradigm":shared_7,"id":"conjugation-regular-learn:wir-machen:wi7ogp:recall:p4vwtk","targetId":"conjugation-regular-learn:wir-machen:wi7ogp","type":"recall","promptText":"ми робимо","response":{"mode":"text","scope":"phrase","accepted":["wir machen"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-regular-learn:ihr-macht:ga0paq:recall:a2stdc": {"word":"ihr macht","translation":"ви робите","category":"WEAK VERB · MACHEN","example":"Ihr macht eine gute Arbeit.","exampleTranslation":"Ви робите гарну роботу.","answerParts":{"stem":"mach","ending":"t"},"paradigm":shared_8,"id":"conjugation-regular-learn:ihr-macht:ga0paq:recall:a2stdc","targetId":"conjugation-regular-learn:ihr-macht:ga0paq","type":"recall","promptText":"ви робите","response":{"mode":"text","scope":"phrase","accepted":["ihr macht"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-regular-learn:sie-sie-machen:hc5a9:recall:jg8k3v": {"word":"sie / Sie machen","translation":"вони / Ви робите","category":"WEAK VERB · MACHEN","example":"Sie machen die Übung zusammen.","exampleTranslation":"Вони роблять вправу разом.","answerParts":{"stem":"mach","ending":"en"},"paradigm":shared_9,"id":"conjugation-regular-learn:sie-sie-machen:hc5a9:recall:jg8k3v","targetId":"conjugation-regular-learn:sie-sie-machen:hc5a9","type":"recall","promptText":"вони / Ви робите","response":{"mode":"text","scope":"phrase","accepted":["sie / Sie machen"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:ich-arbeite:1w440j8:recall:17g84qm": {"word":"ich arbeite","translation":"я працюю","category":"WEAK VERB · ARBEITEN","example":"Ich arbeite in einem Hotel.","exampleTranslation":"Я працюю в готелі.","answerParts":{"stem":"arbeit","ending":"e"},"paradigm":shared_13,"id":"conjugation-extra-e-learn:ich-arbeite:1w440j8:recall:17g84qm","targetId":"conjugation-extra-e-learn:ich-arbeite:1w440j8","type":"recall","promptText":"я працюю","response":{"mode":"text","scope":"phrase","accepted":["ich arbeite"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:du-arbeitest:1m7a668:recall:1s40tyz": {"word":"du arbeitest","translation":"ти працюєш","category":"WEAK VERB · ARBEITEN","example":"Du arbeitest heute lange.","exampleTranslation":"Ти сьогодні працюєш довго.","answerParts":{"stem":"arbeit","ending":"est"},"paradigm":shared_14,"id":"conjugation-extra-e-learn:du-arbeitest:1m7a668:recall:1s40tyz","targetId":"conjugation-extra-e-learn:du-arbeitest:1m7a668","type":"recall","promptText":"ти працюєш","response":{"mode":"text","scope":"phrase","accepted":["du arbeitest"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:er-sie-es-arbeitet:qie8fp:recall:1y5hj0t": {"word":"er / sie / es arbeitet","translation":"він / вона / воно працює","category":"WEAK VERB · ARBEITEN","example":"Er arbeitet im Büro.","exampleTranslation":"Він працює в офісі.","answerParts":{"stem":"arbeit","ending":"et"},"paradigm":shared_15,"id":"conjugation-extra-e-learn:er-sie-es-arbeitet:qie8fp:recall:1y5hj0t","targetId":"conjugation-extra-e-learn:er-sie-es-arbeitet:qie8fp","type":"recall","promptText":"він / вона / воно працює","response":{"mode":"text","scope":"phrase","accepted":["er / sie / es arbeitet"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:wir-arbeiten:d06o52:recall:1mky6ih": {"word":"wir arbeiten","translation":"ми працюємо","category":"WEAK VERB · ARBEITEN","example":"Wir arbeiten jeden Tag.","exampleTranslation":"Ми працюємо щодня.","answerParts":{"stem":"arbeit","ending":"en"},"paradigm":shared_16,"id":"conjugation-extra-e-learn:wir-arbeiten:d06o52:recall:1mky6ih","targetId":"conjugation-extra-e-learn:wir-arbeiten:d06o52","type":"recall","promptText":"ми працюємо","response":{"mode":"text","scope":"phrase","accepted":["wir arbeiten"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:ihr-arbeitet:1xc29j4:recall:otu0z2": {"word":"ihr arbeitet","translation":"ви працюєте","category":"WEAK VERB · ARBEITEN","example":"Ihr arbeitet sehr schnell.","exampleTranslation":"Ви працюєте дуже швидко.","answerParts":{"stem":"arbeit","ending":"et"},"paradigm":shared_17,"id":"conjugation-extra-e-learn:ihr-arbeitet:1xc29j4:recall:otu0z2","targetId":"conjugation-extra-e-learn:ihr-arbeitet:1xc29j4","type":"recall","promptText":"ви працюєте","response":{"mode":"text","scope":"phrase","accepted":["ihr arbeitet"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:sie-sie-arbeiten:l946xq:recall:u0ke4a": {"word":"sie / Sie arbeiten","translation":"вони / Ви працюють / працюєте","category":"WEAK VERB · ARBEITEN","example":"Sie arbeiten in Berlin.","exampleTranslation":"Вони працюють у Берліні.","answerParts":{"stem":"arbeit","ending":"en"},"paradigm":shared_18,"id":"conjugation-extra-e-learn:sie-sie-arbeiten:l946xq:recall:u0ke4a","targetId":"conjugation-extra-e-learn:sie-sie-arbeiten:l946xq","type":"recall","promptText":"вони / Ви працюють / працюєте","response":{"mode":"text","scope":"phrase","accepted":["sie / Sie arbeiten"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:du-atmest:hi8mu:recall:1unxyh7": {"word":"du atmest","translation":"ти дихаєш","category":"EXTRA -E · ATMEN","example":"Du atmest tief ein.","exampleTranslation":"Ти глибоко вдихаєш.","answerParts":{"stem":"atm","ending":"est"},"paradigm":shared_22,"id":"conjugation-extra-e-learn:du-atmest:hi8mu:recall:1unxyh7","targetId":"conjugation-extra-e-learn:du-atmest:hi8mu","type":"recall","promptText":"ти дихаєш","response":{"mode":"text","scope":"phrase","accepted":["du atmest"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:er-sie-es-landet:r22lif:recall:u3vscd": {"word":"er / sie / es landet","translation":"він / вона / воно приземляється","category":"EXTRA -E · LANDEN","example":"Das Flugzeug landet um acht Uhr.","exampleTranslation":"Літак приземляється о восьмій.","answerParts":{"stem":"land","ending":"et"},"paradigm":shared_26,"id":"conjugation-extra-e-learn:er-sie-es-landet:r22lif:recall:u3vscd","targetId":"conjugation-extra-e-learn:er-sie-es-landet:r22lif","type":"recall","promptText":"він / вона / воно приземляється","response":{"mode":"text","scope":"phrase","accepted":["er / sie / es landet"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-extra-e-learn:ihr-rechnet:a1w8c9:recall:107ytsc": {"word":"ihr rechnet","translation":"ви рахуєте","category":"EXTRA -E · RECHNEN","example":"Ihr rechnet die Aufgabe.","exampleTranslation":"Ви рахуєте завдання.","answerParts":{"stem":"rechn","ending":"et"},"paradigm":shared_30,"id":"conjugation-extra-e-learn:ihr-rechnet:a1w8c9:recall:107ytsc","targetId":"conjugation-extra-e-learn:ihr-rechnet:a1w8c9","type":"recall","promptText":"ви рахуєте","response":{"mode":"text","scope":"phrase","accepted":["ihr rechnet"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-sibilants-learn:du-hei-t:w9q849:recall:1isv1uf": {"word":"du heißt","translation":"тебе звати","category":"SIBILANT STEM · HEISSEN","example":"Wie heißt du?","exampleTranslation":"Як тебе звати?","answerParts":{"stem":"heiß","ending":"t"},"paradigm":shared_34,"id":"conjugation-sibilants-learn:du-hei-t:w9q849:recall:1isv1uf","targetId":"conjugation-sibilants-learn:du-hei-t:w9q849","type":"recall","promptText":"тебе звати","response":{"mode":"text","scope":"phrase","accepted":["du heißt"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-sibilants-learn:du-tanzt:vtpyao:recall:1tu4yuh": {"word":"du tanzt","translation":"ти танцюєш","category":"SIBILANT STEM · TANZEN","example":"Du tanzt sehr gut.","exampleTranslation":"Ти дуже добре танцюєш.","answerParts":{"stem":"tanz","ending":"t"},"paradigm":shared_38,"id":"conjugation-sibilants-learn:du-tanzt:vtpyao:recall:1tu4yuh","targetId":"conjugation-sibilants-learn:du-tanzt:vtpyao","type":"recall","promptText":"ти танцюєш","response":{"mode":"text","scope":"phrase","accepted":["du tanzt"],"caseSensitive":false,"punctuationSensitive":false}},
  "conjugation-sibilants-learn:du-ubersetzt:9tqdkj:recall:z962st": {"word":"du übersetzt","translation":"ти перекладаєш","category":"SIBILANT STEM · ÜBERSETZEN","example":"Du übersetzt den Text.","exampleTranslation":"Ти перекладаєш текст.","answerParts":{"stem":"übersetz","ending":"t"},"paradigm":shared_42,"id":"conjugation-sibilants-learn:du-ubersetzt:9tqdkj:recall:z962st","targetId":"conjugation-sibilants-learn:du-ubersetzt:9tqdkj","type":"recall","promptText":"ти перекладаєш","response":{"mode":"text","scope":"phrase","accepted":["du übersetzt"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"ich mache","translation":"я роблю","category":"WEAK VERB · MACHEN","example":"Ich mache heute die Hausaufgaben.","exampleTranslation":"Я сьогодні роблю домашнє завдання.","answerParts":{"stem":"mach","ending":"e"},"paradigm":shared_4},
  {"word":"du machst","translation":"ти робиш","category":"WEAK VERB · MACHEN","example":"Du machst das sehr gut.","exampleTranslation":"Ти робиш це дуже добре.","answerParts":{"stem":"mach","ending":"st"},"paradigm":shared_5},
  {"word":"er / sie / es macht","translation":"він / вона / воно робить","category":"WEAK VERB · MACHEN","example":"Sie macht jeden Morgen Sport.","exampleTranslation":"Вона щоранку займається спортом.","answerParts":{"stem":"mach","ending":"t"},"paradigm":shared_6},
  {"word":"wir machen","translation":"ми робимо","category":"WEAK VERB · MACHEN","example":"Wir machen eine Pause.","exampleTranslation":"Ми робимо перерву.","answerParts":{"stem":"mach","ending":"en"},"paradigm":shared_7},
  {"word":"ihr macht","translation":"ви робите","category":"WEAK VERB · MACHEN","example":"Ihr macht eine gute Arbeit.","exampleTranslation":"Ви робите гарну роботу.","answerParts":{"stem":"mach","ending":"t"},"paradigm":shared_8},
  {"word":"sie / Sie machen","translation":"вони / Ви робите","category":"WEAK VERB · MACHEN","example":"Sie machen die Übung zusammen.","exampleTranslation":"Вони роблять вправу разом.","answerParts":{"stem":"mach","ending":"en"},"paradigm":shared_9},
  {"word":"ich arbeite","translation":"я працюю","category":"WEAK VERB · ARBEITEN","example":"Ich arbeite in einem Hotel.","exampleTranslation":"Я працюю в готелі.","answerParts":{"stem":"arbeit","ending":"e"},"paradigm":shared_13},
  {"word":"du arbeitest","translation":"ти працюєш","category":"WEAK VERB · ARBEITEN","example":"Du arbeitest heute lange.","exampleTranslation":"Ти сьогодні працюєш довго.","answerParts":{"stem":"arbeit","ending":"est"},"paradigm":shared_14},
  {"word":"er / sie / es arbeitet","translation":"він / вона / воно працює","category":"WEAK VERB · ARBEITEN","example":"Er arbeitet im Büro.","exampleTranslation":"Він працює в офісі.","answerParts":{"stem":"arbeit","ending":"et"},"paradigm":shared_15},
  {"word":"wir arbeiten","translation":"ми працюємо","category":"WEAK VERB · ARBEITEN","example":"Wir arbeiten jeden Tag.","exampleTranslation":"Ми працюємо щодня.","answerParts":{"stem":"arbeit","ending":"en"},"paradigm":shared_16},
  {"word":"ihr arbeitet","translation":"ви працюєте","category":"WEAK VERB · ARBEITEN","example":"Ihr arbeitet sehr schnell.","exampleTranslation":"Ви працюєте дуже швидко.","answerParts":{"stem":"arbeit","ending":"et"},"paradigm":shared_17},
  {"word":"sie / Sie arbeiten","translation":"вони / Ви працюють / працюєте","category":"WEAK VERB · ARBEITEN","example":"Sie arbeiten in Berlin.","exampleTranslation":"Вони працюють у Берліні.","answerParts":{"stem":"arbeit","ending":"en"},"paradigm":shared_18},
  {"word":"du atmest","translation":"ти дихаєш","category":"EXTRA -E · ATMEN","example":"Du atmest tief ein.","exampleTranslation":"Ти глибоко вдихаєш.","answerParts":{"stem":"atm","ending":"est"},"paradigm":shared_22},
  {"word":"er / sie / es landet","translation":"він / вона / воно приземляється","category":"EXTRA -E · LANDEN","example":"Das Flugzeug landet um acht Uhr.","exampleTranslation":"Літак приземляється о восьмій.","answerParts":{"stem":"land","ending":"et"},"paradigm":shared_26},
  {"word":"ihr rechnet","translation":"ви рахуєте","category":"EXTRA -E · RECHNEN","example":"Ihr rechnet die Aufgabe.","exampleTranslation":"Ви рахуєте завдання.","answerParts":{"stem":"rechn","ending":"et"},"paradigm":shared_30},
  {"word":"du heißt","translation":"тебе звати","category":"SIBILANT STEM · HEISSEN","example":"Wie heißt du?","exampleTranslation":"Як тебе звати?","answerParts":{"stem":"heiß","ending":"t"},"paradigm":shared_34},
  {"word":"du tanzt","translation":"ти танцюєш","category":"SIBILANT STEM · TANZEN","example":"Du tanzt sehr gut.","exampleTranslation":"Ти дуже добре танцюєш.","answerParts":{"stem":"tanz","ending":"t"},"paradigm":shared_38},
  {"word":"du übersetzt","translation":"ти перекладаєш","category":"SIBILANT STEM · ÜBERSETZEN","example":"Du übersetzt den Text.","exampleTranslation":"Ти перекладаєш текст.","answerParts":{"stem":"übersetz","ending":"t"},"paradigm":shared_42}
];

export default {
  "title": "Відмінювання дієслів",
  "label": "Відмінювання дієслів",
  "badge": "V",
  "tip": "Weak verbs take regular endings: -e, -st, -t, -en, -t, -en. After a stem ending in -t or -d, add an extra e.",
  "guide": {
    "title": "Слабкі дієслова в Präsens",
    "intro": "Візьміть основу дієслова й доберіть закінчення, що відповідає підмету.",
    "rules": [
      {
        "title": "Використовуйте регулярні закінчення",
        "detail": "Більшість слабких дієслів відмінюються за однаковою схемою від ich до sie/Sie.",
        "formula": "ich -e · du -st · er/sie/es -t · wir -en · ihr -t · sie/Sie -en"
      },
      {
        "title": "Додавайте додаткове -e",
        "detail": "Якщо основа закінчується на -t, -d або приголосний + -m/-n, додайте e перед закінченням.",
        "formula": "du arbeitest · er arbeitet · ihr arbeitet",
        "table": {
          "columns": [
            {
              "label": "mach-"
            },
            {
              "label": "arbeit-"
            }
          ],
          "rows": [
            {
              "label": "ich",
              "cells": [
                "-e",
                "-e"
              ]
            },
            {
              "label": "du",
              "cells": [
                "-st",
                "-est"
              ]
            },
            {
              "label": "er/sie/es",
              "cells": [
                "-t",
                "-et"
              ]
            },
            {
              "label": "wir",
              "cells": [
                "-en",
                "-en"
              ]
            },
            {
              "label": "ihr",
              "cells": [
                "-t",
                "-et"
              ]
            },
            {
              "label": "sie/Sie",
              "cells": [
                "-en",
                "-en"
              ]
            }
          ],
          "highlights": [
            {
              "row": 1,
              "column": 1
            },
            {
              "row": 2,
              "column": 1
            },
            {
              "row": 4,
              "column": 1
            }
          ],
          "note": "Додаткове e з'являється лише перед закінченнями -st і -t."
        }
      },
      {
        "title": "Не додавайте зайве -s",
        "detail": "В основах на -s, -ß або -z форма du має закінчення -t замість -st.",
        "formula": "du heißt · du tanzt · du übersetzt"
      }
    ]
  },
  "id": "conjugation",
  "catalog": {"title":"Відмінювання дієслів","germanTitle":"Verbkonjugation","outcome":"Уживати правильні закінчення теперішнього часу й дотримуватися правил правопису.","className":"Морфологія"},
  cards,
  stages: [
    {
      "id": "conjugation-regular-learn",
      "title": "Вивчення: правильні закінчення",
      "objective": "Дотримуйтеся схеми закінчень від ich до sie/Sie.",
      "mode": "learn",
      "chapter": "Правильні закінчення",
      "phase": "Вивчення",
      "progressId": "conjugation-regular-learn",
      cards: selectCards(cardsByKey, [
        "conjugation-regular-learn:ich-mache:1dezuid:recall:1icat4u",
        "conjugation-regular-learn:du-machst:dhtqrc:recall:smkphh",
        "conjugation-regular-learn:er-sie-es-macht:1xyj2ti:recall:3yehjm",
        "conjugation-regular-learn:wir-machen:wi7ogp:recall:p4vwtk",
        "conjugation-regular-learn:ihr-macht:ga0paq:recall:a2stdc",
        "conjugation-regular-learn:sie-sie-machen:hc5a9:recall:jg8k3v"
      ]),
    },
    {
      "id": "conjugation-regular-recall",
      "title": "Практика: правильні закінчення",
      "objective": "Напишіть відповідь німецькою за українським значенням. Дотримуйтеся схеми закінчень від ich до sie/Sie.",
      "mode": "input",
      "chapter": "Правильні закінчення",
      "phase": "Практика",
      "progressId": "conjugation-regular-recall",
      cards: selectCards(cardsByKey, [
        ["conjugation-regular-learn:ich-mache:1dezuid:recall:1icat4u",{"id":"conjugation-regular-recall:ich-mache:1dezuid:recall:1icat4u","targetId":"conjugation-regular-recall:ich-mache:1dezuid","explanation":"Після ich до основи mach- додаємо -e: ich mache."}],
        ["conjugation-regular-learn:du-machst:dhtqrc:recall:smkphh",{"id":"conjugation-regular-recall:du-machst:dhtqrc:recall:smkphh","targetId":"conjugation-regular-recall:du-machst:dhtqrc","explanation":"Після du до основи mach- додаємо -st: du machst."}],
        ["conjugation-regular-learn:er-sie-es-macht:1xyj2ti:recall:3yehjm",{"id":"conjugation-regular-recall:er-sie-es-macht:1xyj2ti:recall:3yehjm","targetId":"conjugation-regular-recall:er-sie-es-macht:1xyj2ti","explanation":"Для er, sie, es до основи mach- додаємо -t: er macht, sie macht, es macht."}],
        ["conjugation-regular-learn:wir-machen:wi7ogp:recall:p4vwtk",{"id":"conjugation-regular-recall:wir-machen:wi7ogp:recall:p4vwtk","targetId":"conjugation-regular-recall:wir-machen:wi7ogp","explanation":"Після wir закінчення -en, форма збігається з Infinitiv: wir machen."}],
        ["conjugation-regular-learn:ihr-macht:ga0paq:recall:a2stdc",{"id":"conjugation-regular-recall:ihr-macht:ga0paq:recall:a2stdc","targetId":"conjugation-regular-recall:ihr-macht:ga0paq","explanation":"Після ihr до основи mach- додаємо -t: ihr macht. Форма збігається з er macht, але це інша особа."}],
        ["conjugation-regular-learn:sie-sie-machen:hc5a9:recall:jg8k3v",{"id":"conjugation-regular-recall:sie-sie-machen:hc5a9:recall:jg8k3v","targetId":"conjugation-regular-recall:sie-sie-machen:hc5a9","explanation":"Для sie («вони») і ввічливого Sie закінчення -en, як в Infinitiv: sie machen, Sie machen."}]
      ]),
    },
    {
      "id": "conjugation-extra-e-learn",
      "title": "Вивчення: правило додаткового -e",
      "objective": "Додавайте e після основ на -t або -d.",
      "mode": "learn",
      "chapter": "Додаткове -e",
      "phase": "Вивчення",
      "progressId": "conjugation-extra-e-learn",
      cards: selectCards(cardsByKey, [
        "conjugation-extra-e-learn:ich-arbeite:1w440j8:recall:17g84qm",
        "conjugation-extra-e-learn:du-arbeitest:1m7a668:recall:1s40tyz",
        "conjugation-extra-e-learn:er-sie-es-arbeitet:qie8fp:recall:1y5hj0t",
        "conjugation-extra-e-learn:wir-arbeiten:d06o52:recall:1mky6ih",
        "conjugation-extra-e-learn:ihr-arbeitet:1xc29j4:recall:otu0z2",
        "conjugation-extra-e-learn:sie-sie-arbeiten:l946xq:recall:u0ke4a",
        "conjugation-extra-e-learn:du-atmest:hi8mu:recall:1unxyh7",
        "conjugation-extra-e-learn:er-sie-es-landet:r22lif:recall:u3vscd",
        "conjugation-extra-e-learn:ihr-rechnet:a1w8c9:recall:107ytsc"
      ]),
    },
    {
      "id": "conjugation-extra-e-recall",
      "title": "Практика: правило додаткового -e",
      "objective": "Напишіть відповідь німецькою за українським значенням. Додавайте e після основ на -t або -d.",
      "mode": "input",
      "chapter": "Додаткове -e",
      "phase": "Практика",
      "progressId": "conjugation-extra-e-recall",
      cards: selectCards(cardsByKey, [
        ["conjugation-extra-e-learn:ich-arbeite:1w440j8:recall:17g84qm",{"id":"conjugation-extra-e-recall:ich-arbeite:1w440j8:recall:17g84qm","targetId":"conjugation-extra-e-recall:ich-arbeite:1w440j8","explanation":"Після ich до основи arbeit- додаємо лише -e: ich arbeite. Додаткове -e- потрібне тільки перед -st і -t."}],
        ["conjugation-extra-e-learn:du-arbeitest:1m7a668:recall:1s40tyz",{"id":"conjugation-extra-e-recall:du-arbeitest:1m7a668:recall:1s40tyz","targetId":"conjugation-extra-e-recall:du-arbeitest:1m7a668","explanation":"Основа arbeit- закінчується на -t, тому перед -st вставляємо -e-: du arbeitest, а не du arbeitst."}],
        ["conjugation-extra-e-learn:er-sie-es-arbeitet:qie8fp:recall:1y5hj0t",{"id":"conjugation-extra-e-recall:er-sie-es-arbeitet:qie8fp:recall:1y5hj0t","targetId":"conjugation-extra-e-recall:er-sie-es-arbeitet:qie8fp","explanation":"Основа arbeit- закінчується на -t, тому перед закінченням -t вставляємо -e-: er arbeitet, а не er arbeitt."}],
        ["conjugation-extra-e-learn:wir-arbeiten:d06o52:recall:1mky6ih",{"id":"conjugation-extra-e-recall:wir-arbeiten:d06o52:recall:1mky6ih","targetId":"conjugation-extra-e-recall:wir-arbeiten:d06o52","explanation":"Після wir закінчення -en, як в Infinitiv: wir arbeiten. Додаткове -e- тут не потрібне."}],
        ["conjugation-extra-e-learn:ihr-arbeitet:1xc29j4:recall:otu0z2",{"id":"conjugation-extra-e-recall:ihr-arbeitet:1xc29j4:recall:otu0z2","targetId":"conjugation-extra-e-recall:ihr-arbeitet:1xc29j4","explanation":"Основа arbeit- закінчується на -t, тому для ihr перед -t вставляємо -e-: ihr arbeitet."}],
        ["conjugation-extra-e-learn:sie-sie-arbeiten:l946xq:recall:u0ke4a",{"id":"conjugation-extra-e-recall:sie-sie-arbeiten:l946xq:recall:u0ke4a","targetId":"conjugation-extra-e-recall:sie-sie-arbeiten:l946xq","explanation":"Для sie («вони») і ввічливого Sie закінчення -en, як в Infinitiv: sie arbeiten, Sie arbeiten."}],
        ["conjugation-extra-e-learn:du-atmest:hi8mu:recall:1unxyh7",{"id":"conjugation-extra-e-recall:du-atmest:hi8mu:recall:1unxyh7","targetId":"conjugation-extra-e-recall:du-atmest:hi8mu","explanation":"Основа atm- закінчується на приголосний + m, тому перед -st вставляємо -e-: du atmest, а не du atmst."}],
        ["conjugation-extra-e-learn:er-sie-es-landet:r22lif:recall:u3vscd",{"id":"conjugation-extra-e-recall:er-sie-es-landet:r22lif:recall:u3vscd","targetId":"conjugation-extra-e-recall:er-sie-es-landet:r22lif","explanation":"Основа land- закінчується на -d, тому перед -t вставляємо -e-: er landet, а не er landt."}],
        ["conjugation-extra-e-learn:ihr-rechnet:a1w8c9:recall:107ytsc",{"id":"conjugation-extra-e-recall:ihr-rechnet:a1w8c9:recall:107ytsc","targetId":"conjugation-extra-e-recall:ihr-rechnet:a1w8c9","explanation":"Основа rechn- закінчується на приголосний + n, тому перед -t вставляємо -e-: ihr rechnet, а не ihr rechnt."}]
      ]),
    },
    {
      "id": "conjugation-sibilants-learn",
      "title": "Вивчення: основи на свистячі звуки",
      "objective": "Уживайте -t замість -st після основ на -s, -ß або -z.",
      "mode": "learn",
      "chapter": "Свистячі звуки",
      "phase": "Вивчення",
      "progressId": "conjugation-sibilants-learn",
      cards: selectCards(cardsByKey, [
        "conjugation-sibilants-learn:du-hei-t:w9q849:recall:1isv1uf",
        "conjugation-sibilants-learn:du-tanzt:vtpyao:recall:1tu4yuh",
        "conjugation-sibilants-learn:du-ubersetzt:9tqdkj:recall:z962st"
      ]),
    },
    {
      "id": "conjugation-sibilants-recall",
      "title": "Практика: основи на свистячі звуки",
      "objective": "Напишіть відповідь німецькою за українським значенням. Уживайте -t замість -st після основ на -s, -ß або -z.",
      "mode": "input",
      "chapter": "Свистячі звуки",
      "phase": "Практика",
      "progressId": "conjugation-sibilants-recall",
      cards: selectCards(cardsByKey, [
        ["conjugation-sibilants-learn:du-hei-t:w9q849:recall:1isv1uf",{"id":"conjugation-sibilants-recall:du-hei-t:w9q849:recall:1isv1uf","targetId":"conjugation-sibilants-recall:du-hei-t:w9q849","explanation":"Основа heiß- закінчується на ß, тому для du додаємо лише -t: du heißt, а не du heißst."}],
        ["conjugation-sibilants-learn:du-tanzt:vtpyao:recall:1tu4yuh",{"id":"conjugation-sibilants-recall:du-tanzt:vtpyao:recall:1tu4yuh","targetId":"conjugation-sibilants-recall:du-tanzt:vtpyao","explanation":"Основа tanz- закінчується на z, тому для du додаємо лише -t: du tanzt, а не du tanzst."}],
        ["conjugation-sibilants-learn:du-ubersetzt:9tqdkj:recall:z962st",{"id":"conjugation-sibilants-recall:du-ubersetzt:9tqdkj:recall:z962st","targetId":"conjugation-sibilants-recall:du-ubersetzt:9tqdkj","explanation":"Основа übersetz- закінчується на z, тому для du додаємо лише -t: du übersetzt, а не du übersetzst."}]
      ]),
    },
  ],
};
