import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"word","accepted":["soll"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = [{"label":"ich"},{"label":"du"},{"label":"er/sie/es"},{"label":"wir"},{"label":"ihr"},{"label":"sie/Sie"}];
const shared_2 = [{"stem":"soll","ending":""},{"stem":"soll","ending":"st"},{"stem":"soll","ending":""},{"stem":"soll","ending":"en"},{"stem":"soll","ending":"t"},{"stem":"soll","ending":"en"}];
const shared_3 = {"label":"Präs.","title":"Präsens","cells":shared_2};
const shared_4 = [shared_3];
const shared_5 = {"title":"sollen · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":0}};
const shared_6 = {"mode":"text","scope":"word","accepted":["sollst"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"title":"sollen · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":1}};
const shared_8 = {"title":"sollen · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":2}};
const shared_9 = {"mode":"text","scope":"word","accepted":["sollen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"title":"sollen · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":3}};
const shared_11 = {"mode":"text","scope":"word","accepted":["sollt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_12 = {"title":"sollen · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":4}};
const shared_13 = {"title":"sollen · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":5}};
const shared_14 = [{"role":"first","text":"Du"},{"role":"verb","text":"sollst"},{"role":"middle","text":"das Licht"},{"role":"end","text":"ausschalten"}];
const shared_15 = [shared_14];
const shared_16 = {"mode":"text","scope":"word","accepted":["kann"],"caseSensitive":false,"punctuationSensitive":false};
const shared_17 = {"mode":"text","scope":"word","accepted":["mag"],"caseSensitive":false,"punctuationSensitive":false};
const shared_18 = {"mode":"text","scope":"word","accepted":["will"],"caseSensitive":false,"punctuationSensitive":false};
const shared_19 = ["sollen-ich-schlafen","sollen-ich-anrufen","sollen-ich-machen","sollen-du-trinken","sollen-du-licht","sollen-du-handy","sollen-er-helfen","sollen-sie-singular-warten","sollen-kind-schlafen","sollen-wir-wasser","sollen-wir-gehen","sollen-wir-fragen","sollen-ihr-warten","sollen-ihr-leise","sollen-ihr-kommen","sollen-kinder-spielen","sollen-schueler-kommen","sollen-sie-warten"];
const shared_20 = ["sollen-auftrag-arzt","sollen-auftrag-mutter","sollen-auftrag-lehrer","sollen-regel-helm","sollen-regel-rot","sollen-regel-handy","sollen-rat-anziehen","sollen-rat-machen","sollen-rat-anrufen","sollen-angebot-helfen","sollen-angebot-absagen","sollen-angebot-fenster","sollen-bericht-essen","sollen-bericht-wetter","sollen-bericht-film"];
const shared_21 = ["sollen-order-statement-licht","sollen-order-statement-wasser","sollen-order-statement-handy","sollen-order-inversion-jetzt","sollen-order-inversion-morgen","sollen-order-inversion-heute","sollen-order-question-helfen","sollen-order-question-gehen","sollen-order-question-fenster","sollen-order-w-was","sollen-order-w-wann","sollen-order-w-warum"];
const shared_22 = ["sollen-choice-doctor","sollen-choice-mother","sollen-choice-teacher","sollen-choice-swim","sollen-choice-guitar","sollen-choice-drive","sollen-choice-coffee","sollen-choice-music","sollen-choice-spinach","sollen-choice-cinema","sollen-choice-learn","sollen-choice-visit"];

const cards = [
  {"id":"sollen-ich-schlafen","targetId":"sollen-form-ich","type":"cloze","word":"ich soll","translation":"Я маю спати вісім годин.","promptText":"Ich ___ acht Stunden schlafen.","support":"Лікар радить мені висипатися.","example":"Ich soll acht Stunden schlafen.","exampleTranslation":"Я маю спати вісім годин.","explanation":"Для ich форма sollen — soll без закінчення.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"soll","ending":""},"paradigm":shared_5},
  {"id":"sollen-ich-anrufen","targetId":"sollen-form-ich","type":"cloze","word":"ich soll","translation":"Мені зателефонувати тобі завтра?","promptText":"___ ich dich morgen anrufen?","support":"Я запитую, чи цього від мене очікують.","example":"Soll ich dich morgen anrufen?","exampleTranslation":"Мені зателефонувати тобі завтра?","explanation":"Для ich форма sollen — soll без закінчення.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"soll","ending":""},"paradigm":shared_5},
  {"id":"sollen-ich-machen","targetId":"sollen-form-ich","type":"cloze","word":"ich soll","translation":"Що мені зараз робити?","promptText":"Was ___ ich jetzt machen?","support":"Я запитую поради.","example":"Was soll ich jetzt machen?","exampleTranslation":"Що мені зараз робити?","explanation":"Для ich форма sollen — soll без закінчення.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"soll","ending":""},"paradigm":shared_5},
  {"id":"sollen-du-trinken","targetId":"sollen-form-du","type":"cloze","word":"du sollst","translation":"Ти маєш пити більше води.","promptText":"Du ___ mehr Wasser trinken.","support":"Це порада лікаря.","example":"Du sollst mehr Wasser trinken.","exampleTranslation":"Ти маєш пити більше води.","explanation":"Для du до soll додаємо -st: sollst.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_6,"answerParts":{"stem":"soll","ending":"st"},"paradigm":shared_7},
  {"id":"sollen-du-licht","targetId":"sollen-form-du","type":"cloze","word":"du sollst","translation":"Ти маєш вимкнути світло.","promptText":"Du ___ das Licht ausschalten.","support":"Тобі передали прохання.","example":"Du sollst das Licht ausschalten.","exampleTranslation":"Ти маєш вимкнути світло.","explanation":"Для du до soll додаємо -st: sollst.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_6,"answerParts":{"stem":"soll","ending":"st"},"paradigm":shared_7},
  {"id":"sollen-du-handy","targetId":"sollen-form-du","type":"cloze","word":"du sollst","translation":"Тобі не слід гратися телефоном на курсі.","promptText":"Du ___ im Kurs nicht mit dem Handy spielen.","support":"Це правило курсу.","example":"Du sollst im Kurs nicht mit dem Handy spielen.","exampleTranslation":"Тобі не слід гратися телефоном на курсі.","explanation":"Для du до soll додаємо -st: sollst.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_6,"answerParts":{"stem":"soll","ending":"st"},"paradigm":shared_7},
  {"id":"sollen-er-helfen","targetId":"sollen-form-er","type":"cloze","word":"er/sie/es soll","translation":"Він має допомогти сестрі.","promptText":"Er ___ seiner Schwester helfen.","support":"Його про це попросили.","example":"Er soll seiner Schwester helfen.","exampleTranslation":"Він має допомогти сестрі.","explanation":"Для er, sie та es форма sollen — soll без закінчення.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"soll","ending":""},"paradigm":shared_8},
  {"id":"sollen-sie-singular-warten","targetId":"sollen-form-er","type":"cloze","word":"er/sie/es soll","translation":"Вона має тут зачекати.","promptText":"Sie ___ hier warten.","support":"Йдеться про одну жінку.","example":"Sie soll hier warten.","exampleTranslation":"Вона має тут зачекати.","explanation":"Для er, sie та es форма sollen — soll без закінчення.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"soll","ending":""},"paradigm":shared_8},
  {"id":"sollen-kind-schlafen","targetId":"sollen-form-er","type":"cloze","word":"er/sie/es soll","translation":"Дитина має зараз спати.","promptText":"Das Kind ___ jetzt schlafen.","support":"Батьки так вирішили.","example":"Das Kind soll jetzt schlafen.","exampleTranslation":"Дитина має зараз спати.","explanation":"Для er, sie та es форма sollen — soll без закінчення.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"soll","ending":""},"paradigm":shared_8},
  {"id":"sollen-wir-wasser","targetId":"sollen-form-wir","type":"cloze","word":"wir sollen","translation":"Ми маємо пити більше води.","promptText":"Wir ___ mehr Wasser trinken.","support":"Лікар радить це нам.","example":"Wir sollen mehr Wasser trinken.","exampleTranslation":"Ми маємо пити більше води.","explanation":"Для wir форма збігається з інфінітивом: sollen.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"soll","ending":"en"},"paradigm":shared_10},
  {"id":"sollen-wir-gehen","targetId":"sollen-form-wir","type":"cloze","word":"wir sollen","translation":"Ми маємо зараз іти на вокзал.","promptText":"Wir ___ jetzt zum Bahnhof gehen.","support":"Нам це сказали.","example":"Wir sollen jetzt zum Bahnhof gehen.","exampleTranslation":"Ми маємо зараз іти на вокзал.","explanation":"Для wir форма збігається з інфінітивом: sollen.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"soll","ending":"en"},"paradigm":shared_10},
  {"id":"sollen-wir-fragen","targetId":"sollen-form-wir","type":"cloze","word":"wir sollen","translation":"Що нам запитати?","promptText":"Was ___ wir fragen?","support":"Ми просимо поради.","example":"Was sollen wir fragen?","exampleTranslation":"Що нам запитати?","explanation":"Для wir форма збігається з інфінітивом: sollen.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"soll","ending":"en"},"paradigm":shared_10},
  {"id":"sollen-ihr-warten","targetId":"sollen-form-ihr","type":"cloze","word":"ihr sollt","translation":"Ви маєте тут зачекати.","promptText":"Ihr ___ hier warten.","support":"Звернення до кількох знайомих.","example":"Ihr sollt hier warten.","exampleTranslation":"Ви маєте тут зачекати.","explanation":"Для ihr до soll додаємо -t: sollt.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"soll","ending":"t"},"paradigm":shared_12},
  {"id":"sollen-ihr-leise","targetId":"sollen-form-ihr","type":"cloze","word":"ihr sollt","translation":"Вам не слід говорити так голосно.","promptText":"Ihr ___ nicht so laut sprechen.","support":"Звернення до кількох знайомих.","example":"Ihr sollt nicht so laut sprechen.","exampleTranslation":"Вам не слід говорити так голосно.","explanation":"Для ihr до soll додаємо -t: sollt.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"soll","ending":"t"},"paradigm":shared_12},
  {"id":"sollen-ihr-kommen","targetId":"sollen-form-ihr","type":"cloze","word":"ihr sollt","translation":"Вам сказали прийти завтра?","promptText":"___ ihr morgen kommen?","support":"Звернення до кількох знайомих.","example":"Sollt ihr morgen kommen?","exampleTranslation":"Вам сказали прийти завтра?","explanation":"Для ihr до soll додаємо -t: sollt.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"soll","ending":"t"},"paradigm":shared_12},
  {"id":"sollen-kinder-spielen","targetId":"sollen-form-sie","type":"cloze","word":"sie/Sie sollen","translation":"Діти мають гратися надворі.","promptText":"Die Kinder ___ draußen spielen.","support":"Батьки так сказали.","example":"Die Kinder sollen draußen spielen.","exampleTranslation":"Діти мають гратися надворі.","explanation":"Для sie (вони) і ввічливого Sie форма — sollen.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"soll","ending":"en"},"paradigm":shared_13},
  {"id":"sollen-schueler-kommen","targetId":"sollen-form-sie","type":"cloze","word":"sie/Sie sollen","translation":"Учні мають приходити вчасно.","promptText":"Die Schüler ___ pünktlich kommen.","support":"Це правило школи.","example":"Die Schüler sollen pünktlich kommen.","exampleTranslation":"Учні мають приходити вчасно.","explanation":"Для sie (вони) і ввічливого Sie форма — sollen.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"soll","ending":"en"},"paradigm":shared_13},
  {"id":"sollen-sie-warten","targetId":"sollen-form-sie","type":"cloze","word":"sie/Sie sollen","translation":"Ви маєте, будь ласка, тут зачекати.","promptText":"Sie ___ bitte hier warten.","support":"Ввічливе звернення до однієї особи.","example":"Sie sollen bitte hier warten.","exampleTranslation":"Ви маєте, будь ласка, тут зачекати.","explanation":"Для sie (вони) і ввічливого Sie форма — sollen.","category":"SOLLEN · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"soll","ending":"en"},"paradigm":shared_13},
  {"id":"sollen-auftrag-arzt","targetId":"sollen-use-auftrag","type":"cloze","word":"sollst","translation":"Лікар каже, що ти маєш більше спати.","promptText":"Der Arzt sagt, du ___ mehr schlafen.","support":"Передай пораду лікаря за допомогою sollen.","example":"Der Arzt sagt, du sollst mehr schlafen.","exampleTranslation":"Лікар каже, що ти маєш більше спати.","explanation":"Sollen передає прохання чи пораду іншої особи; для du — sollst.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"sollen-auftrag-mutter","targetId":"sollen-use-auftrag","type":"cloze","word":"sollst","translation":"Мама каже, що ти маєш їй зателефонувати.","promptText":"Mama sagt, du ___ sie anrufen.","support":"Передай прохання мами за допомогою sollen.","example":"Mama sagt, du sollst sie anrufen.","exampleTranslation":"Мама каже, що ти маєш їй зателефонувати.","explanation":"Sollen передає прохання чи пораду іншої особи; для du — sollst.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"sollen-auftrag-lehrer","targetId":"sollen-use-auftrag","type":"cloze","word":"sollst","translation":"Учитель каже, що ти маєш виконати завдання.","promptText":"Der Lehrer sagt, du ___ die Aufgabe machen.","support":"Передай слова вчителя за допомогою sollen.","example":"Der Lehrer sagt, du sollst die Aufgabe machen.","exampleTranslation":"Учитель каже, що ти маєш виконати завдання.","explanation":"Sollen передає прохання чи пораду іншої особи; для du — sollst.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"sollen-regel-helm","targetId":"sollen-use-regel","type":"cloze","word":"sollst","translation":"Тобі слід носити шолом під час їзди на велосипеді.","promptText":"Du ___ beim Radfahren einen Helm tragen.","support":"Вислови рекомендацію за допомогою sollen.","example":"Du sollst beim Radfahren einen Helm tragen.","exampleTranslation":"Тобі слід носити шолом під час їзди на велосипеді.","explanation":"Sollen може передавати правило або очікувану поведінку; du — sollst.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"sollen-regel-rot","targetId":"sollen-use-regel","type":"cloze","word":"sollst","translation":"На червоне світло слід чекати.","promptText":"Du ___ bei Rot warten.","support":"Передай правило за допомогою sollen.","example":"Du sollst bei Rot warten.","exampleTranslation":"На червоне світло слід чекати.","explanation":"Sollen може передавати правило або очікувану поведінку; du — sollst.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"sollen-regel-handy","targetId":"sollen-use-regel","type":"cloze","word":"sollst","translation":"Тобі не слід гратися телефоном на занятті.","promptText":"Du ___ im Unterricht nicht mit dem Handy spielen.","support":"Передай правило за допомогою sollen.","example":"Du sollst im Unterricht nicht mit dem Handy spielen.","exampleTranslation":"Тобі не слід гратися телефоном на занятті.","explanation":"Sollen може передавати правило або очікувану поведінку; du — sollst.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"sollen-rat-anziehen","targetId":"sollen-use-rat","type":"cloze","word":"soll","translation":"Що мені вдягнути?","promptText":"Was ___ ich anziehen?","support":"Попроси поради за допомогою sollen.","example":"Was soll ich anziehen?","exampleTranslation":"Що мені вдягнути?","explanation":"Soll ich …? і Was soll ich …? запитують, що від мене очікують або що мені робити.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-rat-machen","targetId":"sollen-use-rat","type":"cloze","word":"soll","translation":"Що мені зараз робити?","promptText":"Was ___ ich jetzt machen?","support":"Попроси поради за допомогою sollen.","example":"Was soll ich jetzt machen?","exampleTranslation":"Що мені зараз робити?","explanation":"Soll ich …? і Was soll ich …? запитують, що від мене очікують або що мені робити.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-rat-anrufen","targetId":"sollen-use-rat","type":"cloze","word":"soll","translation":"Коли мені зателефонувати сестрі?","promptText":"Wann ___ ich meine Schwester anrufen?","support":"Попроси поради за допомогою sollen.","example":"Wann soll ich meine Schwester anrufen?","exampleTranslation":"Коли мені зателефонувати сестрі?","explanation":"Soll ich …? і Was soll ich …? запитують, що від мене очікують або що мені робити.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-angebot-helfen","targetId":"sollen-use-angebot","type":"cloze","word":"soll","translation":"Тобі допомогти?","promptText":"___ ich dir helfen?","support":"Запропонуй допомогу за допомогою sollen.","example":"Soll ich dir helfen?","exampleTranslation":"Тобі допомогти?","explanation":"Soll ich …? може запитувати, чи співрозмовник хоче, щоб я щось зробив або зробила.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-angebot-absagen","targetId":"sollen-use-angebot","type":"cloze","word":"soll","translation":"Мені скасувати зустріч?","promptText":"___ ich den Termin absagen?","support":"Запитай, чи від тебе цього хочуть, за допомогою sollen.","example":"Soll ich den Termin absagen?","exampleTranslation":"Мені скасувати зустріч?","explanation":"Soll ich …? може запитувати, чи співрозмовник хоче, щоб я щось зробив або зробила.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-angebot-fenster","targetId":"sollen-use-angebot","type":"cloze","word":"soll","translation":"Мені відчинити вікно?","promptText":"___ ich das Fenster öffnen?","support":"Запитай, чи від тебе цього хочуть, за допомогою sollen.","example":"Soll ich das Fenster öffnen?","exampleTranslation":"Мені відчинити вікно?","explanation":"Soll ich …? може запитувати, чи співрозмовник хоче, щоб я щось зробив або зробила.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-bericht-essen","targetId":"sollen-use-bericht","type":"cloze","word":"soll","translation":"Кажуть, що їжа там смачна.","promptText":"Das Essen dort ___ lecker sein.","support":"Передай неперевірені чужі слова за допомогою sollen.","example":"Das Essen dort soll lecker sein.","exampleTranslation":"Кажуть, що їжа там смачна.","explanation":"Sollen може передавати неперевірене повідомлення з чужих слів, а не припис.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-bericht-wetter","targetId":"sollen-use-bericht","type":"cloze","word":"soll","translation":"Кажуть, що завтра буде дощ.","promptText":"Morgen ___ es regnen.","support":"Передай почуте повідомлення за допомогою sollen.","example":"Morgen soll es regnen.","exampleTranslation":"Кажуть, що завтра буде дощ.","explanation":"Sollen може передавати неперевірене повідомлення з чужих слів, а не припис.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-bericht-film","targetId":"sollen-use-bericht","type":"cloze","word":"soll","translation":"Кажуть, що фільм дуже хороший.","promptText":"Der Film ___ sehr gut sein.","support":"Передай неперевірені чужі слова за допомогою sollen.","example":"Der Film soll sehr gut sein.","exampleTranslation":"Кажуть, що фільм дуже хороший.","explanation":"Sollen може передавати неперевірене повідомлення з чужих слів, а не припис.","category":"SOLLEN · GEBRAUCH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-order-statement-licht","targetId":"sollen-order-statement","type":"sentence-build","word":"Du sollst das Licht ausschalten.","translation":"Ти маєш вимкнути світло.","promptText":"ausschalten / das Licht / sollst / Du","support":"Ти маєш вимкнути світло. Почни з «Du».","example":"Du sollst das Licht ausschalten.","exampleTranslation":"Ти маєш вимкнути світло.","explanation":"У розповідному реченні sollen на другому місці, інфінітив у кінці.","structure":shared_15,"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Du sollst das Licht ausschalten."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-statement-wasser","targetId":"sollen-order-statement","type":"sentence-build","word":"Wir sollen mehr Wasser trinken.","translation":"Ми маємо пити більше води.","promptText":"trinken / mehr Wasser / sollen / Wir","support":"Ми маємо пити більше води. Почни з «Wir».","example":"Wir sollen mehr Wasser trinken.","exampleTranslation":"Ми маємо пити більше води.","explanation":"У розповідному реченні sollen на другому місці, інфінітив у кінці.","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"sollen"},{"role":"middle","text":"mehr Wasser"},{"role":"end","text":"trinken"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Wir sollen mehr Wasser trinken."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-statement-handy","targetId":"sollen-order-statement","type":"sentence-build","word":"Du sollst nicht mit dem Handy spielen.","translation":"Тобі не слід гратися телефоном.","promptText":"spielen / nicht mit dem Handy / sollst / Du","support":"Тобі не слід гратися телефоном. Почни з «Du».","example":"Du sollst nicht mit dem Handy spielen.","exampleTranslation":"Тобі не слід гратися телефоном.","explanation":"У розповідному реченні sollen на другому місці, інфінітив у кінці.","structure":[[{"role":"first","text":"Du"},{"role":"verb","text":"sollst"},{"role":"middle","text":"nicht mit dem Handy"},{"role":"end","text":"spielen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Du sollst nicht mit dem Handy spielen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-inversion-jetzt","targetId":"sollen-order-inversion","type":"sentence-build","word":"Jetzt sollst du schlafen.","translation":"Зараз ти маєш спати.","promptText":"schlafen / du / sollst / Jetzt","support":"Зараз ти маєш спати. Почни з «Jetzt».","example":"Jetzt sollst du schlafen.","exampleTranslation":"Зараз ти маєш спати.","explanation":"Обставина часу займає перше місце, форма sollen — друге, підмет стоїть після неї.","structure":[[{"role":"first","text":"Jetzt"},{"role":"verb","text":"sollst"},{"role":"middle","text":"du"},{"role":"end","text":"schlafen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Jetzt sollst du schlafen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-inversion-morgen","targetId":"sollen-order-inversion","type":"sentence-build","word":"Morgen soll ich meine Schwester anrufen.","translation":"Завтра я маю зателефонувати сестрі.","promptText":"anrufen / ich meine Schwester / soll / Morgen","support":"Завтра я маю зателефонувати сестрі. Почни з «Morgen».","example":"Morgen soll ich meine Schwester anrufen.","exampleTranslation":"Завтра я маю зателефонувати сестрі.","explanation":"Обставина часу займає перше місце, форма sollen — друге, підмет стоїть після неї.","structure":[[{"role":"first","text":"Morgen"},{"role":"verb","text":"soll"},{"role":"middle","text":"ich meine Schwester"},{"role":"end","text":"anrufen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Morgen soll ich meine Schwester anrufen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-inversion-heute","targetId":"sollen-order-inversion","type":"sentence-build","word":"Heute sollen wir zu Hause bleiben.","translation":"Сьогодні ми маємо залишитися вдома.","promptText":"bleiben / wir zu Hause / sollen / Heute","support":"Сьогодні ми маємо залишитися вдома. Почни з «Heute».","example":"Heute sollen wir zu Hause bleiben.","exampleTranslation":"Сьогодні ми маємо залишитися вдома.","explanation":"Обставина часу займає перше місце, форма sollen — друге, підмет стоїть після неї.","structure":[[{"role":"first","text":"Heute"},{"role":"verb","text":"sollen"},{"role":"middle","text":"wir zu Hause"},{"role":"end","text":"bleiben"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Heute sollen wir zu Hause bleiben."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-question-helfen","targetId":"sollen-order-question","type":"sentence-build","word":"Soll ich dir helfen?","translation":"Тобі допомогти?","promptText":"helfen / ich dir / Soll","support":"Тобі допомогти? Почни з «Soll».","example":"Soll ich dir helfen?","exampleTranslation":"Тобі допомогти?","explanation":"У запитанні без питального слова форма sollen стоїть першою, інфінітив — у кінці.","structure":[[{"role":"verb","text":"Soll"},{"role":"middle","text":"ich dir"},{"role":"end","text":"helfen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Soll ich dir helfen?"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-question-gehen","targetId":"sollen-order-question","type":"sentence-build","word":"Sollen wir zum Bahnhof gehen?","translation":"Нам іти на вокзал?","promptText":"gehen / wir zum Bahnhof / Sollen","support":"Нам іти на вокзал? Почни з «Sollen».","example":"Sollen wir zum Bahnhof gehen?","exampleTranslation":"Нам іти на вокзал?","explanation":"У запитанні без питального слова форма sollen стоїть першою, інфінітив — у кінці.","structure":[[{"role":"verb","text":"Sollen"},{"role":"middle","text":"wir zum Bahnhof"},{"role":"end","text":"gehen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Sollen wir zum Bahnhof gehen?"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-question-fenster","targetId":"sollen-order-question","type":"sentence-build","word":"Soll ich das Fenster öffnen?","translation":"Мені відчинити вікно?","promptText":"öffnen / ich das Fenster / Soll","support":"Мені відчинити вікно? Почни з «Soll».","example":"Soll ich das Fenster öffnen?","exampleTranslation":"Мені відчинити вікно?","explanation":"У запитанні без питального слова форма sollen стоїть першою, інфінітив — у кінці.","structure":[[{"role":"verb","text":"Soll"},{"role":"middle","text":"ich das Fenster"},{"role":"end","text":"öffnen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Soll ich das Fenster öffnen?"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-w-was","targetId":"sollen-order-w-question","type":"sentence-build","word":"Was soll ich machen?","translation":"Що мені робити?","promptText":"machen / ich / soll / Was","support":"Що мені робити? Почни з «Was».","example":"Was soll ich machen?","exampleTranslation":"Що мені робити?","explanation":"Питальне слово стоїть першим, форма sollen — другою, інфінітив — у кінці.","structure":[[{"role":"first","text":"Was"},{"role":"verb","text":"soll"},{"role":"middle","text":"ich"},{"role":"end","text":"machen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Was soll ich machen?"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-w-wann","targetId":"sollen-order-w-question","type":"sentence-build","word":"Wann soll ich meine Schwester anrufen?","translation":"Коли мені зателефонувати сестрі?","promptText":"anrufen / ich meine Schwester / soll / Wann","support":"Коли мені зателефонувати сестрі? Почни з «Wann».","example":"Wann soll ich meine Schwester anrufen?","exampleTranslation":"Коли мені зателефонувати сестрі?","explanation":"Питальне слово стоїть першим, форма sollen — другою, інфінітив — у кінці.","structure":[[{"role":"first","text":"Wann"},{"role":"verb","text":"soll"},{"role":"middle","text":"ich meine Schwester"},{"role":"end","text":"anrufen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Wann soll ich meine Schwester anrufen?"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-order-w-warum","targetId":"sollen-order-w-question","type":"sentence-build","word":"Warum soll ich diese Aufgabe machen?","translation":"Чому я маю виконати це завдання?","promptText":"machen / ich diese Aufgabe / soll / Warum","support":"Чому я маю виконати це завдання? Почни з «Warum».","example":"Warum soll ich diese Aufgabe machen?","exampleTranslation":"Чому я маю виконати це завдання?","explanation":"Питальне слово стоїть першим, форма sollen — другою, інфінітив — у кінці.","structure":[[{"role":"first","text":"Warum"},{"role":"verb","text":"soll"},{"role":"middle","text":"ich diese Aufgabe"},{"role":"end","text":"machen"}]],"category":"SOLLEN · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Warum soll ich diese Aufgabe machen?"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"sollen-choice-doctor","targetId":"sollen-choice-sollen","type":"cloze","word":"soll","translation":"Лікар каже: я маю більше спати.","promptText":"Der Arzt sagt: Ich ___ mehr schlafen.","support":"Обери з können, mögen, wollen, sollen: передай пораду лікаря.","example":"Der Arzt sagt: Ich soll mehr schlafen.","exampleTranslation":"Лікар каже: я маю більше спати.","explanation":"Чужа порада або прохання: sollen; з ich — soll.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-choice-mother","targetId":"sollen-choice-sollen","type":"cloze","word":"soll","translation":"Мама каже: я маю їй зателефонувати.","promptText":"Mama sagt: Ich ___ sie anrufen.","support":"Обери з können, mögen, wollen, sollen: передай прохання мами.","example":"Mama sagt: Ich soll sie anrufen.","exampleTranslation":"Мама каже: я маю їй зателефонувати.","explanation":"Чужа порада або прохання: sollen; з ich — soll.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-choice-teacher","targetId":"sollen-choice-sollen","type":"cloze","word":"soll","translation":"Учитель каже: я маю виконати завдання.","promptText":"Der Lehrer sagt: Ich ___ die Aufgabe machen.","support":"Обери з können, mögen, wollen, sollen: передай слова вчителя.","example":"Der Lehrer sagt: Ich soll die Aufgabe machen.","exampleTranslation":"Учитель каже: я маю виконати завдання.","explanation":"Чужа порада або прохання: sollen; з ich — soll.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_0},
  {"id":"sollen-choice-swim","targetId":"sollen-choice-koennen","type":"cloze","word":"kann","translation":"Я вмію добре плавати.","promptText":"Ich ___ gut schwimmen.","support":"Обери з können, mögen, wollen, sollen: ідеться про вміння.","example":"Ich kann gut schwimmen.","exampleTranslation":"Я вмію добре плавати.","explanation":"Können виражає вміння або можливість; з ich — kann.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_16},
  {"id":"sollen-choice-guitar","targetId":"sollen-choice-koennen","type":"cloze","word":"kann","translation":"Я вмію грати на гітарі.","promptText":"Ich ___ Gitarre spielen.","support":"Обери з können, mögen, wollen, sollen: ідеться про вміння.","example":"Ich kann Gitarre spielen.","exampleTranslation":"Я вмію грати на гітарі.","explanation":"Können виражає вміння або можливість; з ich — kann.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_16},
  {"id":"sollen-choice-drive","targetId":"sollen-choice-koennen","type":"cloze","word":"kann","translation":"Я сьогодні не можу прийти.","promptText":"Ich ___ heute nicht kommen.","support":"Обери з können, mögen, wollen, sollen: ідеться про неможливість.","example":"Ich kann heute nicht kommen.","exampleTranslation":"Я сьогодні не можу прийти.","explanation":"Können виражає вміння або можливість; з ich — kann.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_16},
  {"id":"sollen-choice-coffee","targetId":"sollen-choice-moegen","type":"cloze","word":"mag","translation":"Мені подобається кава.","promptText":"Ich ___ Kaffee.","support":"Обери з können, mögen, wollen, sollen: ідеться про вподобання.","example":"Ich mag Kaffee.","exampleTranslation":"Мені подобається кава.","explanation":"Mögen виражає вподобання; з ich — mag.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_17},
  {"id":"sollen-choice-music","targetId":"sollen-choice-moegen","type":"cloze","word":"mag","translation":"Мені подобається ця музика.","promptText":"Ich ___ diese Musik.","support":"Обери з können, mögen, wollen, sollen: ідеться про вподобання.","example":"Ich mag diese Musik.","exampleTranslation":"Мені подобається ця музика.","explanation":"Mögen виражає вподобання; з ich — mag.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_17},
  {"id":"sollen-choice-spinach","targetId":"sollen-choice-moegen","type":"cloze","word":"mag","translation":"Я не люблю шпинат.","promptText":"Ich ___ keinen Spinat.","support":"Обери з können, mögen, wollen, sollen: ідеться про вподобання.","example":"Ich mag keinen Spinat.","exampleTranslation":"Я не люблю шпинат.","explanation":"Mögen виражає вподобання; з ich — mag.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_17},
  {"id":"sollen-choice-cinema","targetId":"sollen-choice-wollen","type":"cloze","word":"will","translation":"Я хочу піти в кіно.","promptText":"Ich ___ ins Kino gehen.","support":"Обери з können, mögen, wollen, sollen: ідеться про власний намір.","example":"Ich will ins Kino gehen.","exampleTranslation":"Я хочу піти в кіно.","explanation":"Wollen виражає власне бажання або намір; з ich — will.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_18},
  {"id":"sollen-choice-learn","targetId":"sollen-choice-wollen","type":"cloze","word":"will","translation":"Я хочу вивчати німецьку.","promptText":"Ich ___ Deutsch lernen.","support":"Обери з können, mögen, wollen, sollen: ідеться про власний намір.","example":"Ich will Deutsch lernen.","exampleTranslation":"Я хочу вивчати німецьку.","explanation":"Wollen виражає власне бажання або намір; з ich — will.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_18},
  {"id":"sollen-choice-visit","targetId":"sollen-choice-wollen","type":"cloze","word":"will","translation":"Я хочу відвідати друзів.","promptText":"Ich ___ meine Freunde besuchen.","support":"Обери з können, mögen, wollen, sollen: ідеться про власний намір.","example":"Ich will meine Freunde besuchen.","exampleTranslation":"Я хочу відвідати друзів.","explanation":"Wollen виражає власне бажання або намір; з ich — will.","category":"MODALVERBEN · VERGLEICH","practiceVariants":false,"response":shared_18}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Модальне дієслово sollen",
  "label": "Модальне дієслово sollen",
  "badge": "soll",
  "tip": "Передавайте прохання, поради й повідомлення інших людей за допомогою sollen.",
  "guide": {
    "title": "Модальне дієслово sollen",
    "intro": "Спершу можна повторити урок «Модальні дієслова». Sollen допомагає передати, чого очікує інша людина, запитати поради або переказати почуте.",
    "rules": [
      {
        "title": "Форми теперішнього часу",
        "detail": "Ich і er/sie/es мають однакову форму без закінчення. Голосний основи не змінюється.",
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
                "ich soll",
                "wir sollen"
              ]
            },
            {
              "label": "2-га особа",
              "cells": [
                "du sollst",
                "ihr sollt"
              ]
            },
            {
              "label": "3-тя особа",
              "cells": [
                "er/sie/es soll",
                "sie/Sie sollen"
              ]
            }
          ],
          "highlights": [
            {
              "row": 0,
              "column": 0
            },
            {
              "row": 2,
              "column": 0
            }
          ],
          "note": "Ich і er/sie/es мають однакову форму soll."
        }
      },
      {
        "title": "Чуже прохання, порада або правило",
        "detail": "Sollen часто передає те, чого хтось очікує або радить: Der Arzt sagt, du sollst mehr schlafen. Можна також передати правило: Du sollst bei Rot warten."
      },
      {
        "title": "Запитайте або запропонуйте допомогу",
        "detail": "Was soll ich machen? — «Що мені робити?» Soll ich dir helfen? — «Тобі допомогти?»"
      },
      {
        "title": "Неперевірене повідомлення",
        "detail": "Sollen може передавати чужі слова без підтвердження: Das Essen soll lecker sein — «Кажуть, їжа смачна». Це не наказ."
      },
      {
        "title": "Sollen і müssen",
        "detail": "Sollen часто вказує на чуже очікування; müssen — на необхідність. Вони можуть перекладатися схоже, але не завжди взаємозамінні."
      },
      {
        "title": "Порядок слів",
        "detail": "У розповідному реченні відмінювана форма стоїть другою, а інфінітив у кінці. У запитанні без W-слова вона стоїть першою.",
        "formula": "Du sollst das Licht ausschalten.",
        "visual": {
          "structure": shared_15
        }
      },
      {
        "title": "Sollte — не форма Präsens",
        "detail": "Sollte або solltet може виражати м’якшу пораду чи минулий обов’язок — значення залежить від контексту. Минулі форми модальних дієслів є в уроці «Минулий час · A2»."
      }
    ]
  },
  "id": "sollen",
  "catalog": {"title":"Модальне дієслово sollen","germanTitle":"Das Modalverb sollen","outcome":"Передавати прохання й приписи, запитувати поради та розрізняти sollen і інші модальні дієслова.","className":"Граматика","level":"A1"},
  cards,
  stages: [
    {
      "id": "sollen-forms-learn",
      "title": "Форми sollen",
      "objective": "Вивчіть шість форм теперішнього часу в коротких реченнях.",
      "mode": "learn",
      "chapter": "Форми sollen",
      "phase": "Вивчення",
      "progressId": "sollen-forms-learn",
      cards: selectCards(cardsByKey, [
        "sollen-ich-schlafen",
        "sollen-ich-anrufen",
        "sollen-ich-machen",
        "sollen-du-trinken",
        "sollen-du-licht",
        "sollen-du-handy",
        "sollen-er-helfen",
        "sollen-sie-singular-warten",
        "sollen-kind-schlafen",
        "sollen-wir-wasser",
        "sollen-wir-gehen",
        "sollen-wir-fragen",
        "sollen-ihr-warten",
        "sollen-ihr-leise",
        "sollen-ihr-kommen",
        "sollen-kinder-spielen",
        "sollen-schueler-kommen",
        "sollen-sie-warten"
      ]),
    },
    {
      "id": "sollen-forms-practice",
      "title": "Практика форм sollen",
      "objective": "Введіть одну форму sollen за підметом.",
      "mode": "input",
      "chapter": "Форми sollen",
      "phase": "Практика",
      "progressId": "sollen-forms-practice",
      cards: selectCards(cardsByKey, [
        "sollen-ich-schlafen",
        "sollen-ich-anrufen",
        "sollen-ich-machen",
        "sollen-du-trinken",
        "sollen-du-licht",
        "sollen-du-handy",
        "sollen-er-helfen",
        "sollen-sie-singular-warten",
        "sollen-kind-schlafen",
        "sollen-wir-wasser",
        "sollen-wir-gehen",
        "sollen-wir-fragen",
        "sollen-ihr-warten",
        "sollen-ihr-leise",
        "sollen-ihr-kommen",
        "sollen-kinder-spielen",
        "sollen-schueler-kommen",
        "sollen-sie-warten"
      ]),
    },
    {
      "id": "sollen-uses-learn",
      "title": "Значення sollen",
      "objective": "Порівняйте прохання, правила, запитання та неперевірені повідомлення.",
      "mode": "learn",
      "chapter": "Як уживати sollen",
      "phase": "Вивчення",
      "progressId": "sollen-uses-learn",
      cards: selectCards(cardsByKey, [
        "sollen-auftrag-arzt",
        "sollen-auftrag-mutter",
        "sollen-auftrag-lehrer",
        "sollen-regel-helm",
        "sollen-regel-rot",
        "sollen-regel-handy",
        "sollen-rat-anziehen",
        "sollen-rat-machen",
        "sollen-rat-anrufen",
        "sollen-angebot-helfen",
        "sollen-angebot-absagen",
        "sollen-angebot-fenster",
        "sollen-bericht-essen",
        "sollen-bericht-wetter",
        "sollen-bericht-film"
      ]),
    },
    {
      "id": "sollen-uses-practice",
      "title": "Практика значень sollen",
      "objective": "Доповніть речення за ситуацією.",
      "mode": "input",
      "chapter": "Як уживати sollen",
      "phase": "Практика",
      "progressId": "sollen-uses-practice",
      cards: selectCards(cardsByKey, [
        "sollen-auftrag-arzt",
        "sollen-auftrag-mutter",
        "sollen-auftrag-lehrer",
        "sollen-regel-helm",
        "sollen-regel-rot",
        "sollen-regel-handy",
        "sollen-rat-anziehen",
        "sollen-rat-machen",
        "sollen-rat-anrufen",
        "sollen-angebot-helfen",
        "sollen-angebot-absagen",
        "sollen-angebot-fenster",
        "sollen-bericht-essen",
        "sollen-bericht-wetter",
        "sollen-bericht-film"
      ]),
    },
    {
      "id": "sollen-order-learn",
      "title": "Порядок слів із sollen",
      "objective": "Порівняйте розповідні речення та запитання.",
      "mode": "learn",
      "chapter": "Порядок слів",
      "phase": "Вивчення",
      "progressId": "sollen-order-learn",
      cards: selectCards(cardsByKey, [
        "sollen-order-statement-licht",
        "sollen-order-statement-wasser",
        "sollen-order-statement-handy",
        "sollen-order-inversion-jetzt",
        "sollen-order-inversion-morgen",
        "sollen-order-inversion-heute",
        "sollen-order-question-helfen",
        "sollen-order-question-gehen",
        "sollen-order-question-fenster",
        "sollen-order-w-was",
        "sollen-order-w-wann",
        "sollen-order-w-warum"
      ]),
    },
    {
      "id": "sollen-order-practice",
      "title": "Речення із sollen",
      "objective": "Складіть ціле речення з фрагментів, починаючи з указаного слова.",
      "mode": "input",
      "chapter": "Порядок слів",
      "phase": "Практика",
      "progressId": "sollen-order-practice",
      cards: selectCards(cardsByKey, [
        "sollen-order-statement-licht",
        "sollen-order-statement-wasser",
        "sollen-order-statement-handy",
        "sollen-order-inversion-jetzt",
        "sollen-order-inversion-morgen",
        "sollen-order-inversion-heute",
        "sollen-order-question-helfen",
        "sollen-order-question-gehen",
        "sollen-order-question-fenster",
        "sollen-order-w-was",
        "sollen-order-w-wann",
        "sollen-order-w-warum"
      ]),
    },
    {
      "id": "sollen-choice-learn",
      "title": "Порівняння модальних дієслів",
      "objective": "Порівняйте чужі прохання, вміння, вподобання й власні наміри.",
      "mode": "learn",
      "chapter": "Вибір модального дієслова",
      "phase": "Вивчення",
      "progressId": "sollen-choice-learn",
      cards: selectCards(cardsByKey, [
        "sollen-choice-doctor",
        "sollen-choice-mother",
        "sollen-choice-teacher",
        "sollen-choice-swim",
        "sollen-choice-guitar",
        "sollen-choice-drive",
        "sollen-choice-coffee",
        "sollen-choice-music",
        "sollen-choice-spinach",
        "sollen-choice-cinema",
        "sollen-choice-learn",
        "sollen-choice-visit"
      ]),
    },
    {
      "id": "sollen-choice-practice",
      "title": "Вибір модального дієслова",
      "objective": "За контекстом введіть потрібну форму одного з чотирьох дієслів.",
      "mode": "input",
      "chapter": "Вибір модального дієслова",
      "phase": "Практика",
      "progressId": "sollen-choice-practice",
      cards: selectCards(cardsByKey, [
        "sollen-choice-doctor",
        "sollen-choice-mother",
        "sollen-choice-teacher",
        "sollen-choice-swim",
        "sollen-choice-guitar",
        "sollen-choice-drive",
        "sollen-choice-coffee",
        "sollen-choice-music",
        "sollen-choice-spinach",
        "sollen-choice-cinema",
        "sollen-choice-learn",
        "sollen-choice-visit"
      ]),
    },
  ],
};
