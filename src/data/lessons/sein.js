import { selectCards } from "../shared.js";

const shared_0 = [{"label":"ich"},{"label":"du"},{"label":"er/sie/es"},{"label":"wir"},{"label":"ihr"},{"label":"sie/Sie"}];
const shared_1 = [{"stem":"bin","ending":""},{"stem":"bist","ending":""},{"stem":"ist","ending":""},{"stem":"sind","ending":""},{"stem":"seid","ending":""},{"stem":"sind","ending":""}];
const shared_2 = {"label":"Präs.","title":"Präsens","cells":shared_1};
const shared_3 = [shared_2];
const shared_4 = {"title":"sein","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":0}};
const shared_5 = {"title":"sein","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":1}};
const shared_6 = {"title":"sein","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":2}};
const shared_7 = {"title":"sein","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":3}};
const shared_8 = {"title":"sein","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":4}};
const shared_9 = {"title":"sein","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":5}};

const cardsByKey = {
  "sein-learn:ich-bin:1nn9vxn:recall:pvybd5": {"word":"ich bin","translation":"я є / я знаходжусь","category":"VERB SEIN","example":"Ich bin müde.","exampleTranslation":"Я втомлений.","answerParts":{"stem":"bin","ending":""},"paradigm":shared_4,"id":"sein-learn:ich-bin:1nn9vxn:recall:pvybd5","targetId":"sein-learn:ich-bin:1nn9vxn","type":"recall","promptText":"я є / я знаходжусь","response":{"mode":"text","scope":"phrase","accepted":["ich bin"],"caseSensitive":false,"punctuationSensitive":false}},
  "sein-learn:du-bist:1yrpe5e:recall:bghivs": {"word":"du bist","translation":"ти є / ти знаходишся","category":"VERB SEIN","example":"Du bist sehr nett.","exampleTranslation":"Ти дуже милий.","answerParts":{"stem":"bist","ending":""},"paradigm":shared_5,"id":"sein-learn:du-bist:1yrpe5e:recall:bghivs","targetId":"sein-learn:du-bist:1yrpe5e","type":"recall","promptText":"ти є / ти знаходишся","response":{"mode":"text","scope":"phrase","accepted":["du bist"],"caseSensitive":false,"punctuationSensitive":false}},
  "sein-learn:er-sie-es-ist:11vpg9r:recall:7jb9i": {"word":"er / sie / es ist","translation":"він / вона / воно є","category":"VERB SEIN","example":"Sie ist meine Schwester.","exampleTranslation":"Вона моя сестра.","answerParts":{"stem":"ist","ending":""},"paradigm":shared_6,"id":"sein-learn:er-sie-es-ist:11vpg9r:recall:7jb9i","targetId":"sein-learn:er-sie-es-ist:11vpg9r","type":"recall","promptText":"він / вона / воно є","response":{"mode":"text","scope":"phrase","accepted":["er / sie / es ist"],"caseSensitive":false,"punctuationSensitive":false}},
  "sein-learn:wir-sind:1ndejqm:recall:1hjt4qu": {"word":"wir sind","translation":"ми є / ми знаходимося","category":"VERB SEIN","example":"Wir sind zu Hause.","exampleTranslation":"Ми вдома.","answerParts":{"stem":"sind","ending":""},"paradigm":shared_7,"id":"sein-learn:wir-sind:1ndejqm:recall:1hjt4qu","targetId":"sein-learn:wir-sind:1ndejqm","type":"recall","promptText":"ми є / ми знаходимося","response":{"mode":"text","scope":"phrase","accepted":["wir sind"],"caseSensitive":false,"punctuationSensitive":false}},
  "sein-learn:ihr-seid:1k0piby:recall:809a0z": {"word":"ihr seid","translation":"ви є / ви знаходитеся","category":"VERB SEIN","example":"Ihr seid heute spät.","exampleTranslation":"Ви сьогодні запізнилися.","answerParts":{"stem":"seid","ending":""},"paradigm":shared_8,"id":"sein-learn:ihr-seid:1k0piby:recall:809a0z","targetId":"sein-learn:ihr-seid:1k0piby","type":"recall","promptText":"ви є / ви знаходитеся","response":{"mode":"text","scope":"phrase","accepted":["ihr seid"],"caseSensitive":false,"punctuationSensitive":false}},
  "sein-learn:sie-sie-sind:1lkuytj:recall:17h6yln": {"word":"sie / Sie sind","translation":"вони є / Ви є","category":"VERB SEIN","example":"Sie sind aus Deutschland.","exampleTranslation":"Вони з Німеччини.","answerParts":{"stem":"sind","ending":""},"paradigm":shared_9,"id":"sein-learn:sie-sie-sind:1lkuytj:recall:17h6yln","targetId":"sein-learn:sie-sie-sind:1lkuytj","type":"recall","promptText":"вони є / Ви є","response":{"mode":"text","scope":"phrase","accepted":["sie / Sie sind"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"ich bin","translation":"я є / я знаходжусь","category":"VERB SEIN","example":"Ich bin müde.","exampleTranslation":"Я втомлений.","answerParts":{"stem":"bin","ending":""},"paradigm":shared_4},
  {"word":"du bist","translation":"ти є / ти знаходишся","category":"VERB SEIN","example":"Du bist sehr nett.","exampleTranslation":"Ти дуже милий.","answerParts":{"stem":"bist","ending":""},"paradigm":shared_5},
  {"word":"er / sie / es ist","translation":"він / вона / воно є","category":"VERB SEIN","example":"Sie ist meine Schwester.","exampleTranslation":"Вона моя сестра.","answerParts":{"stem":"ist","ending":""},"paradigm":shared_6},
  {"word":"wir sind","translation":"ми є / ми знаходимося","category":"VERB SEIN","example":"Wir sind zu Hause.","exampleTranslation":"Ми вдома.","answerParts":{"stem":"sind","ending":""},"paradigm":shared_7},
  {"word":"ihr seid","translation":"ви є / ви знаходитеся","category":"VERB SEIN","example":"Ihr seid heute spät.","exampleTranslation":"Ви сьогодні запізнилися.","answerParts":{"stem":"seid","ending":""},"paradigm":shared_8},
  {"word":"sie / Sie sind","translation":"вони є / Ви є","category":"VERB SEIN","example":"Sie sind aus Deutschland.","exampleTranslation":"Вони з Німеччини.","answerParts":{"stem":"sind","ending":""},"paradigm":shared_9}
];

export default {
  "title": "Дієслово sein — бути",
  "label": "Дієслово sein — бути",
  "badge": "sein",
  "tip": "The verb sein is irregular, so learn each form as a complete pair with its pronoun.",
  "guide": {
    "title": "Sein у теперішньому часі",
    "intro": "Sein означає «бути» й відмінюється неправильно, тому його форми потрібно вивчати окремо.",
    "rules": [
      {
        "title": "Шість форм sein",
        "detail": "Жодна форма не повторює основу sein, тому вчіть кожну разом із займенником.",
        "table": {
          "columns": [
            {
              "label": "Однина"
            },
            {
              "label": "Множина"
            }
          ],
          "rows": [
            {
              "label": "1-ша особа",
              "cells": [
                "ich bin",
                "wir sind"
              ]
            },
            {
              "label": "2-га особа",
              "cells": [
                "du bist",
                "ihr seid"
              ]
            },
            {
              "label": "3-тя особа",
              "cells": [
                "er/sie/es ist",
                "sie/Sie sind"
              ]
            }
          ],
          "highlights": [
            {
              "row": 0,
              "column": 1
            },
            {
              "row": 2,
              "column": 1
            }
          ],
          "note": "Виділено однакову форму: у 1-й і 3-й особі множини — sind."
        }
      },
      "Уживайте sein для ідентифікації, опису, місцеперебування та багатьох простих представлень: Ich bin müde.",
      "Форма має відповідати підмету: Anna ist hier, але Anna und Paul sind hier.",
      "Пам’ятайте про велику літеру S у Sie sind під час ввічливого звертання."
    ]
  },
  "id": "sein",
  "catalog": {"title":"Дієслово sein — бути","germanTitle":"Das Verb sein","outcome":"Пригадувати всі форми sein у теперішньому часі.","className":"Морфологія"},
  cards,
  stages: [
    {
      "id": "sein-learn",
      "title": "Вивчення дієслова sein",
      "objective": "Прочитайте всі шість форм теперішнього часу разом із займенниками, перш ніж перевіряти себе.",
      "mode": "learn",
      "chapter": "Дієслово sein",
      "phase": "Вивчення",
      "progressId": "sein:learn",
      cards: selectCards(cardsByKey, [
        "sein-learn:ich-bin:1nn9vxn:recall:pvybd5",
        "sein-learn:du-bist:1yrpe5e:recall:bghivs",
        "sein-learn:er-sie-es-ist:11vpg9r:recall:7jb9i",
        "sein-learn:wir-sind:1ndejqm:recall:1hjt4qu",
        "sein-learn:ihr-seid:1k0piby:recall:809a0z",
        "sein-learn:sie-sie-sind:1lkuytj:recall:17h6yln"
      ]),
    },
    {
      "id": "sein-practice",
      "title": "Практика дієслова sein",
      "objective": "Пригадайте всі шість форм теперішнього часу в змішаному підході. Повторюйте набір для кращого запам’ятовування.",
      "mode": "input",
      "chapter": "Дієслово sein",
      "phase": "Практика",
      "progressId": "sein:practice",
      cards: selectCards(cardsByKey, [
        ["sein-learn:ich-bin:1nn9vxn:recall:pvybd5",{"id":"sein-practice:ich-bin:1nn9vxn:recall:pvybd5","targetId":"sein-practice:ich-bin:1nn9vxn","explanation":"Sein — неправильне дієслово, форми треба запам’ятати. Для ich: ich bin, а не ich ist."}],
        ["sein-learn:du-bist:1yrpe5e:recall:bghivs",{"id":"sein-practice:du-bist:1yrpe5e:recall:bghivs","targetId":"sein-practice:du-bist:1yrpe5e","explanation":"Для du дієслово sein має особливу форму bist: du bist, а не du ist."}],
        ["sein-learn:er-sie-es-ist:11vpg9r:recall:7jb9i",{"id":"sein-practice:er-sie-es-ist:11vpg9r:recall:7jb9i","targetId":"sein-practice:er-sie-es-ist:11vpg9r","explanation":"У 3-й особі однини sein має одну форму ist для er, sie і es: er ist, sie ist, es ist."}],
        ["sein-learn:wir-sind:1ndejqm:recall:1hjt4qu",{"id":"sein-practice:wir-sind:1ndejqm:recall:1hjt4qu","targetId":"sein-practice:wir-sind:1ndejqm","explanation":"Для wir дієслово sein має форму sind: wir sind, а не wir sein. Така сама форма для sie та Sie."}],
        ["sein-learn:ihr-seid:1k0piby:recall:809a0z",{"id":"sein-practice:ihr-seid:1k0piby:recall:809a0z","targetId":"sein-practice:ihr-seid:1k0piby","explanation":"Для ihr дієслово sein має форму seid із -d у кінці: ihr seid. Не плутати з seit (від, з — про час)."}],
        ["sein-learn:sie-sie-sind:1lkuytj:recall:17h6yln",{"id":"sein-practice:sie-sie-sind:1lkuytj:recall:17h6yln","targetId":"sein-practice:sie-sie-sind:1lkuytj","explanation":"Для sie («вони») і ввічливого Sie дієслово sein має однакову форму sind: sie sind, Sie sind."}]
      ]),
    },
  ],
};
