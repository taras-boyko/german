import { selectCards } from "../shared.js";

const cardsByKey = {
  "pronouns-learn:ich:n5xkpm:recall:1awgsvf": {"word":"ich","translation":"я","category":"PERSONAL PRONOUN","example":"Ich lerne Deutsch.","exampleTranslation":"Я вивчаю німецьку.","id":"pronouns-learn:ich:n5xkpm:recall:1awgsvf","targetId":"pronouns-learn:ich:n5xkpm","type":"recall","promptText":"я","response":{"mode":"text","scope":"word","accepted":["ich"],"caseSensitive":false,"punctuationSensitive":false}},
  "pronouns-learn:du:hfli1i:recall:qea0me": {"word":"du","translation":"ти","category":"PERSONAL PRONOUN","example":"Du bist mein Freund.","exampleTranslation":"Ти мій друг.","id":"pronouns-learn:du:hfli1i:recall:qea0me","targetId":"pronouns-learn:du:hfli1i","type":"recall","promptText":"ти","response":{"mode":"text","scope":"word","accepted":["du"],"caseSensitive":false,"punctuationSensitive":false}},
  "pronouns-learn:er:tvqxc9:recall:9s2vcy": {"word":"er","translation":"він","category":"PERSONAL PRONOUN","example":"Er kommt aus Berlin.","exampleTranslation":"Він з Берліна.","id":"pronouns-learn:er:tvqxc9:recall:9s2vcy","targetId":"pronouns-learn:er:tvqxc9","type":"recall","promptText":"він","response":{"mode":"text","scope":"word","accepted":["er"],"caseSensitive":false,"punctuationSensitive":false}},
  "pronoun-feminine-sie:recall:yqtfbo": {"word":"sie","translation":"вона","category":"PERSONAL PRONOUN","targetId":"pronoun-feminine-sie","example":"Sie heißt Anna.","exampleTranslation":"Її звати Анна.","id":"pronoun-feminine-sie:recall:yqtfbo","type":"recall","explanation":"Займенник «вона» — sie, дієслово в 3-й особі однини: sie heißt. Ввічливе Sie має форму на -en: Sie heißen.","promptText":"вона","response":{"mode":"text","scope":"word","accepted":["sie"],"caseSensitive":false,"punctuationSensitive":false}},
  "pronouns-learn:es:8jxwk2:recall:dfg3iv": {"word":"es","translation":"воно","category":"PERSONAL PRONOUN","example":"Es ist kalt.","exampleTranslation":"Холодно.","id":"pronouns-learn:es:8jxwk2:recall:dfg3iv","targetId":"pronouns-learn:es:8jxwk2","type":"recall","promptText":"воно","response":{"mode":"text","scope":"word","accepted":["es"],"caseSensitive":false,"punctuationSensitive":false}},
  "pronouns-learn:wir:1xlzjah:recall:15f135d": {"word":"wir","translation":"ми","category":"PERSONAL PRONOUN","example":"Wir wohnen in Kyjiw.","exampleTranslation":"Ми живемо в Києві.","id":"pronouns-learn:wir:1xlzjah:recall:15f135d","targetId":"pronouns-learn:wir:1xlzjah","type":"recall","promptText":"ми","response":{"mode":"text","scope":"word","accepted":["wir"],"caseSensitive":false,"punctuationSensitive":false}},
  "pronouns-learn:ihr:16nf779:recall:17gap9p": {"word":"ihr","translation":"ви","category":"PERSONAL PRONOUN","example":"Ihr seid sehr nett.","exampleTranslation":"Ви дуже милі.","id":"pronouns-learn:ihr:16nf779:recall:17gap9p","targetId":"pronouns-learn:ihr:16nf779","type":"recall","promptText":"ви","response":{"mode":"text","scope":"word","accepted":["ihr"],"caseSensitive":false,"punctuationSensitive":false}},
  "pronoun-formal-sie:recall:1mqcg0h": {"word":"Sie","translation":"Ви (ввічливо)","category":"PERSONAL PRONOUN","targetId":"pronoun-formal-sie","example":"Wie heißen Sie?","exampleTranslation":"Як Вас звати?","caseSensitive":true,"id":"pronoun-formal-sie:recall:1mqcg0h","type":"recall","explanation":"Ввічливе «Ви» — Sie з великої літери навіть усередині речення. Дієслово має форму як у множині: heißen Sie.","promptText":"Ви (ввічливо)","response":{"mode":"text","scope":"word","accepted":["Sie"],"caseSensitive":true,"punctuationSensitive":false}},
};

const cards = [
  {"word":"ich","translation":"я","category":"PERSONAL PRONOUN","example":"Ich lerne Deutsch.","exampleTranslation":"Я вивчаю німецьку."},
  {"word":"du","translation":"ти","category":"PERSONAL PRONOUN","example":"Du bist mein Freund.","exampleTranslation":"Ти мій друг."},
  {"word":"er","translation":"він","category":"PERSONAL PRONOUN","example":"Er kommt aus Berlin.","exampleTranslation":"Він з Берліна."},
  {"word":"sie","translation":"вона","category":"PERSONAL PRONOUN","targetId":"pronoun-feminine-sie","example":"Sie heißt Anna.","exampleTranslation":"Її звати Анна."},
  {"word":"es","translation":"воно","category":"PERSONAL PRONOUN","example":"Es ist kalt.","exampleTranslation":"Холодно."},
  {"word":"wir","translation":"ми","category":"PERSONAL PRONOUN","example":"Wir wohnen in Kyjiw.","exampleTranslation":"Ми живемо в Києві."},
  {"word":"ihr","translation":"ви","category":"PERSONAL PRONOUN","example":"Ihr seid sehr nett.","exampleTranslation":"Ви дуже милі."},
  {"word":"Sie","translation":"Ви (ввічливо)","category":"PERSONAL PRONOUN","targetId":"pronoun-formal-sie","example":"Wie heißen Sie?","exampleTranslation":"Як Вас звати?","caseSensitive":true}
];

export default {
  "title": "Особові займенники",
  "label": "Особові займенники",
  "badge": "ich",
  "tip": "Use the pronoun that matches the person or people you are talking about.",
  "guide": {
    "title": "Особові займенники",
    "intro": "Німецькі особові займенники показують, хто говорить, до кого звертаються або про кого йдеться.",
    "rules": [
      "ich, du, er/sie/es, wir, ihr, sie відповідають особі або групі в реченні.",
      "Пишіть Sie з великої літери для ввічливого «Ви» в однині або множині; sie означає «вона» або «вони».",
      "Займенник визначає форму дієслова: ich bin, du bist, wir sind.",
      "Оберіть ihr для неформального звертання до кількох людей."
    ]
  },
  "id": "pronouns",
  "catalog": {"title":"Особові займенники","germanTitle":"Personalpronomen","outcome":"Добирати особові займенники за особою, числом і формою звертання.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "pronouns-learn",
      "title": "Вивчення особових займенників",
      "objective": "Прочитайте всі займенники однини, множини й ввічливого звертання, перш ніж перевіряти себе.",
      "mode": "learn",
      "chapter": "Особові займенники",
      "phase": "Вивчення",
      "progressId": "pronouns:learn",
      cards: selectCards(cardsByKey, [
        "pronouns-learn:ich:n5xkpm:recall:1awgsvf",
        "pronouns-learn:du:hfli1i:recall:qea0me",
        "pronouns-learn:er:tvqxc9:recall:9s2vcy",
        "pronoun-feminine-sie:recall:yqtfbo",
        "pronouns-learn:es:8jxwk2:recall:dfg3iv",
        "pronouns-learn:wir:1xlzjah:recall:15f135d",
        "pronouns-learn:ihr:16nf779:recall:17gap9p",
        "pronoun-formal-sie:recall:1mqcg0h"
      ]),
    },
    {
      "id": "pronouns-practice",
      "title": "Практика особових займенників",
      "objective": "Пригадайте займенники однини, множини й ввічливого звертання в одному змішаному етапі.",
      "mode": "input",
      "chapter": "Особові займенники",
      "phase": "Практика",
      "progressId": "pronouns:practice",
      cards: selectCards(cardsByKey, [
        ["pronouns-learn:ich:n5xkpm:recall:1awgsvf",{"id":"pronouns-practice:ich:n5xkpm:recall:1awgsvf","targetId":"pronouns-practice:ich:n5xkpm","explanation":"Займенник «я» — ich. Його видно й з дієслова: закінчення -e (ich lerne) вживається лише з ich."}],
        ["pronouns-learn:du:hfli1i:recall:qea0me",{"id":"pronouns-practice:du:hfli1i:recall:qea0me","targetId":"pronouns-practice:du:hfli1i","explanation":"Неофіційне «ти» — du. Форма bist від sein вживається лише з du: du bist."}],
        ["pronouns-learn:er:tvqxc9:recall:9s2vcy",{"id":"pronouns-practice:er:tvqxc9:recall:9s2vcy","targetId":"pronouns-practice:er:tvqxc9","explanation":"Займенник «він» — er. Закінчення -t (er kommt) вказує на 3-тю особу однини: er, sie, es."}],
        "pronoun-feminine-sie:recall:yqtfbo",
        ["pronouns-learn:es:8jxwk2:recall:dfg3iv",{"id":"pronouns-practice:es:8jxwk2:recall:dfg3iv","targetId":"pronouns-practice:es:8jxwk2","explanation":"Займенник «воно» — es. У безособових реченнях про погоду й стан (Es ist kalt) es обов’язкове, хоча в українській підмета немає."}],
        ["pronouns-learn:wir:1xlzjah:recall:15f135d",{"id":"pronouns-practice:wir:1xlzjah:recall:15f135d","targetId":"pronouns-practice:wir:1xlzjah","explanation":"Займенник «ми» — wir, дієслово із закінченням -en: wir wohnen. Не плутати з ihr — це «ви»."}],
        ["pronouns-learn:ihr:16nf779:recall:17gap9p",{"id":"pronouns-practice:ihr:16nf779:recall:17gap9p","targetId":"pronouns-practice:ihr:16nf779","explanation":"Неофіційне «ви» до кількох людей — ihr, від sein форма seid: ihr seid. Ввічливе «Ви» — Sie."}],
        "pronoun-formal-sie:recall:1mqcg0h"
      ]),
    },
  ],
};
