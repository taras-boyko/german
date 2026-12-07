import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"word","accepted":["Komm"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"word","accepted":["Warte"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"word","accepted":["Entschuldige"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"word","accepted":["Nimm"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = {"mode":"text","scope":"word","accepted":["Lies"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"mode":"text","scope":"word","accepted":["Sieh"],"caseSensitive":false,"punctuationSensitive":false};
const shared_6 = {"mode":"text","scope":"word","accepted":["Fahr"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"mode":"text","scope":"word","accepted":["Lauf"],"caseSensitive":false,"punctuationSensitive":false};
const shared_8 = {"mode":"text","scope":"word","accepted":["Schlaf"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = {"mode":"text","scope":"word","accepted":["Sei"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"mode":"text","scope":"word","accepted":["Hab","Habe"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = {"mode":"text","scope":"word","accepted":["Werde","Werd"],"caseSensitive":false,"punctuationSensitive":false};
const shared_12 = {"mode":"text","scope":"word","accepted":["Wartet"],"caseSensitive":false,"punctuationSensitive":false};
const shared_13 = {"mode":"text","scope":"word","accepted":["Nehmt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_14 = {"mode":"text","scope":"word","accepted":["Seid"],"caseSensitive":false,"punctuationSensitive":false};
const shared_15 = {"mode":"text","scope":"word","accepted":["Habt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_16 = {"mode":"text","scope":"word","accepted":["Werdet"],"caseSensitive":false,"punctuationSensitive":false};
const shared_17 = {"mode":"text","scope":"word","accepted":["Macht"],"caseSensitive":false,"punctuationSensitive":false};
const shared_18 = {"mode":"text","scope":"word","accepted":["Räumt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_19 = {"mode":"text","scope":"word","accepted":["Gib"],"caseSensitive":false,"punctuationSensitive":false};
const shared_20 = {"mode":"text","scope":"word","accepted":["Mach"],"caseSensitive":false,"punctuationSensitive":false};
const shared_21 = {"mode":"text","scope":"word","accepted":["Telefonier","Telefoniere"],"caseSensitive":false,"punctuationSensitive":false};
const shared_22 = [{"role":"verb","text":"Gib"},{"role":"middle","text":"mir"},{"role":"end","text":"das Buch"}];
const shared_23 = [shared_22];
const shared_24 = ["imperativ-du-komm-her","imperativ-du-komm-kino","imperativ-du-komm-frueh","imperativ-du-warte-moment","imperativ-du-warte-mich","imperativ-du-warte-fertig","imperativ-du-entschuldige-weg","imperativ-du-entschuldige-spaet","imperativ-du-entschuldige-fehler","imperativ-du-nimm-bus","imperativ-du-nimm-schirm","imperativ-du-nimm-geschenk","imperativ-du-lies-text","imperativ-du-lies-buch","imperativ-du-lies-nicht","imperativ-du-sieh-mal","imperativ-du-sieh-film","imperativ-du-sieh-bild","imperativ-du-fahr-langsam","imperativ-du-fahr-vorsichtig","imperativ-du-fahr-garage","imperativ-du-lauf-schule","imperativ-du-lauf-rasen","imperativ-du-lauf-flur","imperativ-du-schlaf-gut","imperativ-du-schlaf-frueh","imperativ-du-schlaf-weiter"];
const shared_25 = ["imperativ-du-sei-ruhig","imperativ-du-sei-puenktlich","imperativ-du-sei-ehrlich","imperativ-du-hab-angst","imperativ-du-hab-tag","imperativ-du-hab-geduld","imperativ-du-werd-boese","imperativ-du-werd-gesund","imperativ-du-werd-erwachsen"];
const shared_26 = ["imperativ-ihr-wartet-hier","imperativ-ihr-wartet-moment","imperativ-ihr-wartet-bus","imperativ-ihr-nehmt-kuchen","imperativ-ihr-nehmt-platz","imperativ-ihr-nehmt-buecher","imperativ-ihr-seid-leise","imperativ-ihr-seid-puenktlich","imperativ-ihr-seid-vorsichtig","imperativ-ihr-habt-angst","imperativ-ihr-habt-geduld","imperativ-ihr-habt-spass","imperativ-ihr-werdet-laut","imperativ-ihr-werdet-fertig","imperativ-ihr-werdet-erwachsen","imperativ-ihr-macht-aufgabe","imperativ-ihr-macht-fenster","imperativ-ihr-macht-laerm","imperativ-ihr-raeumt-zimmer","imperativ-ihr-raeumt-sachen","imperativ-ihr-raeumt-tisch"];
const shared_27 = ["imperativ-anrede-helfen-du","imperativ-anrede-helfen-ihr","imperativ-anrede-helfen-sie","imperativ-anrede-kommen-du","imperativ-anrede-kommen-ihr","imperativ-anrede-kommen-sie","imperativ-anrede-warten-du","imperativ-anrede-warten-ihr","imperativ-anrede-warten-sie","imperativ-anrede-sprechen-du","imperativ-anrede-sprechen-ihr","imperativ-anrede-sprechen-sie","imperativ-anrede-nehmen-du","imperativ-anrede-nehmen-ihr","imperativ-anrede-nehmen-sie"];
const shared_28 = ["imperativ-du-gib-salz","imperativ-du-gib-stift","imperativ-du-gib-zeit","imperativ-du-mach-licht","imperativ-du-mach-zimmer","imperativ-du-mach-laerm","imperativ-du-telefonier-abend","imperativ-du-telefonier-oma","imperativ-du-telefonier-nicht"];
const shared_29 = ["imperativ-du-order-komm","imperativ-du-order-warte","imperativ-du-order-sag","imperativ-du-order-doch-herein","imperativ-du-order-doch-essen","imperativ-du-order-doch-hausaufgaben","imperativ-du-order-nicht-laufen","imperativ-du-order-nicht-essen","imperativ-du-order-nicht-vergiss","imperativ-du-order-nimm","imperativ-du-order-mach","imperativ-du-order-ruf","imperativ-du-order-gib","imperativ-du-order-zeig","imperativ-du-order-erklaer","imperativ-ihr-order-wartet","imperativ-ihr-order-seid","imperativ-ihr-order-nehmt"];

const cards = [
  {"id":"imperativ-du-komm-her","targetId":"imperativ-du-stem","type":"cloze","word":"Komm","translation":"Підійди, будь ласка, сюди!","promptText":"___ bitte her!","support":"Звернення до однієї людини на ти.","example":"Komm bitte her!","exampleTranslation":"Підійди, будь ласка, сюди!","explanation":"Для du без закінчення: основа kommen → komm.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_0},
  {"id":"imperativ-du-komm-kino","targetId":"imperativ-du-stem","type":"cloze","word":"Komm","translation":"Ходи ж зі мною в кіно!","promptText":"___ doch mit ins Kino!","support":"Запрошення другові на ти.","example":"Komm doch mit ins Kino!","exampleTranslation":"Ходи ж зі мною в кіно!","explanation":"Для du без закінчення: основа kommen → komm.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_0},
  {"id":"imperativ-du-komm-frueh","targetId":"imperativ-du-stem","type":"cloze","word":"Komm","translation":"Приходь завтра раніше!","promptText":"___ morgen früher!","support":"Прохання другові на ти.","example":"Komm morgen früher!","exampleTranslation":"Приходь завтра раніше!","explanation":"Для du без закінчення: основа kommen → komm.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_0},
  {"id":"imperativ-du-warte-moment","targetId":"imperativ-du-e-stem","type":"cloze","word":"Warte","translation":"Почекай хвилинку!","promptText":"___ einen Moment!","support":"Звернення до однієї людини на ти.","example":"Warte einen Moment!","exampleTranslation":"Почекай хвилинку!","explanation":"Основа warten закінчується на -t, тому для du додаємо -e: warte.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_1},
  {"id":"imperativ-du-warte-mich","targetId":"imperativ-du-e-stem","type":"cloze","word":"Warte","translation":"Почекай на мене!","promptText":"___ auf mich!","support":"Прохання другові на ти.","example":"Warte auf mich!","exampleTranslation":"Почекай на мене!","explanation":"Основа warten закінчується на -t, тому для du додаємо -e: warte.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_1},
  {"id":"imperativ-du-warte-fertig","targetId":"imperativ-du-e-stem","type":"cloze","word":"Warte","translation":"Почекай, будь ласка, я скоро буду готовий!","promptText":"___ bitte, ich bin gleich fertig!","support":"Прохання сестрі на ти.","example":"Warte bitte, ich bin gleich fertig!","exampleTranslation":"Почекай, будь ласка, я скоро буду готовий!","explanation":"Основа warten закінчується на -t, тому для du додаємо -e: warte.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_1},
  {"id":"imperativ-du-entschuldige-weg","targetId":"imperativ-du-entschuldige","type":"cloze","word":"Entschuldige","translation":"Вибач, будь ласка, де вокзал?","promptText":"___ bitte, wo ist der Bahnhof?","support":"Звернення до ровесника на ти.","example":"Entschuldige bitte, wo ist der Bahnhof?","exampleTranslation":"Вибач, будь ласка, де вокзал?","explanation":"Дієслова на -igen у du-формі отримують -e: entschuldige.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_2},
  {"id":"imperativ-du-entschuldige-spaet","targetId":"imperativ-du-entschuldige","type":"cloze","word":"Entschuldige","translation":"Вибач, що я запізнився!","promptText":"___, dass ich zu spät bin!","support":"Вибачення перед другом.","example":"Entschuldige, dass ich zu spät bin!","exampleTranslation":"Вибач, що я запізнився!","explanation":"Дієслова на -igen у du-формі отримують -e: entschuldige.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_2},
  {"id":"imperativ-du-entschuldige-fehler","targetId":"imperativ-du-entschuldige","type":"cloze","word":"Entschuldige","translation":"Вибач, будь ласка, це була моя помилка!","promptText":"___ bitte, das war mein Fehler!","support":"Вибачення перед братом.","example":"Entschuldige bitte, das war mein Fehler!","exampleTranslation":"Вибач, будь ласка, це була моя помилка!","explanation":"Дієслова на -igen у du-формі отримують -e: entschuldige.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_2},
  {"id":"imperativ-du-nimm-bus","targetId":"imperativ-du-nimm","type":"cloze","word":"Nimm","translation":"Їдь автобусом!","promptText":"___ den Bus!","support":"Порада другові на ти.","example":"Nimm den Bus!","exampleTranslation":"Їдь автобусом!","explanation":"У du-формі nehmen змінює e на i (du nimmst), тому імператив — nimm.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_3},
  {"id":"imperativ-du-nimm-schirm","targetId":"imperativ-du-nimm","type":"cloze","word":"Nimm","translation":"Візьми, будь ласка, парасольку із собою!","promptText":"___ bitte einen Regenschirm mit!","support":"Порада перед дорогою на ти.","example":"Nimm bitte einen Regenschirm mit!","exampleTranslation":"Візьми, будь ласка, парасольку із собою!","explanation":"У du-формі nehmen змінює e на i (du nimmst), тому імператив — nimm.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_3},
  {"id":"imperativ-du-nimm-geschenk","targetId":"imperativ-du-nimm","type":"cloze","word":"Nimm","translation":"Візьми цей маленький подарунок від мене!","promptText":"___ dieses kleine Geschenk von mir!","support":"Звернення до мами на ти.","example":"Nimm dieses kleine Geschenk von mir!","exampleTranslation":"Візьми цей маленький подарунок від мене!","explanation":"У du-формі nehmen змінює e на i (du nimmst), тому імператив — nimm.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_3},
  {"id":"imperativ-du-lies-text","targetId":"imperativ-du-lies","type":"cloze","word":"Lies","translation":"Прочитай, будь ласка, текст вголос!","promptText":"___ bitte den Text laut vor!","support":"Прохання на уроці на ти.","example":"Lies bitte den Text laut vor!","exampleTranslation":"Прочитай, будь ласка, текст вголос!","explanation":"У du-формі lesen змінює e на ie (du liest), тому імператив — lies.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_4},
  {"id":"imperativ-du-lies-buch","targetId":"imperativ-du-lies","type":"cloze","word":"Lies","translation":"Прочитай книжку до завтра!","promptText":"___ das Buch bis morgen!","support":"Завдання від учителя на ти.","example":"Lies das Buch bis morgen!","exampleTranslation":"Прочитай книжку до завтра!","explanation":"У du-формі lesen змінює e на ie (du liest), тому імператив — lies.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_4},
  {"id":"imperativ-du-lies-nicht","targetId":"imperativ-du-lies","type":"cloze","word":"Lies","translation":"Не читай так голосно!","promptText":"___ nicht so laut!","support":"Зауваження однокласникові на ти.","example":"Lies nicht so laut!","exampleTranslation":"Не читай так голосно!","explanation":"У du-формі lesen змінює e на ie (du liest), тому імператив — lies.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_4},
  {"id":"imperativ-du-sieh-mal","targetId":"imperativ-du-sieh","type":"cloze","word":"Sieh","translation":"Дивись, там птах!","promptText":"___ mal, da ist ein Vogel!","support":"Звернення на ти, щоб привернути увагу.","example":"Sieh mal, da ist ein Vogel!","exampleTranslation":"Дивись, там птах!","explanation":"У du-формі sehen змінює e на ie (du siehst), тому імператив — sieh.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_5},
  {"id":"imperativ-du-sieh-film","targetId":"imperativ-du-sieh","type":"cloze","word":"Sieh","translation":"Подивись сьогодні ввечері фільм!","promptText":"___ dir den Film heute Abend an!","support":"Порада другові на ти.","example":"Sieh dir den Film heute Abend an!","exampleTranslation":"Подивись сьогодні ввечері фільм!","explanation":"У du-формі sehen змінює e на ie (du siehst), тому імператив — sieh.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_5},
  {"id":"imperativ-du-sieh-bild","targetId":"imperativ-du-sieh","type":"cloze","word":"Sieh","translation":"Уважно подивись на картину!","promptText":"___ dir das Bild genau an!","support":"Порада другові на ти.","example":"Sieh dir das Bild genau an!","exampleTranslation":"Уважно подивись на картину!","explanation":"У du-формі sehen змінює e на ie (du siehst), тому імператив — sieh.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_5},
  {"id":"imperativ-du-fahr-langsam","targetId":"imperativ-du-fahr","type":"cloze","word":"Fahr","translation":"Їдь додому повільно!","promptText":"___ langsam nach Hause!","support":"Порада другові на ти.","example":"Fahr langsam nach Hause!","exampleTranslation":"Їдь додому повільно!","explanation":"Від fahren у du-формі a → ä (du fährst), але імператив без umlaut і без -st: fahr.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_6},
  {"id":"imperativ-du-fahr-vorsichtig","targetId":"imperativ-du-fahr","type":"cloze","word":"Fahr","translation":"Їдь, будь ласка, обережно, дорога слизька.","promptText":"___ bitte vorsichtig, die Straße ist glatt.","support":"Порада на дорозі на ти.","example":"Fahr bitte vorsichtig, die Straße ist glatt.","exampleTranslation":"Їдь, будь ласка, обережно, дорога слизька.","explanation":"Від fahren у du-формі a → ä (du fährst), але імператив без umlaut і без -st: fahr.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_6},
  {"id":"imperativ-du-fahr-garage","targetId":"imperativ-du-fahr","type":"cloze","word":"Fahr","translation":"Заведи машину в гараж!","promptText":"___ den Wagen in die Garage!","support":"Прохання братові на ти.","example":"Fahr den Wagen in die Garage!","exampleTranslation":"Заведи машину в гараж!","explanation":"Від fahren у du-формі a → ä (du fährst), але імператив без umlaut і без -st: fahr.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_6},
  {"id":"imperativ-du-lauf-schule","targetId":"imperativ-du-lauf","type":"cloze","word":"Lauf","translation":"Біжи швидко до школи, інакше запізнишся!","promptText":"___ schnell zur Schule, sonst kommst du zu spät!","support":"Порада другові на ти.","example":"Lauf schnell zur Schule, sonst kommst du zu spät!","exampleTranslation":"Біжи швидко до школи, інакше запізнишся!","explanation":"Від laufen у du-формі a → ä (du läufst), але імператив без umlaut і без -st: lauf.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-du-lauf-rasen","targetId":"imperativ-du-lauf","type":"cloze","word":"Lauf","translation":"Будь ласка, не бігай по газону!","promptText":"___ bitte nicht auf dem Rasen!","support":"Прохання дитині на ти.","example":"Lauf bitte nicht auf dem Rasen!","exampleTranslation":"Будь ласка, не бігай по газону!","explanation":"Від laufen у du-формі a → ä (du läufst), але імператив без umlaut і без -st: lauf.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-du-lauf-flur","targetId":"imperativ-du-lauf","type":"cloze","word":"Lauf","translation":"Не бігай у коридорі!","promptText":"___ nicht im Flur!","support":"Зауваження дитині на ти.","example":"Lauf nicht im Flur!","exampleTranslation":"Не бігай у коридорі!","explanation":"Від laufen у du-формі a → ä (du läufst), але імператив без umlaut і без -st: lauf.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-du-schlaf-gut","targetId":"imperativ-du-schlaf","type":"cloze","word":"Schlaf","translation":"Доброї ночі, мамо. Спи добре!","promptText":"Gute Nacht, Mama. ___ gut!","support":"Побажання на ніч другові на ти.","example":"Gute Nacht, Mama. Schlaf gut!","exampleTranslation":"Доброї ночі, мамо. Спи добре!","explanation":"Від schlafen у du-формі a → ä (du schläfst), але імператив без umlaut і без -st: schlaf.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_8},
  {"id":"imperativ-du-schlaf-frueh","targetId":"imperativ-du-schlaf","type":"cloze","word":"Schlaf","translation":"Лягай сьогодні раніше, ти втомився!","promptText":"___ heute früher, du bist müde!","support":"Порада братові на ти.","example":"Schlaf heute früher, du bist müde!","exampleTranslation":"Лягай сьогодні раніше, ти втомився!","explanation":"Від schlafen у du-формі a → ä (du schläfst), але імператив без umlaut і без -st: schlaf.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_8},
  {"id":"imperativ-du-schlaf-weiter","targetId":"imperativ-du-schlaf","type":"cloze","word":"Schlaf","translation":"Ще рано. Спи собі далі!","promptText":"Es ist noch früh. ___ ruhig weiter!","support":"Побажання другові на ти.","example":"Es ist noch früh. Schlaf ruhig weiter!","exampleTranslation":"Ще рано. Спи собі далі!","explanation":"Від schlafen у du-формі a → ä (du schläfst), але імператив без umlaut і без -st: schlaf.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_8},
  {"id":"imperativ-du-sei-ruhig","targetId":"imperativ-du-sein","type":"cloze","word":"Sei","translation":"Будь, будь ласка, тихіше!","promptText":"___ bitte ruhig!","support":"Прохання другові на ти.","example":"Sei bitte ruhig!","exampleTranslation":"Будь, будь ласка, тихіше!","explanation":"Для du від sein — sei: без -st і без -e.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_9},
  {"id":"imperativ-du-sei-puenktlich","targetId":"imperativ-du-sein","type":"cloze","word":"Sei","translation":"Будь вчасно, інакше пропустиш автобус!","promptText":"___ pünktlich, sonst verpasst du den Bus!","support":"Попередження другові на ти.","example":"Sei pünktlich, sonst verpasst du den Bus!","exampleTranslation":"Будь вчасно, інакше пропустиш автобус!","explanation":"Для du від sein — sei: без -st і без -e.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_9},
  {"id":"imperativ-du-sei-ehrlich","targetId":"imperativ-du-sein","type":"cloze","word":"Sei","translation":"Будь чесним зі мною!","promptText":"___ ehrlich zu mir!","support":"Прохання другові на ти.","example":"Sei ehrlich zu mir!","exampleTranslation":"Будь чесним зі мною!","explanation":"Для du від sein — sei: без -st і без -e.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_9},
  {"id":"imperativ-du-hab-angst","targetId":"imperativ-du-haben","type":"cloze","word":"Hab","translation":"Не бійся!","promptText":"___ keine Angst!","support":"Підбадьорення другові на ти.","example":"Hab keine Angst!","exampleTranslation":"Не бійся!","explanation":"Для du від haben — hab (розмовна форма); повна форма habe теж правильна.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_10},
  {"id":"imperativ-du-hab-tag","targetId":"imperativ-du-haben","type":"cloze","word":"Hab","translation":"Гарного тобі дня!","promptText":"___ einen schönen Tag!","support":"Побажання на прощання на ти.","example":"Hab einen schönen Tag!","exampleTranslation":"Гарного тобі дня!","explanation":"Для du від haben — hab (розмовна форма); повна форма habe теж правильна.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_10},
  {"id":"imperativ-du-hab-geduld","targetId":"imperativ-du-haben","type":"cloze","word":"Hab","translation":"Май трохи терпіння!","promptText":"___ etwas Geduld!","support":"Заспокійлива порада другові на ти.","example":"Hab etwas Geduld!","exampleTranslation":"Май трохи терпіння!","explanation":"Для du від haben — hab (розмовна форма); повна форма habe теж правильна.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_10},
  {"id":"imperativ-du-werd-boese","targetId":"imperativ-du-werden","type":"cloze","word":"Werde","translation":"Не сердься!","promptText":"___ nicht böse!","support":"Прохання другові на ти.","example":"Werde nicht böse!","exampleTranslation":"Не сердься!","explanation":"Для du від werden — werde; коротка розмовна форма werd теж правильна.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_11},
  {"id":"imperativ-du-werd-gesund","targetId":"imperativ-du-werden","type":"cloze","word":"Werde","translation":"Одужуй швидше!","promptText":"___ bald wieder gesund!","support":"Побажання другові на ти.","example":"Werde bald wieder gesund!","exampleTranslation":"Одужуй швидше!","explanation":"Для du від werden — werde; коротка розмовна форма werd теж правильна.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_11},
  {"id":"imperativ-du-werd-erwachsen","targetId":"imperativ-du-werden","type":"cloze","word":"Werde","translation":"Нарешті подорослій!","promptText":"___ endlich erwachsen!","support":"Зауваження молодшому братові на ти.","example":"Werde endlich erwachsen!","exampleTranslation":"Нарешті подорослій!","explanation":"Для du від werden — werde; коротка розмовна форма werd теж правильна.","category":"IMPERATIV · DU · SONDERFÄLLE","practiceVariants":false,"response":shared_11},
  {"id":"imperativ-ihr-wartet-hier","targetId":"imperativ-ihr-wartet","type":"cloze","word":"Wartet","translation":"Зачекайте, будь ласка, тут!","promptText":"___ bitte hier!","support":"Звернення до кількох людей: ihr.","example":"Wartet bitte hier!","exampleTranslation":"Зачекайте, будь ласка, тут!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr wartet → Wartet.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_12},
  {"id":"imperativ-ihr-wartet-moment","targetId":"imperativ-ihr-wartet","type":"cloze","word":"Wartet","translation":"Зачекайте хвилинку!","promptText":"___ einen Moment!","support":"Звернення до кількох людей: ihr.","example":"Wartet einen Moment!","exampleTranslation":"Зачекайте хвилинку!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr wartet → Wartet.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_12},
  {"id":"imperativ-ihr-wartet-bus","targetId":"imperativ-ihr-wartet","type":"cloze","word":"Wartet","translation":"Чекайте на автобус!","promptText":"___ auf den Bus!","support":"Звернення до кількох людей: ihr.","example":"Wartet auf den Bus!","exampleTranslation":"Чекайте на автобус!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr wartet → Wartet.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_12},
  {"id":"imperativ-ihr-nehmt-kuchen","targetId":"imperativ-ihr-nehmt","type":"cloze","word":"Nehmt","translation":"Візьміть ще шматочок торта!","promptText":"___ noch ein Stück Kuchen!","support":"Звернення до кількох людей: ihr.","example":"Nehmt noch ein Stück Kuchen!","exampleTranslation":"Візьміть ще шматочок торта!","explanation":"Для ihr у nehmen немає зміни голосного: ihr nehmt → Nehmt, на відміну від du nimm.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_13},
  {"id":"imperativ-ihr-nehmt-platz","targetId":"imperativ-ihr-nehmt","type":"cloze","word":"Nehmt","translation":"Сідайте, будь ласка!","promptText":"___ bitte Platz!","support":"Звернення до кількох людей: ihr.","example":"Nehmt bitte Platz!","exampleTranslation":"Сідайте, будь ласка!","explanation":"Для ihr у nehmen немає зміни голосного: ihr nehmt → Nehmt, на відміну від du nimm.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_13},
  {"id":"imperativ-ihr-nehmt-buecher","targetId":"imperativ-ihr-nehmt","type":"cloze","word":"Nehmt","translation":"Візьміть свої книжки із собою!","promptText":"___ eure Bücher mit!","support":"Звернення до кількох людей: ihr.","example":"Nehmt eure Bücher mit!","exampleTranslation":"Візьміть свої книжки із собою!","explanation":"Для ihr у nehmen немає зміни голосного: ihr nehmt → Nehmt, на відміну від du nimm.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_13},
  {"id":"imperativ-ihr-seid-leise","targetId":"imperativ-ihr-seid","type":"cloze","word":"Seid","translation":"Будьте, будь ласка, тихо!","promptText":"___ bitte leise!","support":"Звернення до кількох людей: ihr.","example":"Seid bitte leise!","exampleTranslation":"Будьте, будь ласка, тихо!","explanation":"Для ihr від sein — seid, як у ihr seid.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_14},
  {"id":"imperativ-ihr-seid-puenktlich","targetId":"imperativ-ihr-seid","type":"cloze","word":"Seid","translation":"Будьте вчасно на репетиції!","promptText":"___ pünktlich zur Probe!","support":"Звернення до кількох людей: ihr.","example":"Seid pünktlich zur Probe!","exampleTranslation":"Будьте вчасно на репетиції!","explanation":"Для ihr від sein — seid, як у ihr seid.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_14},
  {"id":"imperativ-ihr-seid-vorsichtig","targetId":"imperativ-ihr-seid","type":"cloze","word":"Seid","translation":"Будьте обережні на дорозі!","promptText":"___ vorsichtig auf der Straße!","support":"Звернення до кількох людей: ihr.","example":"Seid vorsichtig auf der Straße!","exampleTranslation":"Будьте обережні на дорозі!","explanation":"Для ihr від sein — seid, як у ihr seid.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_14},
  {"id":"imperativ-ihr-habt-angst","targetId":"imperativ-ihr-habt","type":"cloze","word":"Habt","translation":"Не бійтеся!","promptText":"___ keine Angst!","support":"Звернення до кількох людей: ihr.","example":"Habt keine Angst!","exampleTranslation":"Не бійтеся!","explanation":"Для ihr від haben — habt, як у ihr habt.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_15},
  {"id":"imperativ-ihr-habt-geduld","targetId":"imperativ-ihr-habt","type":"cloze","word":"Habt","translation":"Майте трохи терпіння зі мною!","promptText":"___ etwas Geduld mit mir!","support":"Звернення до кількох людей: ihr.","example":"Habt etwas Geduld mit mir!","exampleTranslation":"Майте трохи терпіння зі мною!","explanation":"Для ihr від haben — habt, як у ihr habt.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_15},
  {"id":"imperativ-ihr-habt-spass","targetId":"imperativ-ihr-habt","type":"cloze","word":"Habt","translation":"Гарно розважайтеся!","promptText":"___ viel Spaß!","support":"Звернення до кількох людей: ihr.","example":"Habt viel Spaß!","exampleTranslation":"Гарно розважайтеся!","explanation":"Для ihr від haben — habt, як у ihr habt.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_15},
  {"id":"imperativ-ihr-werdet-laut","targetId":"imperativ-ihr-werdet","type":"cloze","word":"Werdet","translation":"Не шуміть, будь ласка!","promptText":"___ bitte nicht so laut!","support":"Звернення до кількох людей: ihr.","example":"Werdet bitte nicht so laut!","exampleTranslation":"Не шуміть, будь ласка!","explanation":"Для ihr від werden — werdet, як у ihr werdet.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_16},
  {"id":"imperativ-ihr-werdet-fertig","targetId":"imperativ-ihr-werdet","type":"cloze","word":"Werdet","translation":"Закінчуйте швидше!","promptText":"___ bald fertig!","support":"Звернення до кількох людей: ihr.","example":"Werdet bald fertig!","exampleTranslation":"Закінчуйте швидше!","explanation":"Для ihr від werden — werdet, як у ihr werdet.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_16},
  {"id":"imperativ-ihr-werdet-erwachsen","targetId":"imperativ-ihr-werdet","type":"cloze","word":"Werdet","translation":"Нарешті подорослішайте!","promptText":"___ endlich erwachsen!","support":"Звернення до кількох людей: ihr.","example":"Werdet endlich erwachsen!","exampleTranslation":"Нарешті подорослішайте!","explanation":"Для ihr від werden — werdet, як у ihr werdet.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_16},
  {"id":"imperativ-ihr-macht-aufgabe","targetId":"imperativ-ihr-macht","type":"cloze","word":"Macht","translation":"Робіть домашнє завдання!","promptText":"___ die Hausaufgabe!","support":"Звернення до кількох учнів: ihr.","example":"Macht die Hausaufgabe!","exampleTranslation":"Робіть домашнє завдання!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr macht → Macht.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_17},
  {"id":"imperativ-ihr-macht-fenster","targetId":"imperativ-ihr-macht","type":"cloze","word":"Macht","translation":"Зачиніть, будь ласка, вікно!","promptText":"___ bitte das Fenster zu!","support":"Звернення до кількох людей: ihr.","example":"Macht bitte das Fenster zu!","exampleTranslation":"Зачиніть, будь ласка, вікно!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr macht → Macht.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_17},
  {"id":"imperativ-ihr-macht-laerm","targetId":"imperativ-ihr-macht","type":"cloze","word":"Macht","translation":"Не шумійте, будь ласка!","promptText":"___ bitte keinen Lärm!","support":"Звернення до кількох людей: ihr.","example":"Macht bitte keinen Lärm!","exampleTranslation":"Не шумійте, будь ласка!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr macht → Macht.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_17},
  {"id":"imperativ-ihr-raeumt-zimmer","targetId":"imperativ-ihr-raeumt","type":"cloze","word":"Räumt","translation":"Приберіть, будь ласка, кімнату!","promptText":"___ das Zimmer auf bitte!","support":"Звернення до кількох дітей: ihr.","example":"Räumt das Zimmer auf bitte!","exampleTranslation":"Приберіть, будь ласка, кімнату!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr räumt → Räumt.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_18},
  {"id":"imperativ-ihr-raeumt-sachen","targetId":"imperativ-ihr-raeumt","type":"cloze","word":"Räumt","translation":"Приберіть свої речі!","promptText":"___ eure Sachen weg!","support":"Звернення до кількох дітей: ihr.","example":"Räumt eure Sachen weg!","exampleTranslation":"Приберіть свої речі!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr räumt → Räumt.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_18},
  {"id":"imperativ-ihr-raeumt-tisch","targetId":"imperativ-ihr-raeumt","type":"cloze","word":"Räumt","translation":"Приберіть, будь ласка, зі столу!","promptText":"___ bitte den Tisch ab!","support":"Звернення до кількох людей: ihr.","example":"Räumt bitte den Tisch ab!","exampleTranslation":"Приберіть, будь ласка, зі столу!","explanation":"Для ihr беремо форму ihr-Präsens без ihr: ihr räumt → Räumt.","category":"IMPERATIV · IHR · FORMEN","practiceVariants":false,"response":shared_18},
  {"id":"imperativ-anrede-helfen-du","targetId":"imperativ-anrede-helfen","type":"cloze","word":"Hilf","translation":"Мамо, допоможи мені, будь ласка, з готуванням!","promptText":"Mama, ___ mir bitte beim Kochen!","support":"Звернення до однієї близької людини: du.","example":"Mama, Hilf mir bitte beim Kochen!","exampleTranslation":"Мамо, допоможи мені, будь ласка, з готуванням!","explanation":"Звернення визначає форму: du — Hilf, ihr — Helft, Sie — Helfen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["Hilf"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-helfen-ihr","targetId":"imperativ-anrede-helfen","type":"cloze","word":"Helft","translation":"Діти, допоможіть мені, будь ласка, з носінням!","promptText":"Kinder, ___ mir bitte beim Tragen!","support":"Звернення до кількох людей: ihr.","example":"Kinder, Helft mir bitte beim Tragen!","exampleTranslation":"Діти, допоможіть мені, будь ласка, з носінням!","explanation":"Звернення визначає форму: du — Hilf, ihr — Helft, Sie — Helfen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["Helft"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-helfen-sie","targetId":"imperativ-anrede-helfen","type":"cloze","word":"Helfen Sie","translation":"Пане Беккер, допоможіть мені, будь ласка, з носінням!","promptText":"Herr Becker, ___ mir bitte beim Tragen!","support":"Звернення до однієї людини на Sie.","example":"Herr Becker, Helfen Sie mir bitte beim Tragen!","exampleTranslation":"Пане Беккер, допоможіть мені, будь ласка, з носінням!","explanation":"Звернення визначає форму: du — Hilf, ihr — Helft, Sie — Helfen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["Helfen Sie"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-kommen-du","targetId":"imperativ-anrede-kommen","type":"cloze","word":"Komm","translation":"Томе, приходь, будь ласка, завтра раніше!","promptText":"Tom, ___ bitte morgen früher!","support":"Звернення до друга: du.","example":"Tom, Komm bitte morgen früher!","exampleTranslation":"Томе, приходь, будь ласка, завтра раніше!","explanation":"Звернення визначає форму: du — Komm, ihr — Kommt, Sie — Kommen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":shared_0},
  {"id":"imperativ-anrede-kommen-ihr","targetId":"imperativ-anrede-kommen","type":"cloze","word":"Kommt","translation":"Хлопці, приходьте, будь ласка, вчасно на обід!","promptText":"Jungs, ___ bitte pünktlich zum Essen!","support":"Звернення до кількох людей: ihr.","example":"Jungs, Kommt bitte pünktlich zum Essen!","exampleTranslation":"Хлопці, приходьте, будь ласка, вчасно на обід!","explanation":"Звернення визначає форму: du — Komm, ihr — Kommt, Sie — Kommen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["Kommt"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-kommen-sie","targetId":"imperativ-anrede-kommen","type":"cloze","word":"Kommen Sie","translation":"Пані Шмідт, приходьте, будь ласка, вчасно на нараду!","promptText":"Frau Schmidt, ___ bitte pünktlich zur Besprechung!","support":"Звернення до однієї людини на Sie.","example":"Frau Schmidt, Kommen Sie bitte pünktlich zur Besprechung!","exampleTranslation":"Пані Шмідт, приходьте, будь ласка, вчасно на нараду!","explanation":"Звернення визначає форму: du — Komm, ihr — Kommt, Sie — Kommen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["Kommen Sie"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-warten-du","targetId":"imperativ-anrede-warten","type":"cloze","word":"Warte","translation":"Томе, почекай мене трохи!","promptText":"Tom, ___ kurz auf mich!","support":"Звернення до друга: du.","example":"Tom, Warte kurz auf mich!","exampleTranslation":"Томе, почекай мене трохи!","explanation":"Звернення визначає форму: du — Warte, ihr — Wartet, Sie — Warten Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":shared_1},
  {"id":"imperativ-anrede-warten-ihr","targetId":"imperativ-anrede-warten","type":"cloze","word":"Wartet","translation":"Хлопці, чекайте тут на мене!","promptText":"Jungs, ___ hier auf mich!","support":"Звернення до кількох людей: ihr.","example":"Jungs, Wartet hier auf mich!","exampleTranslation":"Хлопці, чекайте тут на мене!","explanation":"Звернення визначає форму: du — Warte, ihr — Wartet, Sie — Warten Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":shared_12},
  {"id":"imperativ-anrede-warten-sie","targetId":"imperativ-anrede-warten","type":"cloze","word":"Warten Sie","translation":"Пані Шмідт, зачекайте, будь ласка, хвилинку!","promptText":"Frau Schmidt, ___ bitte einen Moment!","support":"Звернення до однієї людини на Sie.","example":"Frau Schmidt, Warten Sie bitte einen Moment!","exampleTranslation":"Пані Шмідт, зачекайте, будь ласка, хвилинку!","explanation":"Звернення визначає форму: du — Warte, ihr — Wartet, Sie — Warten Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["Warten Sie"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-sprechen-du","targetId":"imperativ-anrede-sprechen","type":"cloze","word":"Sprich","translation":"Анно, говори, будь ласка, трохи повільніше!","promptText":"Anna, ___ bitte etwas langsamer!","support":"Звернення до подруги: du.","example":"Anna, Sprich bitte etwas langsamer!","exampleTranslation":"Анно, говори, будь ласка, трохи повільніше!","explanation":"Звернення визначає форму: du — Sprich (e → i), ihr — Sprecht, Sie — Sprechen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["Sprich"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-sprechen-ihr","targetId":"imperativ-anrede-sprechen","type":"cloze","word":"Sprecht","translation":"Діти, говоріть, будь ласка, не так голосно!","promptText":"Kinder, ___ bitte nicht so laut!","support":"Звернення до кількох людей: ihr.","example":"Kinder, Sprecht bitte nicht so laut!","exampleTranslation":"Діти, говоріть, будь ласка, не так голосно!","explanation":"Звернення визначає форму: du — Sprich (e → i), ihr — Sprecht, Sie — Sprechen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["Sprecht"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-sprechen-sie","targetId":"imperativ-anrede-sprechen","type":"cloze","word":"Sprechen Sie","translation":"Пане Беккер, говоріть, будь ласка, трохи повільніше!","promptText":"Herr Becker, ___ bitte etwas langsamer!","support":"Звернення до однієї людини на Sie.","example":"Herr Becker, Sprechen Sie bitte etwas langsamer!","exampleTranslation":"Пане Беккер, говоріть, будь ласка, трохи повільніше!","explanation":"Звернення визначає форму: du — Sprich (e → i), ihr — Sprecht, Sie — Sprechen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["Sprechen Sie"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-anrede-nehmen-du","targetId":"imperativ-anrede-nehmen","type":"cloze","word":"Nimm","translation":"Мамо, візьми цей маленький подарунок від мене!","promptText":"Mama, ___ dieses kleine Geschenk von mir!","support":"Звернення до мами: du.","example":"Mama, Nimm dieses kleine Geschenk von mir!","exampleTranslation":"Мамо, візьми цей маленький подарунок від мене!","explanation":"Звернення визначає форму: du — Nimm (e → i), ihr — Nehmt (без зміни голосного), Sie — Nehmen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":shared_3},
  {"id":"imperativ-anrede-nehmen-ihr","targetId":"imperativ-anrede-nehmen","type":"cloze","word":"Nehmt","translation":"Діти, візьміть ще шматочок торта!","promptText":"Kinder, ___ noch ein Stück Kuchen!","support":"Звернення до кількох людей: ihr.","example":"Kinder, Nehmt noch ein Stück Kuchen!","exampleTranslation":"Діти, візьміть ще шматочок торта!","explanation":"Звернення визначає форму: du — Nimm (e → i), ihr — Nehmt (без зміни голосного), Sie — Nehmen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":shared_13},
  {"id":"imperativ-anrede-nehmen-sie","targetId":"imperativ-anrede-nehmen","type":"cloze","word":"Nehmen Sie","translation":"Пані Шмідт, сідайте, будь ласка!","promptText":"Frau Schmidt, ___ bitte Platz!","support":"Звернення до однієї людини на Sie.","example":"Frau Schmidt, Nehmen Sie bitte Platz!","exampleTranslation":"Пані Шмідт, сідайте, будь ласка!","explanation":"Звернення визначає форму: du — Nimm (e → i), ihr — Nehmt (без зміни голосного), Sie — Nehmen Sie.","category":"IMPERATIV · ANREDE","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["Nehmen Sie"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-gib-salz","targetId":"imperativ-du-gib","type":"cloze","word":"Gib","translation":"Передай мені, будь ласка, сіль!","promptText":"___ mir bitte das Salz!","support":"Прохання за столом другові на ти.","example":"Gib mir bitte das Salz!","exampleTranslation":"Передай мені, будь ласка, сіль!","explanation":"Від geben у du-формі e → i, без -st: gib. Дієслово стоїть першим, а mir одразу за ним.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_19},
  {"id":"imperativ-du-gib-stift","targetId":"imperativ-du-gib","type":"cloze","word":"Gib","translation":"Дай мені, будь ласка, свою ручку!","promptText":"___ mir bitte deinen Stift!","support":"Прохання однокласникові на ти.","example":"Gib mir bitte deinen Stift!","exampleTranslation":"Дай мені, будь ласка, свою ручку!","explanation":"Від geben у du-формі e → i, без -st: gib. Дієслово стоїть першим, а mir одразу за ним.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_19},
  {"id":"imperativ-du-gib-zeit","targetId":"imperativ-du-gib","type":"cloze","word":"Gib","translation":"У мене немає часу. Дай мені, будь ласка, ще п’ять хвилин!","promptText":"Ich habe keine Zeit. ___ mir bitte noch fünf Minuten!","support":"Прохання другові на ти.","example":"Ich habe keine Zeit. Gib mir bitte noch fünf Minuten!","exampleTranslation":"У мене немає часу. Дай мені, будь ласка, ще п’ять хвилин!","explanation":"Від geben у du-формі e → i, без -st: gib. Дієслово стоїть першим, а mir одразу за ним.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_19},
  {"id":"imperativ-du-mach-licht","targetId":"imperativ-du-mach","type":"cloze","word":"Mach","translation":"Вимкни, будь ласка, світло!","promptText":"___ bitte das Licht aus!","support":"Прохання другові на ти.","example":"Mach bitte das Licht aus!","exampleTranslation":"Вимкни, будь ласка, світло!","explanation":"Від machen у du-формі без -st і без -e: mach. Дієслово стоїть першим, а доповнення йде після нього.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_20},
  {"id":"imperativ-du-mach-zimmer","targetId":"imperativ-du-mach","type":"cloze","word":"Mach","translation":"Прибери, будь ласка, свою кімнату!","promptText":"___ bitte dein Zimmer sauber!","support":"Прохання дитині на ти.","example":"Mach bitte dein Zimmer sauber!","exampleTranslation":"Прибери, будь ласка, свою кімнату!","explanation":"Від machen у du-формі без -st і без -e: mach. Дієслово стоїть першим, а доповнення йде після нього.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_20},
  {"id":"imperativ-du-mach-laerm","targetId":"imperativ-du-mach","type":"cloze","word":"Mach","translation":"Не шуми, будь ласка!","promptText":"___ bitte keinen Lärm!","support":"Прохання дитині на ти.","example":"Mach bitte keinen Lärm!","exampleTranslation":"Не шуми, будь ласка!","explanation":"Від machen у du-формі без -st і без -e: mach. Дієслово стоїть першим, а доповнення йде після нього.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_20},
  {"id":"imperativ-du-telefonier-abend","targetId":"imperativ-du-telefonier","type":"cloze","word":"Telefonier","translation":"Зателефонуй мені сьогодні ввечері!","promptText":"___ mit mir heute Abend!","support":"Прохання другові на ти.","example":"Telefonier mit mir heute Abend!","exampleTranslation":"Зателефонуй мені сьогодні ввечері!","explanation":"Дієслова на -ieren у du-імперативі мають -ier: telefonier. Повна форма telefoniere теж правильна.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_21},
  {"id":"imperativ-du-telefonier-oma","targetId":"imperativ-du-telefonier","type":"cloze","word":"Telefonier","translation":"Поговори, будь ласка, з бабусею по телефону!","promptText":"___ bitte mal mit Oma!","support":"Прохання внукові на ти.","example":"Telefonier bitte mal mit Oma!","exampleTranslation":"Поговори, будь ласка, з бабусею по телефону!","explanation":"Дієслова на -ieren у du-імперативі мають -ier: telefonier. Повна форма telefoniere теж правильна.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_21},
  {"id":"imperativ-du-telefonier-nicht","targetId":"imperativ-du-telefonier","type":"cloze","word":"Telefonier","translation":"Не телефонуй, будь ласка, цілий вечір!","promptText":"___ bitte nicht den ganzen Abend!","support":"Зауваження другові на ти.","example":"Telefonier bitte nicht den ganzen Abend!","exampleTranslation":"Не телефонуй, будь ласка, цілий вечір!","explanation":"Дієслова на -ieren у du-імперативі мають -ier: telefonier. Повна форма telefoniere теж правильна.","category":"IMPERATIV · DU · FORMEN","practiceVariants":false,"response":shared_21},
  {"id":"imperativ-du-order-komm","targetId":"imperativ-du-order-verb-first","type":"sentence-build","word":"Komm bitte her.","translation":"Підійди, будь ласка, сюди.","promptText":"her / bitte / Komm","support":"Підійди, будь ласка, сюди. Почни з «Komm».","example":"Komm bitte her.","exampleTranslation":"Підійди, будь ласка, сюди.","explanation":"У формі du дієслово стоїть першим, а bitte — після нього: Komm bitte her.","structure":[[{"role":"verb","text":"Komm"},{"role":"middle","text":"bitte"},{"role":"end","text":"her"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Komm bitte her."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-warte","targetId":"imperativ-du-order-verb-first","type":"sentence-build","word":"Warte bitte hier.","translation":"Почекай, будь ласка, тут.","promptText":"hier / bitte / Warte","support":"Почекай, будь ласка, тут. Почни з «Warte».","example":"Warte bitte hier.","exampleTranslation":"Почекай, будь ласка, тут.","explanation":"У формі du дієслово стоїть першим, а bitte — після нього: Komm bitte her.","structure":[[{"role":"verb","text":"Warte"},{"role":"middle","text":"bitte"},{"role":"end","text":"hier"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Warte bitte hier."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-sag","targetId":"imperativ-du-order-verb-first","type":"sentence-build","word":"Sag bitte die Wahrheit.","translation":"Скажи, будь ласка, правду.","promptText":"die Wahrheit / bitte / Sag","support":"Скажи, будь ласка, правду. Почни з «Sag».","example":"Sag bitte die Wahrheit.","exampleTranslation":"Скажи, будь ласка, правду.","explanation":"У формі du дієслово стоїть першим, а bitte — після нього: Komm bitte her.","structure":[[{"role":"verb","text":"Sag"},{"role":"middle","text":"bitte"},{"role":"end","text":"die Wahrheit"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Sag bitte die Wahrheit."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-doch-herein","targetId":"imperativ-du-order-doch","type":"sentence-build","word":"Komm doch herein.","translation":"Заходь же.","promptText":"herein / doch / Komm","support":"Заходь же. Почни з «Komm».","example":"Komm doch herein.","exampleTranslation":"Заходь же.","explanation":"Doch стоїть після дієслова й робить вказівку м’якшою: Komm doch herein.","structure":[[{"role":"verb","text":"Komm"},{"role":"middle","text":"doch"},{"role":"end","text":"herein"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Komm doch herein."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-doch-essen","targetId":"imperativ-du-order-doch","type":"sentence-build","word":"Iss doch noch etwas.","translation":"Їж же ще щось.","promptText":"noch etwas / doch / Iss","support":"Їж же ще щось. Почни з «Iss».","example":"Iss doch noch etwas.","exampleTranslation":"Їж же ще щось.","explanation":"Doch стоїть після дієслова й робить вказівку м’якшою: Komm doch herein.","structure":[[{"role":"verb","text":"Iss"},{"role":"middle","text":"doch"},{"role":"end","text":"noch etwas"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Iss doch noch etwas."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-doch-hausaufgaben","targetId":"imperativ-du-order-doch","type":"sentence-build","word":"Mach doch deine Hausaufgaben.","translation":"Зроби ж свою домашню роботу.","promptText":"deine Hausaufgaben / doch / Mach","support":"Зроби ж свою домашню роботу. Почни з «Mach».","example":"Mach doch deine Hausaufgaben.","exampleTranslation":"Зроби ж свою домашню роботу.","explanation":"Doch стоїть після дієслова й робить вказівку м’якшою: Komm doch herein.","structure":[[{"role":"verb","text":"Mach"},{"role":"middle","text":"doch"},{"role":"end","text":"deine Hausaufgaben"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Mach doch deine Hausaufgaben."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-nicht-laufen","targetId":"imperativ-du-order-nicht","type":"sentence-build","word":"Lauf nicht so schnell.","translation":"Не біжи так швидко.","promptText":"so schnell / nicht / Lauf","support":"Не біжи так швидко. Почни з «Lauf».","example":"Lauf nicht so schnell.","exampleTranslation":"Не біжи так швидко.","explanation":"Nicht стоїть перед тим, що заперечується (nicht so schnell), або наприкінці речення (den Schlüssel nicht).","structure":[[{"role":"verb","text":"Lauf"},{"role":"middle","text":"nicht"},{"role":"end","text":"so schnell"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Lauf nicht so schnell."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-nicht-essen","targetId":"imperativ-du-order-nicht","type":"sentence-build","word":"Iss nicht so schnell.","translation":"Не їж так швидко.","promptText":"so schnell / nicht / Iss","support":"Не їж так швидко. Почни з «Iss».","example":"Iss nicht so schnell.","exampleTranslation":"Не їж так швидко.","explanation":"Nicht стоїть перед тим, що заперечується (nicht so schnell), або наприкінці речення (den Schlüssel nicht).","structure":[[{"role":"verb","text":"Iss"},{"role":"middle","text":"nicht"},{"role":"end","text":"so schnell"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Iss nicht so schnell."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-nicht-vergiss","targetId":"imperativ-du-order-nicht","type":"sentence-build","word":"Vergiss den Schlüssel nicht.","translation":"Не забудь ключ.","promptText":"nicht / den Schlüssel / Vergiss","support":"Не забудь ключ. Почни з «Vergiss».","example":"Vergiss den Schlüssel nicht.","exampleTranslation":"Не забудь ключ.","explanation":"Nicht стоїть перед тим, що заперечується (nicht so schnell), або наприкінці речення (den Schlüssel nicht).","structure":[[{"role":"verb","text":"Vergiss"},{"role":"middle","text":"den Schlüssel"},{"role":"end","text":"nicht"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Vergiss den Schlüssel nicht."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-nimm","targetId":"imperativ-du-order-separable","type":"sentence-build","word":"Nimm das Buch mit.","translation":"Візьми книжку із собою.","promptText":"mit / das Buch / Nimm","support":"Візьми книжку із собою. Почни з «Nimm».","example":"Nimm das Buch mit.","exampleTranslation":"Візьми книжку із собою.","explanation":"Відокремлюваний префікс (mit, zu, an) стоїть наприкінці речення.","structure":[[{"role":"verb","text":"Nimm"},{"role":"middle","text":"das Buch"},{"role":"end","text":"mit"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Nimm das Buch mit."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-mach","targetId":"imperativ-du-order-separable","type":"sentence-build","word":"Mach bitte die Tür zu.","translation":"Зачини, будь ласка, двері.","promptText":"zu / bitte die Tür / Mach","support":"Зачини, будь ласка, двері. Почни з «Mach».","example":"Mach bitte die Tür zu.","exampleTranslation":"Зачини, будь ласка, двері.","explanation":"Відокремлюваний префікс (mit, zu, an) стоїть наприкінці речення.","structure":[[{"role":"verb","text":"Mach"},{"role":"middle","text":"bitte die Tür"},{"role":"end","text":"zu"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Mach bitte die Tür zu."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-ruf","targetId":"imperativ-du-order-separable","type":"sentence-build","word":"Ruf mich später an.","translation":"Зателефонуй мені пізніше.","promptText":"an / mich später / Ruf","support":"Зателефонуй мені пізніше. Почни з «Ruf».","example":"Ruf mich später an.","exampleTranslation":"Зателефонуй мені пізніше.","explanation":"Відокремлюваний префікс (mit, zu, an) стоїть наприкінці речення.","structure":[[{"role":"verb","text":"Ruf"},{"role":"middle","text":"mich später"},{"role":"end","text":"an"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Ruf mich später an."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-gib","targetId":"imperativ-du-order-pronoun","type":"sentence-build","word":"Gib mir das Buch.","translation":"Дай мені книжку.","promptText":"das Buch / mir / Gib","support":"Дай мені книжку. Почни з «Gib».","example":"Gib mir das Buch.","exampleTranslation":"Дай мені книжку.","explanation":"Займенник у давальному відмінку (mir) стоїть перед іменником у знахідному (das Buch).","structure":shared_23,"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Gib mir das Buch."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-zeig","targetId":"imperativ-du-order-pronoun","type":"sentence-build","word":"Zeig mir dein Heft.","translation":"Покажи мені свій зошит.","promptText":"dein Heft / mir / Zeig","support":"Покажи мені свій зошит. Почни з «Zeig».","example":"Zeig mir dein Heft.","exampleTranslation":"Покажи мені свій зошит.","explanation":"Займенник у давальному відмінку (mir) стоїть перед іменником у знахідному (das Buch).","structure":[[{"role":"verb","text":"Zeig"},{"role":"middle","text":"mir"},{"role":"end","text":"dein Heft"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Zeig mir dein Heft."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-du-order-erklaer","targetId":"imperativ-du-order-pronoun","type":"sentence-build","word":"Erkläre mir das Wort.","translation":"Поясни мені це слово.","promptText":"das Wort / mir / Erkläre","support":"Поясни мені це слово. Почни з «Erkläre».","example":"Erkläre mir das Wort.","exampleTranslation":"Поясни мені це слово.","explanation":"Займенник у давальному відмінку (mir) стоїть перед іменником у знахідному (das Buch).","structure":[[{"role":"verb","text":"Erkläre"},{"role":"middle","text":"mir"},{"role":"end","text":"das Wort"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Erkläre mir das Wort."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-ihr-order-wartet","targetId":"imperativ-ihr-order-verb-first","type":"sentence-build","word":"Wartet bitte hier.","translation":"Зачекайте, будь ласка, тут.","promptText":"hier / bitte / Wartet","support":"Зачекайте, будь ласка, тут. Почни з «Wartet».","example":"Wartet bitte hier.","exampleTranslation":"Зачекайте, будь ласка, тут.","explanation":"У формі ihr дієслово стоїть першим, а bitte — після нього: Wartet bitte hier.","structure":[[{"role":"verb","text":"Wartet"},{"role":"middle","text":"bitte"},{"role":"end","text":"hier"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Wartet bitte hier."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-ihr-order-seid","targetId":"imperativ-ihr-order-verb-first","type":"sentence-build","word":"Seid bitte leise.","translation":"Будьте, будь ласка, тихо.","promptText":"leise / bitte / Seid","support":"Будьте, будь ласка, тихо. Почни з «Seid».","example":"Seid bitte leise.","exampleTranslation":"Будьте, будь ласка, тихо.","explanation":"У формі ihr дієслово стоїть першим, а bitte — після нього: Wartet bitte hier.","structure":[[{"role":"verb","text":"Seid"},{"role":"middle","text":"bitte"},{"role":"end","text":"leise"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Seid bitte leise."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-ihr-order-nehmt","targetId":"imperativ-ihr-order-verb-first","type":"sentence-build","word":"Nehmt bitte eure Bücher mit.","translation":"Візьміть, будь ласка, свої книжки.","promptText":"mit / bitte eure Bücher / Nehmt","support":"Візьміть, будь ласка, свої книжки. Почни з «Nehmt».","example":"Nehmt bitte eure Bücher mit.","exampleTranslation":"Візьміть, будь ласка, свої книжки.","explanation":"У формі ihr дієслово стоїть першим, а bitte — після нього: Wartet bitte hier.","structure":[[{"role":"verb","text":"Nehmt"},{"role":"middle","text":"bitte eure Bücher"},{"role":"end","text":"mit"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Nehmt bitte eure Bücher mit."],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Імператив: du і ihr",
  "label": "Імператив: du і ihr",
  "badge": "du",
  "tip": "Для du беріть основу дієслова без -st: komm, warte, nimm. Для ihr беріть ihr-форму без ihr: wartet, nehmt.",
  "guide": {
    "title": "Imperativ для du і ihr",
    "intro": "Раніше ви вчили Sie-форму. Тепер — звернення на ти (du) і до кількох людей (ihr). Для du -st зникає, а в деяких дієсловах голосний змінюється так само, як у Präsens.",
    "rules": [
      {
        "title": "du-форма: основа без -st",
        "detail": "Беріть основу дієслова без закінчення -st. Голосний змінюється лише в тих дієсловах, де він змінюється у du-Präsens.",
        "table": {
          "columns": [
            {
              "label": "du-Imperativ"
            }
          ],
          "rows": [
            {
              "label": "kommen",
              "cells": [
                "Komm"
              ]
            },
            {
              "label": "warten",
              "cells": [
                "Warte"
              ]
            },
            {
              "label": "nehmen",
              "cells": [
                "Nimm"
              ]
            },
            {
              "label": "lesen",
              "cells": [
                "Lies"
              ]
            },
            {
              "label": "sehen",
              "cells": [
                "Sieh"
              ]
            },
            {
              "label": "fahren",
              "cells": [
                "Fahr"
              ]
            }
          ],
          "highlights": [
            {
              "row": 2,
              "column": 0
            },
            {
              "row": 3,
              "column": 0
            },
            {
              "row": 4,
              "column": 0
            }
          ],
          "note": "Nimm, lies і sieh змінюють голосний. Fahren втрачає umlaut: Fahr, а не Fähr."
        }
      },
      {
        "title": "-e після -t, -d, -ig і -ern",
        "detail": "Якщо основа закінчується на -t, -d, -ig або -ern, для du додаємо -e, щоб було зручно вимовляти.",
        "formula": "arbeiten → Arbeite · entschuldigen → Entschuldige · erklären → Erkläre"
      },
      {
        "title": "Sonderfälle sein, haben, werden",
        "detail": "Ці дієслова мають коротші форми для du.",
        "table": {
          "columns": [
            {
              "label": "du-Imperativ"
            }
          ],
          "rows": [
            {
              "label": "sein",
              "cells": [
                "Sei"
              ]
            },
            {
              "label": "haben",
              "cells": [
                "Hab / Habe"
              ]
            },
            {
              "label": "werden",
              "cells": [
                "Werde / Werd"
              ]
            }
          ],
          "note": "Hab і werd — коротші розмовні форми; habe і werde теж правильні. Sei має одну форму."
        }
      },
      {
        "title": "ihr-форма: ihr-Präsens без ihr",
        "detail": "Для ihr беріть форму ihr-Präsens і не ставте ihr перед нею. Голосний у nehmen не змінюється, на відміну від du.",
        "formula": "ihr wartet → Wartet · ihr nehmt → Nehmt · ihr seid → Seid"
      },
      {
        "title": "Звернення визначає форму",
        "detail": "Одне й те саме дієслово має три форми залежно від того, до кого звертаються. Займенники du і ihr зазвичай не пишемо, бо форма дієслова вже показує адресата.",
        "table": {
          "columns": [
            {
              "label": "du"
            },
            {
              "label": "ihr"
            },
            {
              "label": "Sie"
            }
          ],
          "rows": [
            {
              "label": "warten",
              "cells": [
                "Warte",
                "Wartet",
                "Warten Sie"
              ]
            },
            {
              "label": "nehmen",
              "cells": [
                "Nimm",
                "Nehmt",
                "Nehmen Sie"
              ]
            },
            {
              "label": "sprechen",
              "cells": [
                "Sprich",
                "Sprecht",
                "Sprechen Sie"
              ]
            }
          ],
          "highlights": [
            {
              "row": 1,
              "column": 0
            },
            {
              "row": 2,
              "column": 0
            }
          ],
          "note": "Nehmen і sprechen змінюють голосний у du: Nimm, Sprich."
        }
      },
      {
        "title": "Порядок слів",
        "detail": "Як і в Sie, дієслово стоїть першим. Займенник у давальному відмінку стоїть перед іменником у знахідному. Doch і nicht працюють так само, як у Sie.",
        "formula": "Gib mir das Buch. · Komm doch herein. · Lauf nicht so schnell.",
        "visual": {
          "structure": shared_23
        }
      },
      {
        "title": "Дієслово завжди на першому місці",
        "detail": "У імперативі дієслово стоїть першим. Підмет du не пишемо, тому речення починається з дієслова, а займенник і доповнення йдуть після нього.",
        "table": {
          "columns": [
            {
              "label": "du-Imperativ"
            }
          ],
          "rows": [
            {
              "label": "machen",
              "cells": [
                "Mach"
              ]
            },
            {
              "label": "warten",
              "cells": [
                "Warte"
              ]
            },
            {
              "label": "telefonieren",
              "cells": [
                "Telefonier"
              ]
            },
            {
              "label": "geben",
              "cells": [
                "Gib"
              ]
            },
            {
              "label": "fahren",
              "cells": [
                "Fahr"
              ]
            }
          ],
          "note": "Telefonieren має -ier: telefonier або telefoniere."
        }
      }
    ]
  },
  "id": "imperativ-du",
  "catalog": {"title":"Імператив: du і ihr","germanTitle":"Der Imperativ: du und ihr","outcome":"Утворювати вказівки на du і ihr, включно з особливими формами sein, haben і werden, і вибирати форму за адресатом.","className":"Граматика","level":"A2"},
  cards,
  stages: [
    {
      "id": "imperativ-du-forms-learn",
      "title": "Форми du",
      "objective": "Прочитайте основи du-форм: без -e, з -e і зі зміною голосного.",
      "mode": "learn",
      "chapter": "Форми du",
      "phase": "Вивчення",
      "progressId": "imperativ-du-forms-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-du-komm-her",
        "imperativ-du-komm-kino",
        "imperativ-du-komm-frueh",
        "imperativ-du-warte-moment",
        "imperativ-du-warte-mich",
        "imperativ-du-warte-fertig",
        "imperativ-du-entschuldige-weg",
        "imperativ-du-entschuldige-spaet",
        "imperativ-du-entschuldige-fehler",
        "imperativ-du-nimm-bus",
        "imperativ-du-nimm-schirm",
        "imperativ-du-nimm-geschenk",
        "imperativ-du-lies-text",
        "imperativ-du-lies-buch",
        "imperativ-du-lies-nicht",
        "imperativ-du-sieh-mal",
        "imperativ-du-sieh-film",
        "imperativ-du-sieh-bild",
        "imperativ-du-fahr-langsam",
        "imperativ-du-fahr-vorsichtig",
        "imperativ-du-fahr-garage",
        "imperativ-du-lauf-schule",
        "imperativ-du-lauf-rasen",
        "imperativ-du-lauf-flur",
        "imperativ-du-schlaf-gut",
        "imperativ-du-schlaf-frueh",
        "imperativ-du-schlaf-weiter"
      ]),
    },
    {
      "id": "imperativ-du-forms-practice",
      "title": "Практика форм du",
      "objective": "Введіть du-форму за основою дієслова.",
      "mode": "input",
      "chapter": "Форми du",
      "phase": "Практика",
      "progressId": "imperativ-du-forms-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-du-komm-her",
        "imperativ-du-komm-kino",
        "imperativ-du-komm-frueh",
        "imperativ-du-warte-moment",
        "imperativ-du-warte-mich",
        "imperativ-du-warte-fertig",
        "imperativ-du-entschuldige-weg",
        "imperativ-du-entschuldige-spaet",
        "imperativ-du-entschuldige-fehler",
        "imperativ-du-nimm-bus",
        "imperativ-du-nimm-schirm",
        "imperativ-du-nimm-geschenk",
        "imperativ-du-lies-text",
        "imperativ-du-lies-buch",
        "imperativ-du-lies-nicht",
        "imperativ-du-sieh-mal",
        "imperativ-du-sieh-film",
        "imperativ-du-sieh-bild",
        "imperativ-du-fahr-langsam",
        "imperativ-du-fahr-vorsichtig",
        "imperativ-du-fahr-garage",
        "imperativ-du-lauf-schule",
        "imperativ-du-lauf-rasen",
        "imperativ-du-lauf-flur",
        "imperativ-du-schlaf-gut",
        "imperativ-du-schlaf-frueh",
        "imperativ-du-schlaf-weiter"
      ]),
    },
    {
      "id": "imperativ-du-special-learn",
      "title": "Особливі форми du",
      "objective": "Порівняйте sei, hab і werd з їхніми інфінітивами.",
      "mode": "learn",
      "chapter": "Особливі форми du",
      "phase": "Вивчення",
      "progressId": "imperativ-du-special-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-du-sei-ruhig",
        "imperativ-du-sei-puenktlich",
        "imperativ-du-sei-ehrlich",
        "imperativ-du-hab-angst",
        "imperativ-du-hab-tag",
        "imperativ-du-hab-geduld",
        "imperativ-du-werd-boese",
        "imperativ-du-werd-gesund",
        "imperativ-du-werd-erwachsen"
      ]),
    },
    {
      "id": "imperativ-du-special-practice",
      "title": "Практика особливих форм du",
      "objective": "Введіть du-форму sein, haben або werden.",
      "mode": "input",
      "chapter": "Особливі форми du",
      "phase": "Практика",
      "progressId": "imperativ-du-special-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-du-sei-ruhig",
        "imperativ-du-sei-puenktlich",
        "imperativ-du-sei-ehrlich",
        "imperativ-du-hab-angst",
        "imperativ-du-hab-tag",
        "imperativ-du-hab-geduld",
        "imperativ-du-werd-boese",
        "imperativ-du-werd-gesund",
        "imperativ-du-werd-erwachsen"
      ]),
    },
    {
      "id": "imperativ-ihr-learn",
      "title": "Форми ihr",
      "objective": "Порівняйте ihr-форму Präsens з імперативом без ihr.",
      "mode": "learn",
      "chapter": "Форма ihr",
      "phase": "Вивчення",
      "progressId": "imperativ-ihr-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-ihr-wartet-hier",
        "imperativ-ihr-wartet-moment",
        "imperativ-ihr-wartet-bus",
        "imperativ-ihr-nehmt-kuchen",
        "imperativ-ihr-nehmt-platz",
        "imperativ-ihr-nehmt-buecher",
        "imperativ-ihr-seid-leise",
        "imperativ-ihr-seid-puenktlich",
        "imperativ-ihr-seid-vorsichtig",
        "imperativ-ihr-habt-angst",
        "imperativ-ihr-habt-geduld",
        "imperativ-ihr-habt-spass",
        "imperativ-ihr-werdet-laut",
        "imperativ-ihr-werdet-fertig",
        "imperativ-ihr-werdet-erwachsen",
        "imperativ-ihr-macht-aufgabe",
        "imperativ-ihr-macht-fenster",
        "imperativ-ihr-macht-laerm",
        "imperativ-ihr-raeumt-zimmer",
        "imperativ-ihr-raeumt-sachen",
        "imperativ-ihr-raeumt-tisch"
      ]),
    },
    {
      "id": "imperativ-ihr-practice",
      "title": "Практика форм ihr",
      "objective": "Введіть ihr-форму за контекстом.",
      "mode": "input",
      "chapter": "Форма ihr",
      "phase": "Практика",
      "progressId": "imperativ-ihr-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-ihr-wartet-hier",
        "imperativ-ihr-wartet-moment",
        "imperativ-ihr-wartet-bus",
        "imperativ-ihr-nehmt-kuchen",
        "imperativ-ihr-nehmt-platz",
        "imperativ-ihr-nehmt-buecher",
        "imperativ-ihr-seid-leise",
        "imperativ-ihr-seid-puenktlich",
        "imperativ-ihr-seid-vorsichtig",
        "imperativ-ihr-habt-angst",
        "imperativ-ihr-habt-geduld",
        "imperativ-ihr-habt-spass",
        "imperativ-ihr-werdet-laut",
        "imperativ-ihr-werdet-fertig",
        "imperativ-ihr-werdet-erwachsen",
        "imperativ-ihr-macht-aufgabe",
        "imperativ-ihr-macht-fenster",
        "imperativ-ihr-macht-laerm",
        "imperativ-ihr-raeumt-zimmer",
        "imperativ-ihr-raeumt-sachen",
        "imperativ-ihr-raeumt-tisch"
      ]),
    },
    {
      "id": "imperativ-anrede-learn",
      "title": "Звернення і форма",
      "objective": "Порівняйте du, ihr і Sie для одного дієслова.",
      "mode": "learn",
      "chapter": "Звернення",
      "phase": "Вивчення",
      "progressId": "imperativ-anrede-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-anrede-helfen-du",
        "imperativ-anrede-helfen-ihr",
        "imperativ-anrede-helfen-sie",
        "imperativ-anrede-kommen-du",
        "imperativ-anrede-kommen-ihr",
        "imperativ-anrede-kommen-sie",
        "imperativ-anrede-warten-du",
        "imperativ-anrede-warten-ihr",
        "imperativ-anrede-warten-sie",
        "imperativ-anrede-sprechen-du",
        "imperativ-anrede-sprechen-ihr",
        "imperativ-anrede-sprechen-sie",
        "imperativ-anrede-nehmen-du",
        "imperativ-anrede-nehmen-ihr",
        "imperativ-anrede-nehmen-sie"
      ]),
    },
    {
      "id": "imperativ-anrede-practice",
      "title": "Практика звернення",
      "objective": "Оберіть форму за тим, до кого звертаються.",
      "mode": "input",
      "chapter": "Звернення",
      "phase": "Практика",
      "progressId": "imperativ-anrede-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-anrede-helfen-du",
        "imperativ-anrede-helfen-ihr",
        "imperativ-anrede-helfen-sie",
        "imperativ-anrede-kommen-du",
        "imperativ-anrede-kommen-ihr",
        "imperativ-anrede-kommen-sie",
        "imperativ-anrede-warten-du",
        "imperativ-anrede-warten-ihr",
        "imperativ-anrede-warten-sie",
        "imperativ-anrede-sprechen-du",
        "imperativ-anrede-sprechen-ihr",
        "imperativ-anrede-sprechen-sie",
        "imperativ-anrede-nehmen-du",
        "imperativ-anrede-nehmen-ihr",
        "imperativ-anrede-nehmen-sie"
      ]),
    },
    {
      "id": "imperativ-du-position-learn",
      "title": "Дієслово на першому місці",
      "objective": "Прочитайте, як імператив ставить дієслово на перше місце: Gib mir das Salz.",
      "mode": "learn",
      "chapter": "Позиція I",
      "phase": "Вивчення",
      "progressId": "imperativ-du-position-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-du-gib-salz",
        "imperativ-du-gib-stift",
        "imperativ-du-gib-zeit",
        "imperativ-du-mach-licht",
        "imperativ-du-mach-zimmer",
        "imperativ-du-mach-laerm",
        "imperativ-du-telefonier-abend",
        "imperativ-du-telefonier-oma",
        "imperativ-du-telefonier-nicht"
      ]),
    },
    {
      "id": "imperativ-du-position-practice",
      "title": "Практика позиції I",
      "objective": "Введіть du-форму дієслова, яка стоїть на першому місці речення.",
      "mode": "input",
      "chapter": "Позиція I",
      "phase": "Практика",
      "progressId": "imperativ-du-position-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-du-gib-salz",
        "imperativ-du-gib-stift",
        "imperativ-du-gib-zeit",
        "imperativ-du-mach-licht",
        "imperativ-du-mach-zimmer",
        "imperativ-du-mach-laerm",
        "imperativ-du-telefonier-abend",
        "imperativ-du-telefonier-oma",
        "imperativ-du-telefonier-nicht"
      ]),
    },
    {
      "id": "imperativ-du-order-learn",
      "title": "Порядок слів у du і ihr",
      "objective": "Порівняйте дієслово на першому місці з doch, nicht, префіксом і займенником.",
      "mode": "learn",
      "chapter": "Порядок слів",
      "phase": "Вивчення",
      "progressId": "imperativ-du-order-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-du-order-komm",
        "imperativ-du-order-warte",
        "imperativ-du-order-sag",
        "imperativ-du-order-doch-herein",
        "imperativ-du-order-doch-essen",
        "imperativ-du-order-doch-hausaufgaben",
        "imperativ-du-order-nicht-laufen",
        "imperativ-du-order-nicht-essen",
        "imperativ-du-order-nicht-vergiss",
        "imperativ-du-order-nimm",
        "imperativ-du-order-mach",
        "imperativ-du-order-ruf",
        "imperativ-du-order-gib",
        "imperativ-du-order-zeig",
        "imperativ-du-order-erklaer",
        "imperativ-ihr-order-wartet",
        "imperativ-ihr-order-seid",
        "imperativ-ihr-order-nehmt"
      ]),
    },
    {
      "id": "imperativ-du-order-practice",
      "title": "Речення з du і ihr",
      "objective": "Складіть речення з фрагментів, починаючи з указаного слова.",
      "mode": "input",
      "chapter": "Порядок слів",
      "phase": "Практика",
      "progressId": "imperativ-du-order-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-du-order-komm",
        "imperativ-du-order-warte",
        "imperativ-du-order-sag",
        "imperativ-du-order-doch-herein",
        "imperativ-du-order-doch-essen",
        "imperativ-du-order-doch-hausaufgaben",
        "imperativ-du-order-nicht-laufen",
        "imperativ-du-order-nicht-essen",
        "imperativ-du-order-nicht-vergiss",
        "imperativ-du-order-nimm",
        "imperativ-du-order-mach",
        "imperativ-du-order-ruf",
        "imperativ-du-order-gib",
        "imperativ-du-order-zeig",
        "imperativ-du-order-erklaer",
        "imperativ-ihr-order-wartet",
        "imperativ-ihr-order-seid",
        "imperativ-ihr-order-nehmt"
      ]),
    },
  ],
};
