import { selectCards } from "../shared.js";

const shared_0 = [{"label":"ich"},{"label":"du"},{"label":"er/sie/es"},{"label":"wir"},{"label":"ihr"},{"label":"sie/Sie"}];
const shared_1 = [{"stem":"hab","ending":"e"},{"stem":"ha","ending":"st"},{"stem":"ha","ending":"t"},{"stem":"hab","ending":"en"},{"stem":"hab","ending":"t"},{"stem":"hab","ending":"en"}];
const shared_2 = {"label":"Präs.","title":"Präsens","cells":shared_1};
const shared_3 = [shared_2];
const shared_4 = {"title":"haben · du, er/sie/es без b","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":0}};
const shared_5 = {"title":"haben · du, er/sie/es без b","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":1}};
const shared_6 = {"title":"haben · du, er/sie/es без b","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":2}};
const shared_7 = {"title":"haben · du, er/sie/es без b","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":3}};
const shared_8 = {"title":"haben · du, er/sie/es без b","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":4}};
const shared_9 = {"title":"haben · du, er/sie/es без b","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":5}};
const shared_10 = {"mode":"text","scope":"word","accepted":["haben"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = [{"stem":"bekomm","ending":"e"},{"stem":"bekomm","ending":"st"},{"stem":"bekomm","ending":"t"},{"stem":"bekomm","ending":"en"},{"stem":"bekomm","ending":"t"},{"stem":"bekomm","ending":"en"}];
const shared_12 = {"label":"Präs.","title":"Präsens","cells":shared_11};
const shared_13 = [shared_12];
const shared_14 = {"title":"bekommen","forms":true,"columns":shared_0,"rows":shared_13,"active":{"row":0,"column":0}};
const shared_15 = {"title":"bekommen","forms":true,"columns":shared_0,"rows":shared_13,"active":{"row":0,"column":1}};
const shared_16 = {"title":"bekommen","forms":true,"columns":shared_0,"rows":shared_13,"active":{"row":0,"column":2}};
const shared_17 = {"title":"bekommen","forms":true,"columns":shared_0,"rows":shared_13,"active":{"row":0,"column":3}};
const shared_18 = {"title":"bekommen","forms":true,"columns":shared_0,"rows":shared_13,"active":{"row":0,"column":4}};
const shared_19 = {"title":"bekommen","forms":true,"columns":shared_0,"rows":shared_13,"active":{"row":0,"column":5}};
const shared_20 = {"mode":"text","scope":"word","accepted":["bekommt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_21 = {"mode":"text","scope":"word","accepted":["bekommen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_22 = [{"stem":"brauch","ending":"e"},{"stem":"brauch","ending":"st"},{"stem":"brauch","ending":"t"},{"stem":"brauch","ending":"en"},{"stem":"brauch","ending":"t"},{"stem":"brauch","ending":"en"}];
const shared_23 = {"label":"Präs.","title":"Präsens","cells":shared_22};
const shared_24 = [shared_23];
const shared_25 = {"title":"brauchen","forms":true,"columns":shared_0,"rows":shared_24,"active":{"row":0,"column":0}};
const shared_26 = {"title":"brauchen","forms":true,"columns":shared_0,"rows":shared_24,"active":{"row":0,"column":1}};
const shared_27 = {"title":"brauchen","forms":true,"columns":shared_0,"rows":shared_24,"active":{"row":0,"column":2}};
const shared_28 = {"title":"brauchen","forms":true,"columns":shared_0,"rows":shared_24,"active":{"row":0,"column":3}};
const shared_29 = {"title":"brauchen","forms":true,"columns":shared_0,"rows":shared_24,"active":{"row":0,"column":4}};
const shared_30 = {"title":"brauchen","forms":true,"columns":shared_0,"rows":shared_24,"active":{"row":0,"column":5}};
const shared_31 = {"mode":"text","scope":"word","accepted":["braucht"],"caseSensitive":false,"punctuationSensitive":false};
const shared_32 = {"mode":"text","scope":"word","accepted":["brauchen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_33 = [{"stem":"hab","ending":"en"},{"stem":"bekomm","ending":"en"},{"stem":"brauch","ending":"en"}];

const cardsByKey = {
  "haben-learn:ich-habe:u30b1q:recall:us2jre": {"word":"ich habe","translation":"я маю / у мене є","category":"VERB · HABEN","example":"Ich habe heute Zeit.","exampleTranslation":"Я сьогодні маю час.","answerParts":{"stem":"hab","ending":"e"},"paradigm":shared_4,"id":"haben-learn:ich-habe:u30b1q:recall:us2jre","targetId":"haben-learn:ich-habe:u30b1q","type":"recall","promptText":"я маю / у мене є","response":{"mode":"text","scope":"phrase","accepted":["ich habe"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-learn:du-hast:n85qf1:recall:f3q2my": {"word":"du hast","translation":"ти маєш / у тебе є","category":"VERB · HABEN","example":"Du hast einen Bruder.","exampleTranslation":"У тебе є брат.","answerParts":{"stem":"ha","ending":"st"},"paradigm":shared_5,"id":"haben-learn:du-hast:n85qf1:recall:f3q2my","targetId":"haben-learn:du-hast:n85qf1","type":"recall","promptText":"ти маєш / у тебе є","response":{"mode":"text","scope":"phrase","accepted":["du hast"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-learn:er-sie-es-hat:1t48svn:recall:1jo6hfk": {"word":"er / sie / es hat","translation":"він / вона / воно має","category":"VERB · HABEN","example":"Sie hat eine neue Tasche.","exampleTranslation":"У неї є нова сумка.","answerParts":{"stem":"ha","ending":"t"},"paradigm":shared_6,"id":"haben-learn:er-sie-es-hat:1t48svn:recall:1jo6hfk","targetId":"haben-learn:er-sie-es-hat:1t48svn","type":"recall","promptText":"він / вона / воно має","response":{"mode":"text","scope":"phrase","accepted":["er / sie / es hat"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-learn:wir-haben:oucxal:recall:1a2abpb": {"word":"wir haben","translation":"ми маємо / у нас є","category":"VERB · HABEN","example":"Wir haben ein großes Haus.","exampleTranslation":"У нас є великий будинок.","answerParts":{"stem":"hab","ending":"en"},"paradigm":shared_7,"id":"haben-learn:wir-haben:oucxal:recall:1a2abpb","targetId":"haben-learn:wir-haben:oucxal","type":"recall","promptText":"ми маємо / у нас є","response":{"mode":"text","scope":"phrase","accepted":["wir haben"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-learn:ihr-habt:7vxsdn:recall:1rf5tml": {"word":"ihr habt","translation":"ви маєте / у вас є","category":"VERB · HABEN","example":"Ihr habt viele Fragen.","exampleTranslation":"У вас багато запитань.","answerParts":{"stem":"hab","ending":"t"},"paradigm":shared_8,"id":"haben-learn:ihr-habt:7vxsdn:recall:1rf5tml","targetId":"haben-learn:ihr-habt:7vxsdn","type":"recall","promptText":"ви маєте / у вас є","response":{"mode":"text","scope":"phrase","accepted":["ihr habt"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-learn:sie-sie-haben:fdjso9:recall:cxutso": {"word":"sie / Sie haben","translation":"вони мають / Ви маєте","category":"VERB · HABEN","example":"Sie haben heute Unterricht.","exampleTranslation":"У них / Вас сьогодні урок.","answerParts":{"stem":"hab","ending":"en"},"paradigm":shared_9,"id":"haben-learn:sie-sie-haben:fdjso9:recall:cxutso","targetId":"haben-learn:sie-sie-haben:fdjso9","type":"recall","promptText":"вони мають / Ви маєте","response":{"mode":"text","scope":"phrase","accepted":["sie / Sie haben"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-practice:habe:cnzgcj:cloze:1bqe2md": {"word":"Ich habe einen Hund.","translation":"У мене є собака.","category":"HABEN · LÜCKENTEXT","prompt":"Ich ___ einen Hund. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"habe","answerTranslation":"маю","practiceType":"cloze","answerParts":{"stem":"hab","ending":"e"},"paradigm":shared_4,"id":"haben-practice:habe:cnzgcj:cloze:1bqe2md","targetId":"haben-practice:habe:cnzgcj","type":"cloze","explanation":"Після ich дієслово haben має закінчення -e: ich habe.","promptText":"Ich ___ einen Hund. (haben)","response":{"mode":"text","scope":"word","accepted":["habe"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-practice:hast:7cvizu:cloze:1g3lb6h": {"word":"Du hast heute Zeit.","translation":"Ти маєш час сьогодні.","category":"HABEN · LÜCKENTEXT","prompt":"Du ___ heute Zeit. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"hast","answerTranslation":"маєш","practiceType":"cloze","answerParts":{"stem":"ha","ending":"st"},"paradigm":shared_5,"id":"haben-practice:hast:7cvizu:cloze:1g3lb6h","targetId":"haben-practice:hast:7cvizu","type":"cloze","explanation":"Для du у haben випадає b: du hast, а не du habst.","promptText":"Du ___ heute Zeit. (haben)","response":{"mode":"text","scope":"word","accepted":["hast"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-practice:hat:1yqao64:cloze:y8jgci": {"word":"Meine Schwester hat eine neue Tasche.","translation":"У моєї сестри є нова сумка.","category":"HABEN · LÜCKENTEXT","prompt":"Meine Schwester ___ eine neue Tasche. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"hat","answerTranslation":"має","practiceType":"cloze","answerParts":{"stem":"ha","ending":"t"},"paradigm":shared_6,"id":"haben-practice:hat:1yqao64:cloze:y8jgci","targetId":"haben-practice:hat:1yqao64","type":"cloze","explanation":"Meine Schwester = sie. Для er, sie, es haben втрачає b і має форму hat, а не habt.","promptText":"Meine Schwester ___ eine neue Tasche. (haben)","response":{"mode":"text","scope":"word","accepted":["hat"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-practice:haben:p55xfc:cloze:1vnivnp": {"word":"Wir haben morgen eine Prüfung.","translation":"У нас завтра іспит.","category":"HABEN · LÜCKENTEXT","prompt":"Wir ___ morgen eine Prüfung. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"haben","answerTranslation":"маємо","practiceType":"cloze","answerParts":{"stem":"hab","ending":"en"},"paradigm":shared_7,"id":"haben-practice:haben:p55xfc:cloze:1vnivnp","targetId":"haben-practice:haben:p55xfc","type":"cloze","explanation":"Після wir форма haben збігається з Infinitiv: wir haben.","promptText":"Wir ___ morgen eine Prüfung. (haben)","response":shared_10},
  "haben-practice:habt:1cs6goo:cloze:18gf9mo": {"word":"Ihr habt viele Fragen.","translation":"У вас багато запитань.","category":"HABEN · LÜCKENTEXT","prompt":"Ihr ___ viele Fragen. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"habt","answerTranslation":"маєте","practiceType":"cloze","answerParts":{"stem":"hab","ending":"t"},"paradigm":shared_8,"id":"haben-practice:habt:1cs6goo:cloze:18gf9mo","targetId":"haben-practice:habt:1cs6goo","type":"cloze","explanation":"Після ihr haben відмінюється регулярно: hab- + -t = ihr habt. На відміну від du hast і er hat, b зберігається.","promptText":"Ihr ___ viele Fragen. (haben)","response":{"mode":"text","scope":"word","accepted":["habt"],"caseSensitive":false,"punctuationSensitive":false}},
  "haben-practice:haben:tkh1pf:cloze:bvk6rh": {"word":"Sie haben ein großes Haus.","translation":"У них є великий будинок.","category":"HABEN · LÜCKENTEXT","prompt":"Sie ___ ein großes Haus. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"haben","answerTranslation":"мають","practiceType":"cloze","answerParts":{"stem":"hab","ending":"en"},"paradigm":shared_9,"id":"haben-practice:haben:tkh1pf:cloze:bvk6rh","targetId":"haben-practice:haben:tkh1pf","type":"cloze","explanation":"Sie тут означає «вони». Для sie та ввічливого Sie форма збігається з Infinitiv: sie haben.","promptText":"Sie ___ ein großes Haus. (haben)","response":shared_10},
  "bekommen-learn:ich-bekomme:u7bb2r:recall:1hfqs6t": {"word":"ich bekomme","translation":"я отримую","category":"VERB · BEKOMMEN","example":"Ich bekomme eine E-Mail.","exampleTranslation":"Я отримую електронний лист.","answerParts":{"stem":"bekomm","ending":"e"},"paradigm":shared_14,"id":"bekommen-learn:ich-bekomme:u7bb2r:recall:1hfqs6t","targetId":"bekommen-learn:ich-bekomme:u7bb2r","type":"recall","promptText":"я отримую","response":{"mode":"text","scope":"phrase","accepted":["ich bekomme"],"caseSensitive":false,"punctuationSensitive":false}},
  "bekommen-learn:du-bekommst:1i7t5kp:recall:1c62kis": {"word":"du bekommst","translation":"ти отримуєш","category":"VERB · BEKOMMEN","example":"Du bekommst heute Besuch.","exampleTranslation":"Ти сьогодні приймаєш гостей.","answerParts":{"stem":"bekomm","ending":"st"},"paradigm":shared_15,"id":"bekommen-learn:du-bekommst:1i7t5kp:recall:1c62kis","targetId":"bekommen-learn:du-bekommst:1i7t5kp","type":"recall","promptText":"ти отримуєш","response":{"mode":"text","scope":"phrase","accepted":["du bekommst"],"caseSensitive":false,"punctuationSensitive":false}},
  "bekommen-learn:er-sie-es-bekommt:x4ucbm:recall:13xeqk2": {"word":"er / sie / es bekommt","translation":"він / вона / воно отримує","category":"VERB · BEKOMMEN","example":"Sie bekommt ein Geschenk.","exampleTranslation":"Вона отримує подарунок.","answerParts":{"stem":"bekomm","ending":"t"},"paradigm":shared_16,"id":"bekommen-learn:er-sie-es-bekommt:x4ucbm:recall:13xeqk2","targetId":"bekommen-learn:er-sie-es-bekommt:x4ucbm","type":"recall","promptText":"він / вона / воно отримує","response":{"mode":"text","scope":"phrase","accepted":["er / sie / es bekommt"],"caseSensitive":false,"punctuationSensitive":false}},
  "bekommen-learn:wir-bekommen:1b53rd4:recall:1seimrh": {"word":"wir bekommen","translation":"ми отримуємо","category":"VERB · BEKOMMEN","example":"Wir bekommen morgen Geld.","exampleTranslation":"Ми отримаємо гроші завтра.","answerParts":{"stem":"bekomm","ending":"en"},"paradigm":shared_17,"id":"bekommen-learn:wir-bekommen:1b53rd4:recall:1seimrh","targetId":"bekommen-learn:wir-bekommen:1b53rd4","type":"recall","promptText":"ми отримуємо","response":{"mode":"text","scope":"phrase","accepted":["wir bekommen"],"caseSensitive":false,"punctuationSensitive":false}},
  "bekommen-learn:ihr-bekommt:f472c:recall:jge228": {"word":"ihr bekommt","translation":"ви отримуєте","category":"VERB · BEKOMMEN","example":"Ihr bekommt die Tickets.","exampleTranslation":"Ви отримуєте квитки.","answerParts":{"stem":"bekomm","ending":"t"},"paradigm":shared_18,"id":"bekommen-learn:ihr-bekommt:f472c:recall:jge228","targetId":"bekommen-learn:ihr-bekommt:f472c","type":"recall","promptText":"ви отримуєте","response":{"mode":"text","scope":"phrase","accepted":["ihr bekommt"],"caseSensitive":false,"punctuationSensitive":false}},
  "bekommen-learn:sie-sie-bekommen:ctxivl:recall:3m6f2t": {"word":"sie / Sie bekommen","translation":"вони / Ви отримують / отримуєте","category":"VERB · BEKOMMEN","example":"Sie bekommen eine Antwort.","exampleTranslation":"Вони отримують відповідь.","answerParts":{"stem":"bekomm","ending":"en"},"paradigm":shared_19,"id":"bekommen-learn:sie-sie-bekommen:ctxivl:recall:3m6f2t","targetId":"bekommen-learn:sie-sie-bekommen:ctxivl","type":"recall","promptText":"вони / Ви отримують / отримуєте","response":{"mode":"text","scope":"phrase","accepted":["sie / Sie bekommen"],"caseSensitive":false,"punctuationSensitive":false}},
  "bekommen-practice:bekomme:yzqxlh:cloze:16vng8x": {"word":"Ich bekomme eine E-Mail.","translation":"Я отримую електронний лист.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Ich ___ eine E-Mail. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekomme","answerTranslation":"отримую","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"e"},"paradigm":shared_14,"id":"bekommen-practice:bekomme:yzqxlh:cloze:16vng8x","targetId":"bekommen-practice:bekomme:yzqxlh","type":"cloze","explanation":"Bekommen відмінюється регулярно: після ich до основи bekomm- додаємо -e: ich bekomme.","promptText":"Ich ___ eine E-Mail. (bekommen)","response":{"mode":"text","scope":"word","accepted":["bekomme"],"caseSensitive":false,"punctuationSensitive":false}},
  "bekommen-practice:bekommst:cxjwby:cloze:1mjqpbd": {"word":"Du bekommst heute Besuch.","translation":"Ти сьогодні приймаєш гостей.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Du ___ heute Besuch. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommst","answerTranslation":"отримуєш","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"st"},"paradigm":shared_15,"id":"bekommen-practice:bekommst:cxjwby:cloze:1mjqpbd","targetId":"bekommen-practice:bekommst:cxjwby","type":"cloze","explanation":"Після du до основи bekomm- додаємо -st: du bekommst. Голосна в основі не змінюється.","promptText":"Du ___ heute Besuch. (bekommen)","response":{"mode":"text","scope":"word","accepted":["bekommst"],"caseSensitive":false,"punctuationSensitive":false}},
  "bekommen-practice:bekommt:1tlmbrs:cloze:d85fy": {"word":"Meine Schwester bekommt ein Geschenk.","translation":"Моя сестра отримує подарунок.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Meine Schwester ___ ein Geschenk. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommt","answerTranslation":"отримує","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"t"},"paradigm":shared_16,"id":"bekommen-practice:bekommt:1tlmbrs:cloze:d85fy","targetId":"bekommen-practice:bekommt:1tlmbrs","type":"cloze","explanation":"Meine Schwester = sie, тому до основи bekomm- додаємо -t: sie bekommt.","promptText":"Meine Schwester ___ ein Geschenk. (bekommen)","response":shared_20},
  "bekommen-practice:bekommen:3duavb:cloze:sls2hx": {"word":"Wir bekommen morgen Geld.","translation":"Ми отримаємо гроші завтра.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Wir ___ morgen Geld. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommen","answerTranslation":"отримуємо","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"en"},"paradigm":shared_17,"id":"bekommen-practice:bekommen:3duavb:cloze:sls2hx","targetId":"bekommen-practice:bekommen:3duavb","type":"cloze","explanation":"Після wir форма збігається з Infinitiv: wir bekommen.","promptText":"Wir ___ morgen Geld. (bekommen)","response":shared_21},
  "bekommen-practice:bekommt:1likhd0:cloze:7g0daq": {"word":"Ihr bekommt die Tickets.","translation":"Ви отримуєте квитки.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Ihr ___ die Tickets. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommt","answerTranslation":"отримуєте","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"t"},"paradigm":shared_18,"id":"bekommen-practice:bekommt:1likhd0:cloze:7g0daq","targetId":"bekommen-practice:bekommt:1likhd0","type":"cloze","explanation":"Після ihr до основи bekomm- додаємо -t: ihr bekommt, як і er bekommt.","promptText":"Ihr ___ die Tickets. (bekommen)","response":shared_20},
  "bekommen-practice:bekommen:35zmi9:cloze:1y0x41p": {"word":"Sie bekommen eine Antwort.","translation":"Вони отримують відповідь.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Sie ___ eine Antwort. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommen","answerTranslation":"отримують","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"en"},"paradigm":shared_19,"id":"bekommen-practice:bekommen:35zmi9:cloze:1y0x41p","targetId":"bekommen-practice:bekommen:35zmi9","type":"cloze","explanation":"Sie тут означає «вони». Для sie та ввічливого Sie форма збігається з Infinitiv: sie bekommen.","promptText":"Sie ___ eine Antwort. (bekommen)","response":shared_21},
  "brauchen-learn:ich-brauche:1fb3yi0:recall:1vrjxwp": {"word":"ich brauche","translation":"я потребую","category":"VERB · BRAUCHEN","example":"Ich brauche Hilfe.","exampleTranslation":"Мені потрібна допомога.","answerParts":{"stem":"brauch","ending":"e"},"paradigm":shared_25,"id":"brauchen-learn:ich-brauche:1fb3yi0:recall:1vrjxwp","targetId":"brauchen-learn:ich-brauche:1fb3yi0","type":"recall","promptText":"я потребую","response":{"mode":"text","scope":"phrase","accepted":["ich brauche"],"caseSensitive":false,"punctuationSensitive":false}},
  "brauchen-learn:du-brauchst:190b2x2:recall:wj5464": {"word":"du brauchst","translation":"ти потребуєш","category":"VERB · BRAUCHEN","example":"Du brauchst eine Pause.","exampleTranslation":"Тобі потрібна перерва.","answerParts":{"stem":"brauch","ending":"st"},"paradigm":shared_26,"id":"brauchen-learn:du-brauchst:190b2x2:recall:wj5464","targetId":"brauchen-learn:du-brauchst:190b2x2","type":"recall","promptText":"ти потребуєш","response":{"mode":"text","scope":"phrase","accepted":["du brauchst"],"caseSensitive":false,"punctuationSensitive":false}},
  "brauchen-learn:er-sie-es-braucht:1ach7xx:recall:27diek": {"word":"er / sie / es braucht","translation":"він / вона / воно потребує","category":"VERB · BRAUCHEN","example":"Er braucht eine neue Brille.","exampleTranslation":"Йому потрібні нові окуляри.","answerParts":{"stem":"brauch","ending":"t"},"paradigm":shared_27,"id":"brauchen-learn:er-sie-es-braucht:1ach7xx:recall:27diek","targetId":"brauchen-learn:er-sie-es-braucht:1ach7xx","type":"recall","promptText":"він / вона / воно потребує","response":{"mode":"text","scope":"phrase","accepted":["er / sie / es braucht"],"caseSensitive":false,"punctuationSensitive":false}},
  "brauchen-learn:wir-brauchen:xlz1e7:recall:6jqx1h": {"word":"wir brauchen","translation":"ми потребуємо","category":"VERB · BRAUCHEN","example":"Wir brauchen mehr Zeit.","exampleTranslation":"Нам потрібно більше часу.","answerParts":{"stem":"brauch","ending":"en"},"paradigm":shared_28,"id":"brauchen-learn:wir-brauchen:xlz1e7:recall:6jqx1h","targetId":"brauchen-learn:wir-brauchen:xlz1e7","type":"recall","promptText":"ми потребуємо","response":{"mode":"text","scope":"phrase","accepted":["wir brauchen"],"caseSensitive":false,"punctuationSensitive":false}},
  "brauchen-learn:ihr-braucht:1965e4t:recall:10nl1gg": {"word":"ihr braucht","translation":"ви потребуєте","category":"VERB · BRAUCHEN","example":"Ihr braucht eure Bücher.","exampleTranslation":"Вам потрібні ваші книжки.","answerParts":{"stem":"brauch","ending":"t"},"paradigm":shared_29,"id":"brauchen-learn:ihr-braucht:1965e4t:recall:10nl1gg","targetId":"brauchen-learn:ihr-braucht:1965e4t","type":"recall","promptText":"ви потребуєте","response":{"mode":"text","scope":"phrase","accepted":["ihr braucht"],"caseSensitive":false,"punctuationSensitive":false}},
  "brauchen-learn:sie-sie-brauchen:1ne5msx:recall:t8clrz": {"word":"sie / Sie brauchen","translation":"вони / Ви потребують / потребуєте","category":"VERB · BRAUCHEN","example":"Sie brauchen einen Termin.","exampleTranslation":"Їм потрібна зустріч.","answerParts":{"stem":"brauch","ending":"en"},"paradigm":shared_30,"id":"brauchen-learn:sie-sie-brauchen:1ne5msx:recall:t8clrz","targetId":"brauchen-learn:sie-sie-brauchen:1ne5msx","type":"recall","promptText":"вони / Ви потребують / потребуєте","response":{"mode":"text","scope":"phrase","accepted":["sie / Sie brauchen"],"caseSensitive":false,"punctuationSensitive":false}},
  "brauchen-practice:brauche:10q9juw:cloze:12vodvx": {"word":"Ich brauche Hilfe.","translation":"Мені потрібна допомога.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Ich ___ Hilfe. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"brauche","answerTranslation":"потребую","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"e"},"paradigm":shared_25,"id":"brauchen-practice:brauche:10q9juw:cloze:12vodvx","targetId":"brauchen-practice:brauche:10q9juw","type":"cloze","explanation":"Brauchen — регулярне дієслово: після ich до основи brauch- додаємо -e: ich brauche.","promptText":"Ich ___ Hilfe. (brauchen)","response":{"mode":"text","scope":"word","accepted":["brauche"],"caseSensitive":false,"punctuationSensitive":false}},
  "brauchen-practice:brauchst:1u1n4s2:cloze:cjez1p": {"word":"Du brauchst eine Pause.","translation":"Тобі потрібна перерва.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Du ___ eine Pause. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"brauchst","answerTranslation":"потребуєш","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"st"},"paradigm":shared_26,"id":"brauchen-practice:brauchst:1u1n4s2:cloze:cjez1p","targetId":"brauchen-practice:brauchst:1u1n4s2","type":"cloze","explanation":"Після du до основи brauch- додаємо -st: du brauchst.","promptText":"Du ___ eine Pause. (brauchen)","response":{"mode":"text","scope":"word","accepted":["brauchst"],"caseSensitive":false,"punctuationSensitive":false}},
  "brauchen-practice:braucht:fo0ety:cloze:1gey3pe": {"word":"Er braucht eine neue Brille.","translation":"Йому потрібні нові окуляри.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Er ___ eine neue Brille. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"braucht","answerTranslation":"потребує","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"t"},"paradigm":shared_27,"id":"brauchen-practice:braucht:fo0ety:cloze:1gey3pe","targetId":"brauchen-practice:braucht:fo0ety","type":"cloze","explanation":"Для er, sie, es до основи brauch- додаємо -t: er braucht.","promptText":"Er ___ eine neue Brille. (brauchen)","response":shared_31},
  "brauchen-practice:brauchen:k1hcq5:cloze:1hmtket": {"word":"Wir brauchen mehr Zeit.","translation":"Нам потрібно більше часу.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Wir ___ mehr Zeit. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"brauchen","answerTranslation":"потребуємо","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"en"},"paradigm":shared_28,"id":"brauchen-practice:brauchen:k1hcq5:cloze:1hmtket","targetId":"brauchen-practice:brauchen:k1hcq5","type":"cloze","explanation":"Після wir форма збігається з Infinitiv: wir brauchen.","promptText":"Wir ___ mehr Zeit. (brauchen)","response":shared_32},
  "brauchen-practice:braucht:nv2b6m:cloze:1s7e4py": {"word":"Ihr braucht eure Bücher.","translation":"Вам потрібні ваші книжки.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Ihr ___ eure Bücher. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"braucht","answerTranslation":"потребуєте","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"t"},"paradigm":shared_29,"id":"brauchen-practice:braucht:nv2b6m:cloze:1s7e4py","targetId":"brauchen-practice:braucht:nv2b6m","type":"cloze","explanation":"Після ihr до основи brauch- додаємо -t: ihr braucht, як і er braucht.","promptText":"Ihr ___ eure Bücher. (brauchen)","response":shared_31},
  "brauchen-practice:brauchen:zctv74:cloze:gq0kh5": {"word":"Sie brauchen einen Termin.","translation":"Їм потрібна зустріч.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Sie ___ einen Termin. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"brauchen","answerTranslation":"потребують","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"en"},"paradigm":shared_30,"id":"brauchen-practice:brauchen:zctv74:cloze:gq0kh5","targetId":"brauchen-practice:brauchen:zctv74","type":"cloze","explanation":"Sie тут означає «вони». Для sie та ввічливого Sie форма збігається з Infinitiv: sie brauchen.","promptText":"Sie ___ einen Termin. (brauchen)","response":shared_32},
};

const cards = [
  {"word":"ich habe","translation":"я маю / у мене є","category":"VERB · HABEN","example":"Ich habe heute Zeit.","exampleTranslation":"Я сьогодні маю час.","answerParts":{"stem":"hab","ending":"e"},"paradigm":shared_4},
  {"word":"du hast","translation":"ти маєш / у тебе є","category":"VERB · HABEN","example":"Du hast einen Bruder.","exampleTranslation":"У тебе є брат.","answerParts":{"stem":"ha","ending":"st"},"paradigm":shared_5},
  {"word":"er / sie / es hat","translation":"він / вона / воно має","category":"VERB · HABEN","example":"Sie hat eine neue Tasche.","exampleTranslation":"У неї є нова сумка.","answerParts":{"stem":"ha","ending":"t"},"paradigm":shared_6},
  {"word":"wir haben","translation":"ми маємо / у нас є","category":"VERB · HABEN","example":"Wir haben ein großes Haus.","exampleTranslation":"У нас є великий будинок.","answerParts":{"stem":"hab","ending":"en"},"paradigm":shared_7},
  {"word":"ihr habt","translation":"ви маєте / у вас є","category":"VERB · HABEN","example":"Ihr habt viele Fragen.","exampleTranslation":"У вас багато запитань.","answerParts":{"stem":"hab","ending":"t"},"paradigm":shared_8},
  {"word":"sie / Sie haben","translation":"вони мають / Ви маєте","category":"VERB · HABEN","example":"Sie haben heute Unterricht.","exampleTranslation":"У них / Вас сьогодні урок.","answerParts":{"stem":"hab","ending":"en"},"paradigm":shared_9},
  {"word":"Ich habe einen Hund.","translation":"У мене є собака.","category":"HABEN · LÜCKENTEXT","prompt":"Ich ___ einen Hund. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"habe","answerTranslation":"маю","practiceType":"cloze","answerParts":{"stem":"hab","ending":"e"},"paradigm":shared_4},
  {"word":"Du hast heute Zeit.","translation":"Ти маєш час сьогодні.","category":"HABEN · LÜCKENTEXT","prompt":"Du ___ heute Zeit. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"hast","answerTranslation":"маєш","practiceType":"cloze","answerParts":{"stem":"ha","ending":"st"},"paradigm":shared_5},
  {"word":"Meine Schwester hat eine neue Tasche.","translation":"У моєї сестри є нова сумка.","category":"HABEN · LÜCKENTEXT","prompt":"Meine Schwester ___ eine neue Tasche. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"hat","answerTranslation":"має","practiceType":"cloze","answerParts":{"stem":"ha","ending":"t"},"paradigm":shared_6},
  {"word":"Wir haben morgen eine Prüfung.","translation":"У нас завтра іспит.","category":"HABEN · LÜCKENTEXT","prompt":"Wir ___ morgen eine Prüfung. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"haben","answerTranslation":"маємо","practiceType":"cloze","answerParts":{"stem":"hab","ending":"en"},"paradigm":shared_7},
  {"word":"Ihr habt viele Fragen.","translation":"У вас багато запитань.","category":"HABEN · LÜCKENTEXT","prompt":"Ihr ___ viele Fragen. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"habt","answerTranslation":"маєте","practiceType":"cloze","answerParts":{"stem":"hab","ending":"t"},"paradigm":shared_8},
  {"word":"Sie haben ein großes Haus.","translation":"У них є великий будинок.","category":"HABEN · LÜCKENTEXT","prompt":"Sie ___ ein großes Haus. (haben)","exampleTranslation":"Доповни речення правильною формою дієслова haben.","answer":"haben","answerTranslation":"мають","practiceType":"cloze","answerParts":{"stem":"hab","ending":"en"},"paradigm":shared_9},
  {"word":"ich bekomme","translation":"я отримую","category":"VERB · BEKOMMEN","example":"Ich bekomme eine E-Mail.","exampleTranslation":"Я отримую електронний лист.","answerParts":{"stem":"bekomm","ending":"e"},"paradigm":shared_14},
  {"word":"du bekommst","translation":"ти отримуєш","category":"VERB · BEKOMMEN","example":"Du bekommst heute Besuch.","exampleTranslation":"Ти сьогодні приймаєш гостей.","answerParts":{"stem":"bekomm","ending":"st"},"paradigm":shared_15},
  {"word":"er / sie / es bekommt","translation":"він / вона / воно отримує","category":"VERB · BEKOMMEN","example":"Sie bekommt ein Geschenk.","exampleTranslation":"Вона отримує подарунок.","answerParts":{"stem":"bekomm","ending":"t"},"paradigm":shared_16},
  {"word":"wir bekommen","translation":"ми отримуємо","category":"VERB · BEKOMMEN","example":"Wir bekommen morgen Geld.","exampleTranslation":"Ми отримаємо гроші завтра.","answerParts":{"stem":"bekomm","ending":"en"},"paradigm":shared_17},
  {"word":"ihr bekommt","translation":"ви отримуєте","category":"VERB · BEKOMMEN","example":"Ihr bekommt die Tickets.","exampleTranslation":"Ви отримуєте квитки.","answerParts":{"stem":"bekomm","ending":"t"},"paradigm":shared_18},
  {"word":"sie / Sie bekommen","translation":"вони / Ви отримують / отримуєте","category":"VERB · BEKOMMEN","example":"Sie bekommen eine Antwort.","exampleTranslation":"Вони отримують відповідь.","answerParts":{"stem":"bekomm","ending":"en"},"paradigm":shared_19},
  {"word":"Ich bekomme eine E-Mail.","translation":"Я отримую електронний лист.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Ich ___ eine E-Mail. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekomme","answerTranslation":"отримую","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"e"},"paradigm":shared_14},
  {"word":"Du bekommst heute Besuch.","translation":"Ти сьогодні приймаєш гостей.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Du ___ heute Besuch. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommst","answerTranslation":"отримуєш","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"st"},"paradigm":shared_15},
  {"word":"Meine Schwester bekommt ein Geschenk.","translation":"Моя сестра отримує подарунок.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Meine Schwester ___ ein Geschenk. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommt","answerTranslation":"отримує","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"t"},"paradigm":shared_16},
  {"word":"Wir bekommen morgen Geld.","translation":"Ми отримаємо гроші завтра.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Wir ___ morgen Geld. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommen","answerTranslation":"отримуємо","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"en"},"paradigm":shared_17},
  {"word":"Ihr bekommt die Tickets.","translation":"Ви отримуєте квитки.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Ihr ___ die Tickets. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommt","answerTranslation":"отримуєте","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"t"},"paradigm":shared_18},
  {"word":"Sie bekommen eine Antwort.","translation":"Вони отримують відповідь.","category":"BEKOMMEN · LÜCKENTEXT","prompt":"Sie ___ eine Antwort. (bekommen)","exampleTranslation":"Доповни речення правильною формою дієслова bekommen.","answer":"bekommen","answerTranslation":"отримують","practiceType":"cloze","answerParts":{"stem":"bekomm","ending":"en"},"paradigm":shared_19},
  {"word":"ich brauche","translation":"я потребую","category":"VERB · BRAUCHEN","example":"Ich brauche Hilfe.","exampleTranslation":"Мені потрібна допомога.","answerParts":{"stem":"brauch","ending":"e"},"paradigm":shared_25},
  {"word":"du brauchst","translation":"ти потребуєш","category":"VERB · BRAUCHEN","example":"Du brauchst eine Pause.","exampleTranslation":"Тобі потрібна перерва.","answerParts":{"stem":"brauch","ending":"st"},"paradigm":shared_26},
  {"word":"er / sie / es braucht","translation":"він / вона / воно потребує","category":"VERB · BRAUCHEN","example":"Er braucht eine neue Brille.","exampleTranslation":"Йому потрібні нові окуляри.","answerParts":{"stem":"brauch","ending":"t"},"paradigm":shared_27},
  {"word":"wir brauchen","translation":"ми потребуємо","category":"VERB · BRAUCHEN","example":"Wir brauchen mehr Zeit.","exampleTranslation":"Нам потрібно більше часу.","answerParts":{"stem":"brauch","ending":"en"},"paradigm":shared_28},
  {"word":"ihr braucht","translation":"ви потребуєте","category":"VERB · BRAUCHEN","example":"Ihr braucht eure Bücher.","exampleTranslation":"Вам потрібні ваші книжки.","answerParts":{"stem":"brauch","ending":"t"},"paradigm":shared_29},
  {"word":"sie / Sie brauchen","translation":"вони / Ви потребують / потребуєте","category":"VERB · BRAUCHEN","example":"Sie brauchen einen Termin.","exampleTranslation":"Їм потрібна зустріч.","answerParts":{"stem":"brauch","ending":"en"},"paradigm":shared_30},
  {"word":"Ich brauche Hilfe.","translation":"Мені потрібна допомога.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Ich ___ Hilfe. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"brauche","answerTranslation":"потребую","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"e"},"paradigm":shared_25},
  {"word":"Du brauchst eine Pause.","translation":"Тобі потрібна перерва.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Du ___ eine Pause. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"brauchst","answerTranslation":"потребуєш","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"st"},"paradigm":shared_26},
  {"word":"Er braucht eine neue Brille.","translation":"Йому потрібні нові окуляри.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Er ___ eine neue Brille. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"braucht","answerTranslation":"потребує","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"t"},"paradigm":shared_27},
  {"word":"Wir brauchen mehr Zeit.","translation":"Нам потрібно більше часу.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Wir ___ mehr Zeit. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"brauchen","answerTranslation":"потребуємо","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"en"},"paradigm":shared_28},
  {"word":"Ihr braucht eure Bücher.","translation":"Вам потрібні ваші книжки.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Ihr ___ eure Bücher. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"braucht","answerTranslation":"потребуєте","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"t"},"paradigm":shared_29},
  {"word":"Sie brauchen einen Termin.","translation":"Їм потрібна зустріч.","category":"BRAUCHEN · LÜCKENTEXT","prompt":"Sie ___ einen Termin. (brauchen)","exampleTranslation":"Доповни речення правильною формою дієслова brauchen.","answer":"brauchen","answerTranslation":"потребують","practiceType":"cloze","answerParts":{"stem":"brauch","ending":"en"},"paradigm":shared_30}
];

export default {
  "title": "Мати, отримувати, потребувати",
  "label": "Мати, отримувати, потребувати",
  "badge": "hab",
  "tip": "Use haben for what you have, bekommen for what you receive, and brauchen for what you need.",
  "guide": {
    "title": "Haben, bekommen & brauchen",
    "intro": "Ці три дієслова допомагають говорити про речі, людей, потреби та отримання в повсякденних ситуаціях A1.",
    "rules": [
      "haben означає «мати»: Ich habe einen Hund.",
      "bekommen означає «отримувати»: Wir bekommen morgen Geld.",
      "brauchen означає «потребувати»: Er braucht eine neue Brille.",
      {
        "title": "Порівняйте форми",
        "detail": "Bekommen і brauchen відмінюються регулярно. У haben в однині перед -st і -t випадає b.",
        "table": {
          "columns": [
            {
              "label": "haben"
            },
            {
              "label": "bekommen"
            },
            {
              "label": "brauchen"
            }
          ],
          "rows": [
            {
              "label": "ich",
              "cells": [
                {
                  "stem": "hab",
                  "ending": "e"
                },
                {
                  "stem": "bekomm",
                  "ending": "e"
                },
                {
                  "stem": "brauch",
                  "ending": "e"
                }
              ]
            },
            {
              "label": "du",
              "cells": [
                {
                  "stem": "ha",
                  "ending": "st"
                },
                {
                  "stem": "bekomm",
                  "ending": "st"
                },
                {
                  "stem": "brauch",
                  "ending": "st"
                }
              ]
            },
            {
              "label": "er/sie/es",
              "cells": [
                {
                  "stem": "ha",
                  "ending": "t"
                },
                {
                  "stem": "bekomm",
                  "ending": "t"
                },
                {
                  "stem": "brauch",
                  "ending": "t"
                }
              ]
            },
            {
              "label": "wir",
              "cells": shared_33
            },
            {
              "label": "ihr",
              "cells": [
                {
                  "stem": "hab",
                  "ending": "t"
                },
                {
                  "stem": "bekomm",
                  "ending": "t"
                },
                {
                  "stem": "brauch",
                  "ending": "t"
                }
              ]
            },
            {
              "label": "sie/Sie",
              "cells": shared_33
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
          "note": "Виділено форми haben без b."
        }
      }
    ]
  },
  "id": "haben",
  "catalog": {"title":"Мати, отримувати, потребувати","germanTitle":"Haben, bekommen, brauchen","outcome":"Розрізняти значення й форми haben, bekommen і brauchen.","className":"Граматика"},
  cards,
  stages: [
    {
      "id": "haben-learn",
      "title": "Вивчення haben",
      "objective": "Прочитайте шість форм haben і пов’яжіть їх із володінням чимось.",
      "mode": "learn",
      "chapter": "Мати · haben",
      "phase": "Вивчення",
      "progressId": "haben-learn",
      cards: selectCards(cardsByKey, [
        "haben-learn:ich-habe:u30b1q:recall:us2jre",
        "haben-learn:du-hast:n85qf1:recall:f3q2my",
        "haben-learn:er-sie-es-hat:1t48svn:recall:1jo6hfk",
        "haben-learn:wir-haben:oucxal:recall:1a2abpb",
        "haben-learn:ihr-habt:7vxsdn:recall:1rf5tml",
        "haben-learn:sie-sie-haben:fdjso9:recall:cxutso"
      ]),
    },
    {
      "id": "haben-practice",
      "title": "Практика haben",
      "objective": "Введіть лише пропущену форму haben у кожному реченні.",
      "mode": "input",
      "chapter": "Мати · haben",
      "phase": "Практика",
      "progressId": "haben-practice",
      cards: selectCards(cardsByKey, [
        "haben-practice:habe:cnzgcj:cloze:1bqe2md",
        "haben-practice:hast:7cvizu:cloze:1g3lb6h",
        "haben-practice:hat:1yqao64:cloze:y8jgci",
        "haben-practice:haben:p55xfc:cloze:1vnivnp",
        "haben-practice:habt:1cs6goo:cloze:18gf9mo",
        "haben-practice:haben:tkh1pf:cloze:bvk6rh"
      ]),
    },
    {
      "id": "bekommen-learn",
      "title": "Вивчення bekommen",
      "objective": "Прочитайте шість форм bekommen і пов’яжіть їх з отриманням чогось.",
      "mode": "learn",
      "chapter": "Отримувати · bekommen",
      "phase": "Вивчення",
      "progressId": "bekommen-learn",
      cards: selectCards(cardsByKey, [
        "bekommen-learn:ich-bekomme:u7bb2r:recall:1hfqs6t",
        "bekommen-learn:du-bekommst:1i7t5kp:recall:1c62kis",
        "bekommen-learn:er-sie-es-bekommt:x4ucbm:recall:13xeqk2",
        "bekommen-learn:wir-bekommen:1b53rd4:recall:1seimrh",
        "bekommen-learn:ihr-bekommt:f472c:recall:jge228",
        "bekommen-learn:sie-sie-bekommen:ctxivl:recall:3m6f2t"
      ]),
    },
    {
      "id": "bekommen-practice",
      "title": "Практика bekommen",
      "objective": "Введіть лише пропущену форму bekommen у кожному реченні.",
      "mode": "input",
      "chapter": "Отримувати · bekommen",
      "phase": "Практика",
      "progressId": "bekommen-practice",
      cards: selectCards(cardsByKey, [
        "bekommen-practice:bekomme:yzqxlh:cloze:16vng8x",
        "bekommen-practice:bekommst:cxjwby:cloze:1mjqpbd",
        "bekommen-practice:bekommt:1tlmbrs:cloze:d85fy",
        "bekommen-practice:bekommen:3duavb:cloze:sls2hx",
        "bekommen-practice:bekommt:1likhd0:cloze:7g0daq",
        "bekommen-practice:bekommen:35zmi9:cloze:1y0x41p"
      ]),
    },
    {
      "id": "brauchen-learn",
      "title": "Вивчення brauchen",
      "objective": "Прочитайте шість форм brauchen і пов’яжіть їх із потребою в чомусь.",
      "mode": "learn",
      "chapter": "Потребувати · brauchen",
      "phase": "Вивчення",
      "progressId": "brauchen-learn",
      cards: selectCards(cardsByKey, [
        "brauchen-learn:ich-brauche:1fb3yi0:recall:1vrjxwp",
        "brauchen-learn:du-brauchst:190b2x2:recall:wj5464",
        "brauchen-learn:er-sie-es-braucht:1ach7xx:recall:27diek",
        "brauchen-learn:wir-brauchen:xlz1e7:recall:6jqx1h",
        "brauchen-learn:ihr-braucht:1965e4t:recall:10nl1gg",
        "brauchen-learn:sie-sie-brauchen:1ne5msx:recall:t8clrz"
      ]),
    },
    {
      "id": "brauchen-practice",
      "title": "Практика brauchen",
      "objective": "Введіть лише пропущену форму brauchen у кожному реченні.",
      "mode": "input",
      "chapter": "Потребувати · brauchen",
      "phase": "Практика",
      "progressId": "brauchen-practice",
      cards: selectCards(cardsByKey, [
        "brauchen-practice:brauche:10q9juw:cloze:12vodvx",
        "brauchen-practice:brauchst:1u1n4s2:cloze:cjez1p",
        "brauchen-practice:braucht:fo0ety:cloze:1gey3pe",
        "brauchen-practice:brauchen:k1hcq5:cloze:1hmtket",
        "brauchen-practice:braucht:nv2b6m:cloze:1s7e4py",
        "brauchen-practice:brauchen:zctv74:cloze:gq0kh5"
      ]),
    },
  ],
};
