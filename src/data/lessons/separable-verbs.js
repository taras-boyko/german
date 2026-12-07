import { selectCards } from "../shared.js";

const shared_0 = [{"role":"first","text":"Ich"},{"role":"verb","text":"stehe"},{"role":"middle","text":"um sieben Uhr"},{"role":"end","text":"auf"}];
const shared_1 = [shared_0];
const shared_2 = [{"role":"first","text":"Ich"},{"role":"verb","text":"rufe"},{"role":"middle","text":"dich später"},{"role":"end","text":"an"}];
const shared_3 = [shared_2];
const shared_4 = [{"role":"first","text":"Wir"},{"role":"verb","text":"kaufen"},{"role":"middle","text":"heute im Supermarkt"},{"role":"end","text":"ein"}];
const shared_5 = [shared_4];
const shared_6 = [{"role":"first","text":"Der Zug"},{"role":"verb","text":"fährt"},{"role":"middle","text":"um neun Uhr"},{"role":"end","text":"ab"}];
const shared_7 = [shared_6];
const shared_8 = [{"role":"first","text":"Der Bus"},{"role":"verb","text":"kommt"},{"role":"middle","text":"in fünf Minuten"},{"role":"end","text":"an"}];
const shared_9 = [shared_8];
const shared_10 = [{"role":"first","text":"Ich"},{"role":"verb","text":"hole"},{"role":"middle","text":"meine Freundin vom Bahnhof"},{"role":"end","text":"ab"}];
const shared_11 = [shared_10];
const shared_12 = [{"role":"first","text":"Wir"},{"role":"verb","text":"steigen"},{"role":"middle","text":"am Alexanderplatz"},{"role":"end","text":"aus"}];
const shared_13 = [shared_12];
const shared_14 = [{"role":"first","text":"Sie"},{"role":"verb","text":"steigen"},{"role":"middle","text":"in München"},{"role":"end","text":"um"}];
const shared_15 = [shared_14];
const shared_16 = [{"role":"first","text":"Ich"},{"role":"verb","text":"bringe"},{"role":"middle","text":"meine Tasche"},{"role":"end","text":"mit"}];
const shared_17 = [shared_16];
const shared_18 = [{"role":"first","text":"Er"},{"role":"verb","text":"sieht"},{"role":"middle","text":"am Abend"},{"role":"end","text":"fern"}];
const shared_19 = [shared_18];
const shared_20 = [{"role":"first","text":"Ich"},{"role":"verb","text":"stehe"},{"role":"middle","text":"früh"},{"role":"end","text":"auf"}];
const shared_21 = [shared_20];
const shared_22 = [{"role":"link","text":"weil"},{"role":"middle","text":"ich früh"},{"role":"end","text":"aufstehe"}];
const shared_23 = [shared_22];
const shared_24 = [{"role":"first","text":"Ich"},{"role":"verb","text":"kann"},{"role":"middle","text":"früh"},{"role":"end","text":"aufstehen"}];
const shared_25 = [shared_24];
const shared_26 = [{"role":"first","text":"Ich"},{"role":"verb","text":"verstehe"},{"role":"middle","text":"die Aufgabe"}];
const shared_27 = [shared_26];

const cardsByKey = {
  "separable-verbs-learn:aufstehen:452qxr:recall:cbg654": {"word":"aufstehen","translation":"вставати","category":"TRENNBARES VERB · AUF","example":"Ich stehe um sieben Uhr auf.","exampleTranslation":"Я встаю о сьомій годині.","structure":shared_1,"id":"separable-verbs-learn:aufstehen:452qxr:recall:cbg654","targetId":"separable-verbs-learn:aufstehen:452qxr","type":"recall","promptText":"вставати","response":{"mode":"text","scope":"word","accepted":["aufstehen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:anrufen:11hy8gi:recall:s3smuh": {"word":"anrufen","translation":"телефонувати","category":"TRENNBARES VERB · AN","example":"Ich rufe dich später an.","exampleTranslation":"Я подзвоню тобі пізніше.","structure":shared_3,"id":"separable-verbs-learn:anrufen:11hy8gi:recall:s3smuh","targetId":"separable-verbs-learn:anrufen:11hy8gi","type":"recall","promptText":"телефонувати","response":{"mode":"text","scope":"word","accepted":["anrufen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:einkaufen:1d8h7v6:recall:8kbic6": {"word":"einkaufen","translation":"робити покупки","category":"TRENNBARES VERB · EIN","example":"Wir kaufen heute im Supermarkt ein.","exampleTranslation":"Ми сьогодні робимо покупки в супермаркеті.","structure":shared_5,"id":"separable-verbs-learn:einkaufen:1d8h7v6:recall:8kbic6","targetId":"separable-verbs-learn:einkaufen:1d8h7v6","type":"recall","promptText":"робити покупки","response":{"mode":"text","scope":"word","accepted":["einkaufen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:abfahren:jbuy4c:recall:omcyjf": {"word":"abfahren","translation":"відправлятися","category":"TRENNBARES VERB · AB","example":"Der Zug fährt um neun Uhr ab.","exampleTranslation":"Потяг відправляється о дев'ятій годині.","structure":shared_7,"id":"separable-verbs-learn:abfahren:jbuy4c:recall:omcyjf","targetId":"separable-verbs-learn:abfahren:jbuy4c","type":"recall","promptText":"відправлятися","response":{"mode":"text","scope":"word","accepted":["abfahren"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:ankommen:15ohe8n:recall:c9d62g": {"word":"ankommen","translation":"прибувати","category":"TRENNBARES VERB · AN","example":"Der Bus kommt in fünf Minuten an.","exampleTranslation":"Автобус прибуде через п'ять хвилин.","structure":shared_9,"id":"separable-verbs-learn:ankommen:15ohe8n:recall:c9d62g","targetId":"separable-verbs-learn:ankommen:15ohe8n","type":"recall","promptText":"прибувати","response":{"mode":"text","scope":"word","accepted":["ankommen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:abholen:13fj4gn:recall:y1z4vo": {"word":"abholen","translation":"забирати / зустрічати","category":"TRENNBARES VERB · AB","example":"Ich hole meine Freundin vom Bahnhof ab.","exampleTranslation":"Я зустрічаю подругу на вокзалі.","structure":shared_11,"id":"separable-verbs-learn:abholen:13fj4gn:recall:y1z4vo","targetId":"separable-verbs-learn:abholen:13fj4gn","type":"recall","promptText":"забирати / зустрічати","response":{"mode":"text","scope":"word","accepted":["abholen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:aussteigen:lmhkib:recall:40p9z0": {"word":"aussteigen","translation":"виходити (з транспорту)","category":"TRENNBARES VERB · AUS","example":"Wir steigen am Alexanderplatz aus.","exampleTranslation":"Ми виходимо на Александерплац.","structure":shared_13,"id":"separable-verbs-learn:aussteigen:lmhkib:recall:40p9z0","targetId":"separable-verbs-learn:aussteigen:lmhkib","type":"recall","promptText":"виходити (з транспорту)","response":{"mode":"text","scope":"word","accepted":["aussteigen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:umsteigen:14ne98u:recall:12j0ly": {"word":"umsteigen","translation":"пересідати","category":"TRENNBARES VERB · UM","example":"Sie steigen in München um.","exampleTranslation":"Вони пересаджуються в Мюнхені.","structure":shared_15,"id":"separable-verbs-learn:umsteigen:14ne98u:recall:12j0ly","targetId":"separable-verbs-learn:umsteigen:14ne98u","type":"recall","promptText":"пересідати","response":{"mode":"text","scope":"word","accepted":["umsteigen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:mitbringen:1cfiwhb:recall:nosldb": {"word":"mitbringen","translation":"приносити із собою","category":"TRENNBARES VERB · MIT","example":"Ich bringe meine Tasche mit.","exampleTranslation":"Я беру із собою сумку.","structure":shared_17,"id":"separable-verbs-learn:mitbringen:1cfiwhb:recall:nosldb","targetId":"separable-verbs-learn:mitbringen:1cfiwhb","type":"recall","promptText":"приносити із собою","response":{"mode":"text","scope":"word","accepted":["mitbringen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-learn:fernsehen:1pr5rha:recall:1mkq2ne": {"word":"fernsehen","translation":"дивитися телевізор","category":"TRENNBARES VERB · FERN","example":"Er sieht am Abend fern.","exampleTranslation":"Він дивиться телевізор увечері.","structure":shared_19,"id":"separable-verbs-learn:fernsehen:1pr5rha:recall:1mkq2ne","targetId":"separable-verbs-learn:fernsehen:1pr5rha","type":"recall","promptText":"дивитися телевізор","response":{"mode":"text","scope":"word","accepted":["fernsehen"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-statements-practice:ich-stehe-um-sieben-uhr-auf:a6ph4j:sentence-build:1dxkpv1": {"word":"Ich stehe um sieben Uhr auf.","translation":"Я встаю о сьомій годині.","category":"TRENNBARE VERBEN · SATZBILDUNG","prompt":"ich / um sieben Uhr / aufstehen.","example":"ich / um sieben Uhr / aufstehen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich stehe um sieben Uhr auf.","answerTranslation":"Я встаю о сьомій годині.","practiceType":"sentence","structure":shared_1,"id":"separable-verbs-statements-practice:ich-stehe-um-sieben-uhr-auf:a6ph4j:sentence-build:1dxkpv1","targetId":"separable-verbs-statements-practice:ich-stehe-um-sieben-uhr-auf:a6ph4j","type":"sentence-build","explanation":"Aufstehen має trennbares Präfix: stehe стоїть на другому місці, а auf іде в самий кінець речення, після um sieben Uhr.","promptText":"ich / um sieben Uhr / aufstehen.","response":{"mode":"text","scope":"sentence","accepted":["Ich stehe um sieben Uhr auf."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-statements-practice:ich-rufe-dich-spater-an:seeclz:sentence-build:1pz9e2k": {"word":"Ich rufe dich später an.","translation":"Я подзвоню тобі пізніше.","category":"TRENNBARE VERBEN · SATZBILDUNG","prompt":"ich / dich / später / anrufen.","example":"ich / dich / später / anrufen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich rufe dich später an.","answerTranslation":"Я подзвоню тобі пізніше.","practiceType":"sentence","structure":shared_3,"id":"separable-verbs-statements-practice:ich-rufe-dich-spater-an:seeclz:sentence-build:1pz9e2k","targetId":"separable-verbs-statements-practice:ich-rufe-dich-spater-an:seeclz","type":"sentence-build","explanation":"Anrufen має trennbares Präfix: rufe стоїть на другому місці, а an — у кінці, після dich і später.","promptText":"ich / dich / später / anrufen.","response":{"mode":"text","scope":"sentence","accepted":["Ich rufe dich später an."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-statements-practice:wir-kaufen-heute-im-supermarkt-ein:1kyvdz2:sentence-build:1thioy": {"word":"Wir kaufen heute im Supermarkt ein.","translation":"Ми сьогодні робимо покупки в супермаркеті.","category":"TRENNBARE VERBEN · SATZBILDUNG","prompt":"wir / heute / im Supermarkt / einkaufen.","example":"wir / heute / im Supermarkt / einkaufen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Wir kaufen heute im Supermarkt ein.","answerTranslation":"Ми сьогодні робимо покупки в супермаркеті.","practiceType":"sentence","structure":shared_5,"id":"separable-verbs-statements-practice:wir-kaufen-heute-im-supermarkt-ein:1kyvdz2:sentence-build:1thioy","targetId":"separable-verbs-statements-practice:wir-kaufen-heute-im-supermarkt-ein:1kyvdz2","type":"sentence-build","explanation":"Einkaufen має trennbares Präfix: kaufen стоїть на другому місці, а ein — у кінці, після heute і im Supermarkt.","promptText":"wir / heute / im Supermarkt / einkaufen.","response":{"mode":"text","scope":"sentence","accepted":["Wir kaufen heute im Supermarkt ein."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-statements-practice:der-zug-fahrt-um-neun-uhr-ab:14zih2n:sentence-build:wptapc": {"word":"Der Zug fährt um neun Uhr ab.","translation":"Потяг відправляється о дев'ятій годині.","category":"TRENNBARE VERBEN · SATZBILDUNG","prompt":"der Zug / um neun Uhr / abfahren.","example":"der Zug / um neun Uhr / abfahren.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Der Zug fährt um neun Uhr ab.","answerTranslation":"Потяг відправляється о дев'ятій годині.","practiceType":"sentence","structure":shared_7,"id":"separable-verbs-statements-practice:der-zug-fahrt-um-neun-uhr-ab:14zih2n:sentence-build:wptapc","targetId":"separable-verbs-statements-practice:der-zug-fahrt-um-neun-uhr-ab:14zih2n","type":"sentence-build","explanation":"Abfahren має trennbares Präfix: fährt (для er/sie/es a → ä) стоїть на другому місці, а ab — у кінці речення.","promptText":"der Zug / um neun Uhr / abfahren.","response":{"mode":"text","scope":"sentence","accepted":["Der Zug fährt um neun Uhr ab."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-statements-practice:wir-steigen-am-alexanderplatz-aus:1434jdu:sentence-build:mwpa36": {"word":"Wir steigen am Alexanderplatz aus.","translation":"Ми виходимо на Александерплац.","category":"TRENNBARE VERBEN · SATZBILDUNG","prompt":"wir / am Alexanderplatz / aussteigen.","example":"wir / am Alexanderplatz / aussteigen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Wir steigen am Alexanderplatz aus.","answerTranslation":"Ми виходимо на Александерплац.","practiceType":"sentence","structure":shared_13,"id":"separable-verbs-statements-practice:wir-steigen-am-alexanderplatz-aus:1434jdu:sentence-build:mwpa36","targetId":"separable-verbs-statements-practice:wir-steigen-am-alexanderplatz-aus:1434jdu","type":"sentence-build","explanation":"Aussteigen має trennbares Präfix: steigen стоїть на другому місці, а aus — у кінці, після am Alexanderplatz.","promptText":"wir / am Alexanderplatz / aussteigen.","response":{"mode":"text","scope":"sentence","accepted":["Wir steigen am Alexanderplatz aus."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-statements-practice:ich-hole-meine-freundin-vom-bahnhof-ab:7nqovq:sentence-build:17d44cz": {"word":"Ich hole meine Freundin vom Bahnhof ab.","translation":"Я зустрічаю подругу на вокзалі.","category":"TRENNBARE VERBEN · SATZBILDUNG","prompt":"ich / meine Freundin / vom Bahnhof / abholen.","example":"ich / meine Freundin / vom Bahnhof / abholen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich hole meine Freundin vom Bahnhof ab.","answerTranslation":"Я зустрічаю подругу на вокзалі.","practiceType":"sentence","structure":shared_11,"id":"separable-verbs-statements-practice:ich-hole-meine-freundin-vom-bahnhof-ab:7nqovq:sentence-build:17d44cz","targetId":"separable-verbs-statements-practice:ich-hole-meine-freundin-vom-bahnhof-ab:7nqovq","type":"sentence-build","explanation":"Abholen має trennbares Präfix: hole стоїть на другому місці, а ab — у кінці, після meine Freundin і vom Bahnhof.","promptText":"ich / meine Freundin / vom Bahnhof / abholen.","response":{"mode":"text","scope":"sentence","accepted":["Ich hole meine Freundin vom Bahnhof ab."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-statements-practice:sie-steigen-in-munchen-um:12t5gyb:sentence-build:1emw2mp": {"word":"Sie steigen in München um.","translation":"Вони пересаджуються в Мюнхені.","category":"TRENNBARE VERBEN · SATZBILDUNG","prompt":"sie / in München / umsteigen.","example":"sie / in München / umsteigen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Sie steigen in München um.","answerTranslation":"Вони пересаджуються в Мюнхені.","practiceType":"sentence","structure":shared_15,"id":"separable-verbs-statements-practice:sie-steigen-in-munchen-um:12t5gyb:sentence-build:1emw2mp","targetId":"separable-verbs-statements-practice:sie-steigen-in-munchen-um:12t5gyb","type":"sentence-build","explanation":"Umsteigen має trennbares Präfix: steigen стоїть на другому місці, а um — у кінці, після in München.","promptText":"sie / in München / umsteigen.","response":{"mode":"text","scope":"sentence","accepted":["Sie steigen in München um."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-statements-practice:ich-bringe-meine-tasche-mit:1530d3p:sentence-build:1nx08ui": {"word":"Ich bringe meine Tasche mit.","translation":"Я беру із собою сумку.","category":"TRENNBARE VERBEN · SATZBILDUNG","prompt":"ich / meine Tasche / mitbringen.","example":"ich / meine Tasche / mitbringen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich bringe meine Tasche mit.","answerTranslation":"Я беру із собою сумку.","practiceType":"sentence","structure":shared_17,"id":"separable-verbs-statements-practice:ich-bringe-meine-tasche-mit:1530d3p:sentence-build:1nx08ui","targetId":"separable-verbs-statements-practice:ich-bringe-meine-tasche-mit:1530d3p","type":"sentence-build","explanation":"Mitbringen має trennbares Präfix: bringe стоїть на другому місці, а mit — у кінці, після meine Tasche.","promptText":"ich / meine Tasche / mitbringen.","response":{"mode":"text","scope":"sentence","accepted":["Ich bringe meine Tasche mit."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-patterns-learn:hauptsatz-ich-stehe-fruh-auf:344v12:recall:1d12v58": {"word":"Hauptsatz: Ich stehe früh auf.","translation":"Головне речення: префікс іде в кінець.","category":"TRENNBARE VERBEN · HAUPTSATZ","example":"aufstehen → ich stehe auf","exampleTranslation":"У головному реченні відмінюється лише основа, а префікс стоїть наприкінці.","structure":shared_21,"id":"separable-verbs-patterns-learn:hauptsatz-ich-stehe-fruh-auf:344v12:recall:1d12v58","targetId":"separable-verbs-patterns-learn:hauptsatz-ich-stehe-fruh-auf:344v12","type":"recall","promptText":"Головне речення: префікс іде в кінець.","response":{"mode":"text","scope":"phrase","accepted":["Hauptsatz: Ich stehe früh auf."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-patterns-learn:weil-ich-fruh-aufstehe:69jgwk:recall:ts33t": {"word":"..., weil ich früh aufstehe.","translation":"Підрядне речення: дієслово не розділяється.","category":"TRENNBARE VERBEN · NEBENSATZ","example":"weil ich früh aufstehe","exampleTranslation":"У підрядному реченні відмінювана форма з префіксом стоїть разом у кінці.","structure":shared_23,"id":"separable-verbs-patterns-learn:weil-ich-fruh-aufstehe:69jgwk:recall:ts33t","targetId":"separable-verbs-patterns-learn:weil-ich-fruh-aufstehe:69jgwk","type":"recall","promptText":"Підрядне речення: дієслово не розділяється.","response":{"mode":"text","scope":"phrase","accepted":["..., weil ich früh aufstehe."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-patterns-learn:ich-kann-fruh-aufstehen:fss7qq:recall:1o7p5km": {"word":"Ich kann früh aufstehen.","translation":"З модальним дієсловом інфінітив не розділяється.","category":"TRENNBARE VERBEN · MODALVERB","example":"kann + aufstehen","exampleTranslation":"Відмінюване модальне дієслово стоїть на другому місці, а повний інфінітив — у кінці.","structure":shared_25,"id":"separable-verbs-patterns-learn:ich-kann-fruh-aufstehen:fss7qq:recall:1o7p5km","targetId":"separable-verbs-patterns-learn:ich-kann-fruh-aufstehen:fss7qq","type":"recall","promptText":"З модальним дієсловом інфінітив не розділяється.","response":{"mode":"text","scope":"phrase","accepted":["Ich kann früh aufstehen."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-patterns-learn:ich-verstehe-die-aufgabe:sif0il:recall:1oyb2vc": {"word":"Ich verstehe die Aufgabe.","translation":"Невідокремлюване дієслово: префікс не відділяється.","category":"NICHT TRENNBAR · VER-","example":"verstehen → ich verstehe","exampleTranslation":"Префікси be-, emp-, ent-, er-, ge-, miss-, ver-, zer- зазвичай не відокремлюються.","structure":shared_27,"id":"separable-verbs-patterns-learn:ich-verstehe-die-aufgabe:sif0il:recall:1oyb2vc","targetId":"separable-verbs-patterns-learn:ich-verstehe-die-aufgabe:sif0il","type":"recall","promptText":"Невідокремлюване дієслово: префікс не відділяється.","response":{"mode":"text","scope":"phrase","accepted":["Ich verstehe die Aufgabe."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-context-practice:warum-rufst-du-mich-nicht-an:vq251l:sentence-build:jzs6uf": {"word":"Warum rufst du mich nicht an?","translation":"Чому ти мені не телефонуєш?","category":"TRENNBARE VERBEN · W-FRAGE","prompt":"warum / du / mich / nicht / anrufen?","example":"warum / du / mich / nicht / anrufen?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Warum rufst du mich nicht an?","answerTranslation":"Чому ти мені не телефонуєш?","practiceType":"sentence","structure":[[{"role":"first","text":"Warum"},{"role":"verb","text":"rufst"},{"role":"middle","text":"du mich nicht"},{"role":"end","text":"an"}]],"id":"separable-verbs-context-practice:warum-rufst-du-mich-nicht-an:vq251l:sentence-build:jzs6uf","targetId":"separable-verbs-context-practice:warum-rufst-du-mich-nicht-an:vq251l","type":"sentence-build","explanation":"У W-Frage warum стоїть першим, rufst — другим, далі du mich nicht. Префікс an від anrufen іде в самий кінець, після nicht.","promptText":"warum / du / mich / nicht / anrufen?","response":{"mode":"text","scope":"sentence","accepted":["Warum rufst du mich nicht an?"],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-context-practice:er-sieht-am-abend-fern:19g13og:sentence-build:1bcio3c": {"word":"Er sieht am Abend fern.","translation":"Він дивиться телевізор увечері.","category":"TRENNBARE VERBEN · HAUPTSATZ","prompt":"er / am Abend / fernsehen.","example":"er / am Abend / fernsehen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Er sieht am Abend fern.","answerTranslation":"Він дивиться телевізор увечері.","practiceType":"sentence","structure":shared_19,"id":"separable-verbs-context-practice:er-sieht-am-abend-fern:19g13og:sentence-build:1bcio3c","targetId":"separable-verbs-context-practice:er-sieht-am-abend-fern:19g13og","type":"sentence-build","explanation":"Fernsehen має trennbares Präfix: sieht (для er e → ie) стоїть на другому місці, а fern — у кінці, після am Abend.","promptText":"er / am Abend / fernsehen.","response":{"mode":"text","scope":"sentence","accepted":["Er sieht am Abend fern."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-context-practice:der-bus-kommt-in-funf-minuten-an:1ddwcq5:sentence-build:wj887w": {"word":"Der Bus kommt in fünf Minuten an.","translation":"Автобус прибуде через п'ять хвилин.","category":"TRENNBARE VERBEN · HAUPTSATZ","prompt":"der Bus / in fünf Minuten / ankommen.","example":"der Bus / in fünf Minuten / ankommen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Der Bus kommt in fünf Minuten an.","answerTranslation":"Автобус прибуде через п'ять хвилин.","practiceType":"sentence","structure":shared_9,"id":"separable-verbs-context-practice:der-bus-kommt-in-funf-minuten-an:1ddwcq5:sentence-build:wj887w","targetId":"separable-verbs-context-practice:der-bus-kommt-in-funf-minuten-an:1ddwcq5","type":"sentence-build","explanation":"Ankommen має trennbares Präfix: kommt стоїть на другому місці, а an — у кінці, після in fünf Minuten.","promptText":"der Bus / in fünf Minuten / ankommen.","response":{"mode":"text","scope":"sentence","accepted":["Der Bus kommt in fünf Minuten an."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-context-practice:wir-konnen-um-acht-uhr-aufstehen:z26kzi:sentence-build:k1u4hr": {"word":"Wir können um acht Uhr aufstehen.","translation":"Ми можемо встати о восьмій годині.","category":"TRENNBARE VERBEN · MODALVERB","prompt":"wir / um acht Uhr / aufstehen / können.","example":"wir / um acht Uhr / aufstehen / können.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Wir können um acht Uhr aufstehen.","answerTranslation":"Ми можемо встати о восьмій годині.","practiceType":"sentence","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"können"},{"role":"middle","text":"um acht Uhr"},{"role":"end","text":"aufstehen"}]],"id":"separable-verbs-context-practice:wir-konnen-um-acht-uhr-aufstehen:z26kzi:sentence-build:k1u4hr","targetId":"separable-verbs-context-practice:wir-konnen-um-acht-uhr-aufstehen:z26kzi","type":"sentence-build","explanation":"Модальне können стоїть на другому місці, а aufstehen як Infinitiv лишається цілим у кінці речення, без відокремлення префікса.","promptText":"wir / um acht Uhr / aufstehen / können.","response":{"mode":"text","scope":"sentence","accepted":["Wir können um acht Uhr aufstehen."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-context-practice:ich-kann-meine-freundin-vom-bahnhof-abholen:vp87kh:sentence-build:1gpbcwz": {"word":"Ich kann meine Freundin vom Bahnhof abholen.","translation":"Я можу зустріти подругу на вокзалі.","category":"TRENNBARE VERBEN · MODALVERB","prompt":"ich / meine Freundin / vom Bahnhof / abholen / können.","example":"ich / meine Freundin / vom Bahnhof / abholen / können.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich kann meine Freundin vom Bahnhof abholen.","answerTranslation":"Я можу зустріти подругу на вокзалі.","practiceType":"sentence","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"kann"},{"role":"middle","text":"meine Freundin vom Bahnhof"},{"role":"end","text":"abholen"}]],"id":"separable-verbs-context-practice:ich-kann-meine-freundin-vom-bahnhof-abholen:vp87kh:sentence-build:1gpbcwz","targetId":"separable-verbs-context-practice:ich-kann-meine-freundin-vom-bahnhof-abholen:vp87kh","type":"sentence-build","explanation":"Модальне kann стоїть на другому місці, а abholen як Infinitiv лишається цілим у кінці речення, а не hole … ab.","promptText":"ich / meine Freundin / vom Bahnhof / abholen / können.","response":{"mode":"text","scope":"sentence","accepted":["Ich kann meine Freundin vom Bahnhof abholen."],"caseSensitive":false,"punctuationSensitive":false}},
  "separable-verbs-context-practice:ich-bleibe-zu-hause-weil-ich-fruh-aufstehe:mbtia9:sentence-build:8kvxr7": {"word":"Ich bleibe zu Hause, weil ich früh aufstehe.","translation":"Я залишаюся вдома, бо рано встаю.","category":"TRENNBARE VERBEN · NEBENSATZ","prompt":"ich / zu Hause / bleiben / weil / ich / früh / aufstehen.","example":"ich / zu Hause / bleiben / weil / ich / früh / aufstehen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich bleibe zu Hause, weil ich früh aufstehe.","answerTranslation":"Я залишаюся вдома, бо рано встаю.","practiceType":"sentence","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"bleibe"},{"role":"middle","text":"zu Hause"}],shared_22],"id":"separable-verbs-context-practice:ich-bleibe-zu-hause-weil-ich-fruh-aufstehe:mbtia9:sentence-build:8kvxr7","targetId":"separable-verbs-context-practice:ich-bleibe-zu-hause-weil-ich-fruh-aufstehe:mbtia9","type":"sentence-build","explanation":"У Nebensatz з weil дієслово йде в кінець, і префікс з’єднується з ним: weil ich früh aufstehe, а не stehe … auf. Перед weil ставиться кома.","promptText":"ich / zu Hause / bleiben / weil / ich / früh / aufstehen.","response":{"mode":"text","scope":"sentence","accepted":["Ich bleibe zu Hause, weil ich früh aufstehe."],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"aufstehen","translation":"вставати","category":"TRENNBARES VERB · AUF","example":"Ich stehe um sieben Uhr auf.","exampleTranslation":"Я встаю о сьомій годині.","structure":shared_1},
  {"word":"anrufen","translation":"телефонувати","category":"TRENNBARES VERB · AN","example":"Ich rufe dich später an.","exampleTranslation":"Я подзвоню тобі пізніше.","structure":shared_3},
  {"word":"einkaufen","translation":"робити покупки","category":"TRENNBARES VERB · EIN","example":"Wir kaufen heute im Supermarkt ein.","exampleTranslation":"Ми сьогодні робимо покупки в супермаркеті.","structure":shared_5},
  {"word":"abfahren","translation":"відправлятися","category":"TRENNBARES VERB · AB","example":"Der Zug fährt um neun Uhr ab.","exampleTranslation":"Потяг відправляється о дев'ятій годині.","structure":shared_7},
  {"word":"ankommen","translation":"прибувати","category":"TRENNBARES VERB · AN","example":"Der Bus kommt in fünf Minuten an.","exampleTranslation":"Автобус прибуде через п'ять хвилин.","structure":shared_9},
  {"word":"abholen","translation":"забирати / зустрічати","category":"TRENNBARES VERB · AB","example":"Ich hole meine Freundin vom Bahnhof ab.","exampleTranslation":"Я зустрічаю подругу на вокзалі.","structure":shared_11},
  {"word":"aussteigen","translation":"виходити (з транспорту)","category":"TRENNBARES VERB · AUS","example":"Wir steigen am Alexanderplatz aus.","exampleTranslation":"Ми виходимо на Александерплац.","structure":shared_13},
  {"word":"umsteigen","translation":"пересідати","category":"TRENNBARES VERB · UM","example":"Sie steigen in München um.","exampleTranslation":"Вони пересаджуються в Мюнхені.","structure":shared_15},
  {"word":"mitbringen","translation":"приносити із собою","category":"TRENNBARES VERB · MIT","example":"Ich bringe meine Tasche mit.","exampleTranslation":"Я беру із собою сумку.","structure":shared_17},
  {"word":"fernsehen","translation":"дивитися телевізор","category":"TRENNBARES VERB · FERN","example":"Er sieht am Abend fern.","exampleTranslation":"Він дивиться телевізор увечері.","structure":shared_19},
  {"word":"Hauptsatz: Ich stehe früh auf.","translation":"Головне речення: префікс іде в кінець.","category":"TRENNBARE VERBEN · HAUPTSATZ","example":"aufstehen → ich stehe auf","exampleTranslation":"У головному реченні відмінюється лише основа, а префікс стоїть наприкінці.","structure":shared_21},
  {"word":"..., weil ich früh aufstehe.","translation":"Підрядне речення: дієслово не розділяється.","category":"TRENNBARE VERBEN · NEBENSATZ","example":"weil ich früh aufstehe","exampleTranslation":"У підрядному реченні відмінювана форма з префіксом стоїть разом у кінці.","structure":shared_23},
  {"word":"Ich kann früh aufstehen.","translation":"З модальним дієсловом інфінітив не розділяється.","category":"TRENNBARE VERBEN · MODALVERB","example":"kann + aufstehen","exampleTranslation":"Відмінюване модальне дієслово стоїть на другому місці, а повний інфінітив — у кінці.","structure":shared_25},
  {"word":"Ich verstehe die Aufgabe.","translation":"Невідокремлюване дієслово: префікс не відділяється.","category":"NICHT TRENNBAR · VER-","example":"verstehen → ich verstehe","exampleTranslation":"Префікси be-, emp-, ent-, er-, ge-, miss-, ver-, zer- зазвичай не відокремлюються.","structure":shared_27}
];

export default {
  "title": "Дієслова з відокремлюваними префіксами",
  "label": "Дієслова з відокремлюваними префіксами",
  "badge": "auf",
  "tip": "In a main clause, conjugate the verb stem and put the separable prefix at the end.",
  "guide": {
    "title": "Відокремлювані дієслова",
    "intro": "Багато німецьких дієслів мають префікс, який у головному реченні відокремлюється та переходить у кінець. Вивчайте дієслово як одну одиницю: aufstehen, anrufen, einkaufen.",
    "rules": [
      {
        "title": "У головному реченні префікс відокремлюється",
        "detail": "Відмінюється основа, а префікс стоїть у кінці речення.",
        "formula": "Ich stehe früh auf. · Der Zug fährt ab.",
        "visual": {
          "structure": shared_21
        }
      },
      {
        "title": "У питанні префікс теж у кінці",
        "detail": "Відмінювана основа стоїть після W-слова або на початку питання ja/nein.",
        "formula": "Warum rufst du mich an?",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Warum"
              },
              {
                "role": "verb",
                "text": "rufst"
              },
              {
                "role": "middle",
                "text": "du mich"
              },
              {
                "role": "end",
                "text": "an"
              }
            ]
          ]
        }
      },
      {
        "title": "У підрядному реченні дієслово не розділяється",
        "detail": "Після weil, dass та інших сполучників повна відмінювана форма стоїть наприкінці.",
        "formula": "..., weil ich früh aufstehe.",
        "visual": {
          "structure": shared_23
        }
      },
      {
        "title": "З модальним дієсловом інфінітив не розділяється",
        "detail": "Модальне дієслово відмінюється, а повний інфінітив стоїть наприкінці.",
        "formula": "Wir können früh aufstehen.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Wir"
              },
              {
                "role": "verb",
                "text": "können"
              },
              {
                "role": "middle",
                "text": "früh"
              },
              {
                "role": "end",
                "text": "aufstehen"
              }
            ]
          ]
        }
      },
      {
        "title": "Не всі префіксальні дієслова відокремлюються",
        "detail": "be-, emp-, ent-, er-, ge-, miss-, ver-, zer- зазвичай невідокремлювані.",
        "formula": "Ich verstehe die Aufgabe. · Wir besuchen Freunde.",
        "visual": {
          "structure": shared_27
        }
      }
    ]
  },
  "id": "separable-verbs",
  "catalog": {"title":"Дієслова з відокремлюваними префіксами","germanTitle":"Trennbare Verben","outcome":"Правильно розміщувати відокремлювані префікси в різних типах речень.","className":"Синтаксис"},
  cards,
  stages: [
    {
      "id": "separable-verbs-learn",
      "title": "Вивчення відокремлюваних дієслів",
      "objective": "Вивчіть поширені дієслова A1 з відокремлюваними префіксами й повними прикладами головних речень.",
      "mode": "learn",
      "chapter": "Відокремлювані дієслова",
      "phase": "Вивчення",
      "progressId": "separable-verbs-learn",
      cards: selectCards(cardsByKey, [
        "separable-verbs-learn:aufstehen:452qxr:recall:cbg654",
        "separable-verbs-learn:anrufen:11hy8gi:recall:s3smuh",
        "separable-verbs-learn:einkaufen:1d8h7v6:recall:8kbic6",
        "separable-verbs-learn:abfahren:jbuy4c:recall:omcyjf",
        "separable-verbs-learn:ankommen:15ohe8n:recall:c9d62g",
        "separable-verbs-learn:abholen:13fj4gn:recall:y1z4vo",
        "separable-verbs-learn:aussteigen:lmhkib:recall:40p9z0",
        "separable-verbs-learn:umsteigen:14ne98u:recall:12j0ly",
        "separable-verbs-learn:mitbringen:1cfiwhb:recall:nosldb",
        "separable-verbs-learn:fernsehen:1pr5rha:recall:1mkq2ne"
      ]),
    },
    {
      "id": "separable-verbs-statements-practice",
      "title": "Практика головних речень",
      "objective": "Побудуйте головні речення: відмінюйте основу на другому місці й перенесіть префікс у кінець.",
      "mode": "input",
      "chapter": "Головні речення",
      "phase": "Практика",
      "progressId": "separable-verbs-statements-practice",
      cards: selectCards(cardsByKey, [
        "separable-verbs-statements-practice:ich-stehe-um-sieben-uhr-auf:a6ph4j:sentence-build:1dxkpv1",
        "separable-verbs-statements-practice:ich-rufe-dich-spater-an:seeclz:sentence-build:1pz9e2k",
        "separable-verbs-statements-practice:wir-kaufen-heute-im-supermarkt-ein:1kyvdz2:sentence-build:1thioy",
        "separable-verbs-statements-practice:der-zug-fahrt-um-neun-uhr-ab:14zih2n:sentence-build:wptapc",
        "separable-verbs-statements-practice:wir-steigen-am-alexanderplatz-aus:1434jdu:sentence-build:mwpa36",
        "separable-verbs-statements-practice:ich-hole-meine-freundin-vom-bahnhof-ab:7nqovq:sentence-build:17d44cz",
        "separable-verbs-statements-practice:sie-steigen-in-munchen-um:12t5gyb:sentence-build:1emw2mp",
        "separable-verbs-statements-practice:ich-bringe-meine-tasche-mit:1530d3p:sentence-build:1nx08ui"
      ]),
    },
    {
      "id": "separable-verbs-patterns-learn",
      "title": "Коли дієслово не розділяється",
      "objective": "Порівняйте головні й підрядні речення, інфінітиви з модальними дієсловами та невідокремлювані дієслова.",
      "mode": "learn",
      "chapter": "Коли відокремлювати префікс",
      "phase": "Вивчення",
      "progressId": "separable-verbs-patterns-learn",
      cards: selectCards(cardsByKey, [
        "separable-verbs-patterns-learn:hauptsatz-ich-stehe-fruh-auf:344v12:recall:1d12v58",
        "separable-verbs-patterns-learn:weil-ich-fruh-aufstehe:69jgwk:recall:ts33t",
        "separable-verbs-patterns-learn:ich-kann-fruh-aufstehen:fss7qq:recall:1o7p5km",
        "separable-verbs-patterns-learn:ich-verstehe-die-aufgabe:sif0il:recall:1oyb2vc"
      ]),
    },
    {
      "id": "separable-verbs-context-practice",
      "title": "Практика змішаних контекстів",
      "objective": "Побудуйте розповідні речення, спеціальне запитання, речення з модальними дієсловами й підрядне речення.",
      "mode": "input",
      "chapter": "Змішані контексти",
      "phase": "Практика",
      "progressId": "separable-verbs-context-practice",
      cards: selectCards(cardsByKey, [
        "separable-verbs-context-practice:warum-rufst-du-mich-nicht-an:vq251l:sentence-build:jzs6uf",
        "separable-verbs-context-practice:er-sieht-am-abend-fern:19g13og:sentence-build:1bcio3c",
        "separable-verbs-context-practice:der-bus-kommt-in-funf-minuten-an:1ddwcq5:sentence-build:wj887w",
        "separable-verbs-context-practice:wir-konnen-um-acht-uhr-aufstehen:z26kzi:sentence-build:k1u4hr",
        "separable-verbs-context-practice:ich-kann-meine-freundin-vom-bahnhof-abholen:vp87kh:sentence-build:1gpbcwz",
        "separable-verbs-context-practice:ich-bleibe-zu-hause-weil-ich-fruh-aufstehe:mbtia9:sentence-build:8kvxr7"
      ]),
    },
  ],
};
