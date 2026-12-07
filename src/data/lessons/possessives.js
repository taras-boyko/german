import { selectCards } from "../shared.js";

const shared_0 = [{"label":"der","gender":"masculine"},{"label":"das","gender":"neuter"},{"label":"die","gender":"feminine"},{"label":"Plural","gender":"plural"}];
const shared_1 = [{"stem":"mein","ending":""},{"stem":"mein","ending":""},{"stem":"mein","ending":"e"},{"stem":"mein","ending":"e"}];
const shared_2 = {"label":"Nom.","title":"Nominativ","cells":shared_1};
const shared_3 = [{"stem":"mein","ending":"en"},{"stem":"mein","ending":""},{"stem":"mein","ending":"e"},{"stem":"mein","ending":"e"}];
const shared_4 = {"label":"Akk.","title":"Akkusativ","cells":shared_3};
const shared_5 = [{"stem":"mein","ending":"em"},{"stem":"mein","ending":"em"},{"stem":"mein","ending":"er"},{"stem":"mein","ending":"en"}];
const shared_6 = {"label":"Dat.","title":"Dativ","cells":shared_5};
const shared_7 = [shared_2,shared_4,shared_6];
const shared_8 = {"title":"mein + закінчення","columns":shared_0,"rows":shared_7,"active":{"row":0,"column":0}};
const shared_9 = [{"stem":"dein","ending":""},{"stem":"dein","ending":""},{"stem":"dein","ending":"e"},{"stem":"dein","ending":"e"}];
const shared_10 = {"label":"Nom.","title":"Nominativ","cells":shared_9};
const shared_11 = [{"stem":"dein","ending":"en"},{"stem":"dein","ending":""},{"stem":"dein","ending":"e"},{"stem":"dein","ending":"e"}];
const shared_12 = {"label":"Akk.","title":"Akkusativ","cells":shared_11};
const shared_13 = [{"stem":"dein","ending":"em"},{"stem":"dein","ending":"em"},{"stem":"dein","ending":"er"},{"stem":"dein","ending":"en"}];
const shared_14 = {"label":"Dat.","title":"Dativ","cells":shared_13};
const shared_15 = [shared_10,shared_12,shared_14];
const shared_16 = {"title":"dein + закінчення","columns":shared_0,"rows":shared_15,"active":{"row":0,"column":1}};
const shared_17 = [{"stem":"sein","ending":""},{"stem":"sein","ending":""},{"stem":"sein","ending":"e"},{"stem":"sein","ending":"e"}];
const shared_18 = {"label":"Nom.","title":"Nominativ","cells":shared_17};
const shared_19 = [{"stem":"sein","ending":"en"},{"stem":"sein","ending":""},{"stem":"sein","ending":"e"},{"stem":"sein","ending":"e"}];
const shared_20 = {"label":"Akk.","title":"Akkusativ","cells":shared_19};
const shared_21 = [{"stem":"sein","ending":"em"},{"stem":"sein","ending":"em"},{"stem":"sein","ending":"er"},{"stem":"sein","ending":"en"}];
const shared_22 = {"label":"Dat.","title":"Dativ","cells":shared_21};
const shared_23 = [shared_18,shared_20,shared_22];
const shared_24 = {"title":"sein + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":0,"column":1}};
const shared_25 = {"mode":"text","scope":"phrase","accepted":["ihr","ihre"],"caseSensitive":false,"punctuationSensitive":false};
const shared_26 = [{"stem":"unser","ending":""},{"stem":"unser","ending":""},{"stem":"unser","ending":"e"},{"stem":"unser","ending":"e"}];
const shared_27 = {"label":"Nom.","title":"Nominativ","cells":shared_26};
const shared_28 = [{"stem":"unser","ending":"en"},{"stem":"unser","ending":""},{"stem":"unser","ending":"e"},{"stem":"unser","ending":"e"}];
const shared_29 = {"label":"Akk.","title":"Akkusativ","cells":shared_28};
const shared_30 = [{"stem":"unser","ending":"em"},{"stem":"unser","ending":"em"},{"stem":"unser","ending":"er"},{"stem":"unser","ending":"en"}];
const shared_31 = {"label":"Dat.","title":"Dativ","cells":shared_30};
const shared_32 = [shared_27,shared_29,shared_31];
const shared_33 = {"title":"unser + закінчення","columns":shared_0,"rows":shared_32,"active":{"row":0,"column":0}};
const shared_34 = [{"stem":"euer","ending":""},{"stem":"euer","ending":""},{"stem":"eur","ending":"e"},{"stem":"eur","ending":"e"}];
const shared_35 = {"label":"Nom.","title":"Nominativ","cells":shared_34};
const shared_36 = [{"stem":"eur","ending":"en"},{"stem":"euer","ending":""},{"stem":"eur","ending":"e"},{"stem":"eur","ending":"e"}];
const shared_37 = {"label":"Akk.","title":"Akkusativ","cells":shared_36};
const shared_38 = [{"stem":"eur","ending":"em"},{"stem":"eur","ending":"em"},{"stem":"eur","ending":"er"},{"stem":"eur","ending":"en"}];
const shared_39 = {"label":"Dat.","title":"Dativ","cells":shared_38};
const shared_40 = [shared_35,shared_37,shared_39];
const shared_41 = {"title":"euer + закінчення","columns":shared_0,"rows":shared_40,"active":{"row":0,"column":1}};
const shared_42 = [{"stem":"Ihr","ending":""},{"stem":"Ihr","ending":""},{"stem":"Ihr","ending":"e"},{"stem":"Ihr","ending":"e"}];
const shared_43 = {"label":"Nom.","title":"Nominativ","cells":shared_42};
const shared_44 = [{"stem":"Ihr","ending":"en"},{"stem":"Ihr","ending":""},{"stem":"Ihr","ending":"e"},{"stem":"Ihr","ending":"e"}];
const shared_45 = {"label":"Akk.","title":"Akkusativ","cells":shared_44};
const shared_46 = [{"stem":"Ihr","ending":"em"},{"stem":"Ihr","ending":"em"},{"stem":"Ihr","ending":"er"},{"stem":"Ihr","ending":"en"}];
const shared_47 = {"label":"Dat.","title":"Dativ","cells":shared_46};
const shared_48 = [shared_43,shared_45,shared_47];
const shared_49 = {"title":"Ihr + закінчення","columns":shared_0,"rows":shared_48,"active":{"row":0,"column":0}};
const shared_50 = {"title":"mein + закінчення","columns":shared_0,"rows":shared_7,"active":{"row":0,"column":2}};
const shared_51 = {"title":"dein + закінчення","columns":shared_0,"rows":shared_15,"active":{"row":0,"column":3}};
const shared_52 = {"title":"unser + закінчення","columns":shared_0,"rows":shared_32,"active":{"row":0,"column":2}};
const shared_53 = {"title":"Ihr + закінчення","columns":shared_0,"rows":shared_48,"active":{"row":0,"column":3}};

const cardsByKey = {
  "possessives-stems-learn:mein:tdavqc:recall:1udjl4s": {"word":"mein","translation":"мій / моє","category":"POSSESSIVE PRONOUN","example":"Mein Bruder lernt Deutsch.","exampleTranslation":"Мій брат вивчає німецьку.","noun":{"article":"der","word":"Bruder","gender":"masculine","exampleWord":"Bruder"},"answerParts":{"stem":"mein","ending":""},"paradigm":shared_8,"id":"possessives-stems-learn:mein:tdavqc:recall:1udjl4s","targetId":"possessives-stems-learn:mein:tdavqc","type":"recall","promptText":"мій / моє","response":{"mode":"text","scope":"word","accepted":["mein"],"caseSensitive":false,"punctuationSensitive":false}},
  "possessives-stems-learn:dein:1m6lwmq:recall:1gzspvy": {"word":"dein","translation":"твій / твоє","category":"POSSESSIVE PRONOUN","example":"Ist das dein Buch?","exampleTranslation":"Це твоя книга?","noun":{"article":"das","word":"Buch","gender":"neuter","exampleWord":"Buch"},"answerParts":{"stem":"dein","ending":""},"paradigm":shared_16,"id":"possessives-stems-learn:dein:1m6lwmq:recall:1gzspvy","targetId":"possessives-stems-learn:dein:1m6lwmq","type":"recall","promptText":"твій / твоє","response":{"mode":"text","scope":"word","accepted":["dein"],"caseSensitive":false,"punctuationSensitive":false}},
  "possessives-stems-learn:sein:1r0qus:recall:q77v94": {"word":"sein","translation":"його","category":"POSSESSIVE PRONOUN","example":"Sein Auto ist neu.","exampleTranslation":"Його автомобіль новий.","noun":{"article":"das","word":"Auto","gender":"neuter","exampleWord":"Auto"},"answerParts":{"stem":"sein","ending":""},"paradigm":shared_24,"id":"possessives-stems-learn:sein:1r0qus:recall:q77v94","targetId":"possessives-stems-learn:sein:1r0qus","type":"recall","promptText":"його","response":{"mode":"text","scope":"word","accepted":["sein"],"caseSensitive":false,"punctuationSensitive":false}},
  "possessive-her:recall:1pkxggn": {"word":"ihr / ihre","translation":"її","category":"POSSESSIVE PRONOUN","targetId":"possessive-her","acceptedAnswers":["ihr","ihre"],"example":"Ihre Tasche ist hier.","exampleTranslation":"Її сумка тут.","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"id":"possessive-her:recall:1pkxggn","type":"recall","explanation":"«Її» — ihr з малої літери. Tasche жіночого роду (die Tasche), тому додаємо -e: ihre Tasche. Ввічливе Ihr пишеться з великої.","promptText":"її","response":shared_25},
  "possessives-stems-learn:unser:35ilr6:recall:1mhbfoo": {"word":"unser","translation":"наш / наше","category":"POSSESSIVE PRONOUN","example":"Unser Kurs beginnt heute.","exampleTranslation":"Наш курс починається сьогодні.","noun":{"article":"der","word":"Kurs","gender":"masculine","exampleWord":"Kurs"},"answerParts":{"stem":"unser","ending":""},"paradigm":shared_33,"id":"possessives-stems-learn:unser:35ilr6:recall:1mhbfoo","targetId":"possessives-stems-learn:unser:35ilr6","type":"recall","promptText":"наш / наше","response":{"mode":"text","scope":"word","accepted":["unser"],"caseSensitive":false,"punctuationSensitive":false}},
  "possessives-stems-learn:euer:1mathrq:recall:1x1878x": {"word":"euer","translation":"ваш / ваше (неофіційно, множина)","category":"POSSESSIVE PRONOUN","example":"Euer Haus ist groß.","exampleTranslation":"Ваш будинок великий.","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"answerParts":{"stem":"euer","ending":""},"paradigm":shared_41,"id":"possessives-stems-learn:euer:1mathrq:recall:1x1878x","targetId":"possessives-stems-learn:euer:1mathrq","type":"recall","promptText":"ваш / ваше (неофіційно, множина)","response":{"mode":"text","scope":"word","accepted":["euer"],"caseSensitive":false,"punctuationSensitive":false}},
  "possessives-stems-learn:ihr:1qswyd7:recall:1g12ny2": {"word":"Ihr","translation":"Ваш / Ваше (ввічливо)","category":"POSSESSIVE PRONOUN","example":"Wie ist Ihr Name?","exampleTranslation":"Як Ваше ім'я?","caseSensitive":true,"noun":{"article":"der","word":"Name","gender":"masculine","exampleWord":"Name"},"answerParts":{"stem":"Ihr","ending":""},"paradigm":shared_49,"id":"possessives-stems-learn:ihr:1qswyd7:recall:1g12ny2","targetId":"possessives-stems-learn:ihr:1qswyd7","type":"recall","promptText":"Ваш / Ваше (ввічливо)","response":{"mode":"text","scope":"word","accepted":["Ihr"],"caseSensitive":true,"punctuationSensitive":false}},
  "possessive-their:recall:4cza4q": {"word":"ihr / ihre","translation":"їхній / їхня","category":"POSSESSIVE PRONOUN","targetId":"possessive-their","acceptedAnswers":["ihr","ihre"],"example":"Ihre Kinder spielen draußen.","exampleTranslation":"Їхні діти граються надворі.","noun":{"article":"die","word":"Kinder","gender":"plural","exampleWord":"Kinder"},"id":"possessive-their:recall:4cza4q","type":"recall","explanation":"«Їхній» — ihr з малої літери, як і «її». Kinder — множина, тому додаємо -e: ihre Kinder. Ввічливе Ihre пишеться з великої.","promptText":"їхній / їхня","response":shared_25},
  "possessives-endings-learn:meine:wayv0n:recall:dsb6cr": {"word":"meine","translation":"моя / моє / мої","category":"POSSESSIVE ENDING","promptText":"Присвійний займенник: Моя мама працює в офісі.","example":"Meine Mutter arbeitet im Büro.","exampleTranslation":"Моя мама працює в офісі.","noun":{"article":"die","word":"Mutter","gender":"feminine","exampleWord":"Mutter"},"answerParts":{"stem":"mein","ending":"e"},"paradigm":shared_50,"id":"possessives-endings-learn:meine:wayv0n:recall:dsb6cr","targetId":"possessives-endings-learn:meine:wayv0n","type":"recall","response":{"mode":"text","scope":"word","accepted":["meine"],"caseSensitive":false,"punctuationSensitive":false}},
  "possessives-endings-learn:deine:1dis4nn:recall:11v2q91": {"word":"deine","translation":"твоя / твоє / твої","category":"POSSESSIVE ENDING","promptText":"Присвійний займенник: Твої друзі чекають надворі.","example":"Deine Freunde warten draußen.","exampleTranslation":"Твої друзі чекають надворі.","noun":{"article":"die","word":"Freunde","gender":"plural","exampleWord":"Freunde"},"answerParts":{"stem":"dein","ending":"e"},"paradigm":shared_51,"id":"possessives-endings-learn:deine:1dis4nn:recall:11v2q91","targetId":"possessives-endings-learn:deine:1dis4nn","type":"recall","response":{"mode":"text","scope":"word","accepted":["deine"],"caseSensitive":false,"punctuationSensitive":false}},
  "possessives-endings-learn:unsere:1gcwhhg:recall:13pszt2": {"word":"unsere","translation":"наша / наше / наші","category":"POSSESSIVE ENDING","promptText":"Присвійний займенник: Наша квартира світла.","example":"Unsere Wohnung ist hell.","exampleTranslation":"Наша квартира світла.","noun":{"article":"die","word":"Wohnung","gender":"feminine","exampleWord":"Wohnung"},"answerParts":{"stem":"unser","ending":"e"},"paradigm":shared_52,"id":"possessives-endings-learn:unsere:1gcwhhg:recall:13pszt2","targetId":"possessives-endings-learn:unsere:1gcwhhg","type":"recall","response":{"mode":"text","scope":"word","accepted":["unsere"],"caseSensitive":false,"punctuationSensitive":false}},
  "possessives-endings-learn:ihre:1l3xyqi:recall:1nm5bfa": {"word":"Ihre","translation":"Ваша / Ваше / Ваші (ввічливо)","category":"POSSESSIVE ENDING","promptText":"Присвійний займенник: Ваші діти вдома?","example":"Sind Ihre Kinder zu Hause?","exampleTranslation":"Ваші діти вдома?","caseSensitive":true,"noun":{"article":"die","word":"Kinder","gender":"plural","exampleWord":"Kinder"},"answerParts":{"stem":"Ihr","ending":"e"},"paradigm":shared_53,"id":"possessives-endings-learn:ihre:1l3xyqi:recall:1nm5bfa","targetId":"possessives-endings-learn:ihre:1l3xyqi","type":"recall","response":{"mode":"text","scope":"word","accepted":["Ihre"],"caseSensitive":true,"punctuationSensitive":false}},
};

const cards = [
  {"word":"mein","translation":"мій / моє","category":"POSSESSIVE PRONOUN","example":"Mein Bruder lernt Deutsch.","exampleTranslation":"Мій брат вивчає німецьку.","noun":{"article":"der","word":"Bruder","gender":"masculine","exampleWord":"Bruder"},"answerParts":{"stem":"mein","ending":""},"paradigm":shared_8},
  {"word":"dein","translation":"твій / твоє","category":"POSSESSIVE PRONOUN","example":"Ist das dein Buch?","exampleTranslation":"Це твоя книга?","noun":{"article":"das","word":"Buch","gender":"neuter","exampleWord":"Buch"},"answerParts":{"stem":"dein","ending":""},"paradigm":shared_16},
  {"word":"sein","translation":"його","category":"POSSESSIVE PRONOUN","example":"Sein Auto ist neu.","exampleTranslation":"Його автомобіль новий.","noun":{"article":"das","word":"Auto","gender":"neuter","exampleWord":"Auto"},"answerParts":{"stem":"sein","ending":""},"paradigm":shared_24},
  {"word":"ihr / ihre","translation":"її","category":"POSSESSIVE PRONOUN","targetId":"possessive-her","acceptedAnswers":["ihr","ihre"],"example":"Ihre Tasche ist hier.","exampleTranslation":"Її сумка тут.","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"}},
  {"word":"unser","translation":"наш / наше","category":"POSSESSIVE PRONOUN","example":"Unser Kurs beginnt heute.","exampleTranslation":"Наш курс починається сьогодні.","noun":{"article":"der","word":"Kurs","gender":"masculine","exampleWord":"Kurs"},"answerParts":{"stem":"unser","ending":""},"paradigm":shared_33},
  {"word":"euer","translation":"ваш / ваше (неофіційно, множина)","category":"POSSESSIVE PRONOUN","example":"Euer Haus ist groß.","exampleTranslation":"Ваш будинок великий.","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"answerParts":{"stem":"euer","ending":""},"paradigm":shared_41},
  {"word":"Ihr","translation":"Ваш / Ваше (ввічливо)","category":"POSSESSIVE PRONOUN","example":"Wie ist Ihr Name?","exampleTranslation":"Як Ваше ім'я?","caseSensitive":true,"noun":{"article":"der","word":"Name","gender":"masculine","exampleWord":"Name"},"answerParts":{"stem":"Ihr","ending":""},"paradigm":shared_49},
  {"word":"ihr / ihre","translation":"їхній / їхня","category":"POSSESSIVE PRONOUN","targetId":"possessive-their","acceptedAnswers":["ihr","ihre"],"example":"Ihre Kinder spielen draußen.","exampleTranslation":"Їхні діти граються надворі.","noun":{"article":"die","word":"Kinder","gender":"plural","exampleWord":"Kinder"}},
  {"word":"meine","translation":"моя / моє / мої","category":"POSSESSIVE ENDING","promptText":"Присвійний займенник: Моя мама працює в офісі.","example":"Meine Mutter arbeitet im Büro.","exampleTranslation":"Моя мама працює в офісі.","noun":{"article":"die","word":"Mutter","gender":"feminine","exampleWord":"Mutter"},"answerParts":{"stem":"mein","ending":"e"},"paradigm":shared_50},
  {"word":"deine","translation":"твоя / твоє / твої","category":"POSSESSIVE ENDING","promptText":"Присвійний займенник: Твої друзі чекають надворі.","example":"Deine Freunde warten draußen.","exampleTranslation":"Твої друзі чекають надворі.","noun":{"article":"die","word":"Freunde","gender":"plural","exampleWord":"Freunde"},"answerParts":{"stem":"dein","ending":"e"},"paradigm":shared_51},
  {"word":"unsere","translation":"наша / наше / наші","category":"POSSESSIVE ENDING","promptText":"Присвійний займенник: Наша квартира світла.","example":"Unsere Wohnung ist hell.","exampleTranslation":"Наша квартира світла.","noun":{"article":"die","word":"Wohnung","gender":"feminine","exampleWord":"Wohnung"},"answerParts":{"stem":"unser","ending":"e"},"paradigm":shared_52},
  {"word":"Ihre","translation":"Ваша / Ваше / Ваші (ввічливо)","category":"POSSESSIVE ENDING","promptText":"Присвійний займенник: Ваші діти вдома?","example":"Sind Ihre Kinder zu Hause?","exampleTranslation":"Ваші діти вдома?","caseSensitive":true,"noun":{"article":"die","word":"Kinder","gender":"plural","exampleWord":"Kinder"},"answerParts":{"stem":"Ihr","ending":"e"},"paradigm":shared_53}
];

export default {
  "title": "Присвійні займенники",
  "label": "Присвійні займенники",
  "badge": "mein",
  "tip": "Possessive pronouns show who something belongs to. Their ending follows the noun.",
  "guide": {
    "title": "Присвійні займенники",
    "intro": "Уживайте присвійний займенник перед іменником, щоб показати належність: mein означає «мій», dein — «твій» тощо.",
    "rules": [
      "Особа-власник визначає основу: mein, dein, sein, ihr, unser, euer, Ihr, ihr.",
      {
        "title": "Закінчення змінюється відповідно до іменника",
        "detail": "mein Bruder, meine Mutter, mein Kind, meine Freunde.",
        "table": {
          "columns": shared_0,
          "rows": [
            {
              "label": "Nom.",
              "title": "Nominativ",
              "cells": [
                "—",
                "—",
                "-e",
                "-e"
              ]
            }
          ],
          "highlights": [
            {
              "row": 0,
              "column": 2
            },
            {
              "row": 0,
              "column": 3
            }
          ],
          "note": "Чоловічий і середній рід лишаються без закінчення; жіночий рід і множина додають -e до основи."
        }
      },
      "Пишіть Ihr з великої літери для ввічливого «Ваш»; ihr залежно від контексту означає «її» або «їхній».",
      "Присвійний займенник стоїть перед іменником і зазвичай має ті самі закінчення, що й ein: ein Buch, mein Buch; eine Tasche, meine Tasche."
    ]
  },
  "id": "possessives",
  "catalog": {"title":"Присвійні займенники","germanTitle":"Possessivartikel","outcome":"Добирати основу за власником і правильне закінчення присвійного займенника.","className":"Морфологія"},
  cards,
  stages: [
    {
      "id": "possessives-stems-learn",
      "title": "Вивчення: основи присвійних займенників",
      "objective": "Визначте власника, перш ніж обирати mein, dein, sein, ihr, unser, euer, Ihr або ihr.",
      "mode": "learn",
      "chapter": "Основи",
      "phase": "Вивчення",
      "progressId": "possessives-stems-learn",
      cards: selectCards(cardsByKey, [
        "possessives-stems-learn:mein:tdavqc:recall:1udjl4s",
        "possessives-stems-learn:dein:1m6lwmq:recall:1gzspvy",
        "possessives-stems-learn:sein:1r0qus:recall:q77v94",
        "possessive-her:recall:1pkxggn",
        "possessives-stems-learn:unser:35ilr6:recall:1mhbfoo",
        "possessives-stems-learn:euer:1mathrq:recall:1x1878x",
        "possessives-stems-learn:ihr:1qswyd7:recall:1g12ny2",
        "possessive-their:recall:4cza4q"
      ]),
    },
    {
      "id": "possessives-stems-recall",
      "title": "Практика: основи присвійних займенників",
      "objective": "Напишіть відповідь німецькою за українським значенням. Визначте власника, перш ніж обирати mein, dein, sein, ihr, unser, euer, Ihr або ihr.",
      "mode": "input",
      "chapter": "Основи",
      "phase": "Практика",
      "progressId": "possessives-stems-recall",
      cards: selectCards(cardsByKey, [
        ["possessives-stems-learn:mein:tdavqc:recall:1udjl4s",{"id":"possessives-stems-recall:mein:tdavqc:recall:1udjl4s","targetId":"possessives-stems-recall:mein:tdavqc","explanation":"«Мій» — mein. Bruder чоловічого роду (der Bruder), тому в Nominativ без закінчення: mein Bruder."}],
        ["possessives-stems-learn:dein:1m6lwmq:recall:1gzspvy",{"id":"possessives-stems-recall:dein:1m6lwmq:recall:1gzspvy","targetId":"possessives-stems-recall:dein:1m6lwmq","explanation":"«Твій» — dein (від du). Buch середнього роду (das Buch), тому без закінчення: dein Buch, а не deine."}],
        ["possessives-stems-learn:sein:1r0qus:recall:q77v94",{"id":"possessives-stems-recall:sein:1r0qus:recall:q77v94","targetId":"possessives-stems-recall:sein:1r0qus","explanation":"«Його» — sein (від er або es). Auto середнього роду (das Auto), тому без закінчення: sein Auto."}],
        "possessive-her:recall:1pkxggn",
        ["possessives-stems-learn:unser:35ilr6:recall:1mhbfoo",{"id":"possessives-stems-recall:unser:35ilr6:recall:1mhbfoo","targetId":"possessives-stems-recall:unser:35ilr6","explanation":"«Наш» — unser; -er тут частина основи, а не закінчення. Kurs чоловічого роду (der Kurs), тому в Nominativ: unser Kurs."}],
        ["possessives-stems-learn:euer:1mathrq:recall:1x1878x",{"id":"possessives-stems-recall:euer:1mathrq:recall:1x1878x","targetId":"possessives-stems-recall:euer:1mathrq","explanation":"«Ваш» до кількох людей на «ти» — euer (від ihr). Haus середнього роду, тому без закінчення: euer Haus. З -e основа скорочується: eure."}],
        ["possessives-stems-learn:ihr:1qswyd7:recall:1g12ny2",{"id":"possessives-stems-recall:ihr:1qswyd7:recall:1g12ny2","targetId":"possessives-stems-recall:ihr:1qswyd7","explanation":"Ввічливе «Ваш» — Ihr з великої літери навіть усередині речення. Name чоловічого роду (der Name), тому без закінчення: Ihr Name."}],
        "possessive-their:recall:4cza4q"
      ]),
    },
    {
      "id": "possessives-endings-learn",
      "title": "Вивчення: присвійні закінчення",
      "objective": "Зверніть увагу, як закінчення змінюється залежно від іменника в кожному прикладі.",
      "mode": "learn",
      "chapter": "Закінчення",
      "phase": "Вивчення",
      "progressId": "possessives-endings-learn",
      cards: selectCards(cardsByKey, [
        "possessives-endings-learn:meine:wayv0n:recall:dsb6cr",
        "possessives-endings-learn:deine:1dis4nn:recall:11v2q91",
        "possessives-endings-learn:unsere:1gcwhhg:recall:13pszt2",
        "possessives-endings-learn:ihre:1l3xyqi:recall:1nm5bfa"
      ]),
    },
    {
      "id": "possessives-endings-recall",
      "title": "Практика: присвійні закінчення",
      "objective": "Напишіть відповідь німецькою за українським значенням. Зверніть увагу, як закінчення змінюється залежно від іменника в кожному прикладі.",
      "mode": "input",
      "chapter": "Закінчення",
      "phase": "Практика",
      "progressId": "possessives-endings-recall",
      cards: selectCards(cardsByKey, [
        ["possessives-endings-learn:meine:wayv0n:recall:dsb6cr",{"id":"possessives-endings-recall:meine:wayv0n:recall:dsb6cr","targetId":"possessives-endings-recall:meine:wayv0n","explanation":"Закінчення залежить від роду німецького іменника. Mutter жіночого роду (die Mutter), тому mein + -e: meine Mutter."}],
        ["possessives-endings-learn:deine:1dis4nn:recall:11v2q91",{"id":"possessives-endings-recall:deine:1dis4nn:recall:11v2q91","targetId":"possessives-endings-recall:deine:1dis4nn","explanation":"Freunde — множина, тому dein + -e: deine Freunde. Без закінчення лише з іменниками der/das у Nominativ: dein Freund."}],
        ["possessives-endings-learn:unsere:1gcwhhg:recall:13pszt2",{"id":"possessives-endings-recall:unsere:1gcwhhg:recall:13pszt2","targetId":"possessives-endings-recall:unsere:1gcwhhg","explanation":"Wohnung жіночого роду (die Wohnung), тому unser + -e: unsere Wohnung."}],
        ["possessives-endings-learn:ihre:1l3xyqi:recall:1nm5bfa",{"id":"possessives-endings-recall:ihre:1l3xyqi:recall:1nm5bfa","targetId":"possessives-endings-recall:ihre:1l3xyqi","explanation":"Kinder — множина, тому Ihr + -e: Ihre Kinder. Ввічливе Ihre пишеться з великої літери навіть усередині речення."}]
      ]),
    },
  ],
};
