import { selectCards } from "../shared.js";

const shared_0 = [{"role":"first","text":"Der Mann"},{"role":"verb","text":"ist"},{"role":"middle","text":"da"}];
const shared_1 = [shared_0];
const shared_2 = [{"role":"first","text":"Das Arbeitszimmer"},{"role":"verb","text":"ist"},{"role":"middle","text":"groß"}];
const shared_3 = [shared_2];
const shared_4 = [{"role":"first","text":"Ich"},{"role":"verb","text":"fahre"},{"role":"middle","text":"heute mit dem Bus nach Hause"}];
const shared_5 = [shared_4];
const shared_6 = [{"role":"first","text":"Ich"},{"role":"verb","text":"fahre"},{"role":"middle","text":"heute wegen des Regens mit dem Bus zur Arbeit"}];
const shared_7 = [shared_6];
const shared_8 = [{"role":"first","text":"Wir"},{"role":"verb","text":"lernen"},{"role":"middle","text":"heute wegen der Prüfung zusammen in der Bibliothek"}];
const shared_9 = [shared_8];
const shared_10 = [{"role":"first","text":"Ich"},{"role":"verb","text":"mag"},{"role":"middle","text":"am Morgen Kaffee"},{"role":"end","text":"trinken"}];
const shared_11 = [shared_10];
const shared_12 = [{"role":"first","text":"Am Morgen"},{"role":"verb","text":"mag"},{"role":"middle","text":"ich Kaffee"},{"role":"end","text":"trinken"}];
const shared_13 = [shared_12];
const shared_14 = [{"role":"verb","text":"Magst"},{"role":"middle","text":"du am Morgen Kaffee"},{"role":"end","text":"trinken"}];
const shared_15 = [shared_14];
const shared_16 = [{"role":"first","text":"Was"},{"role":"verb","text":"magst"},{"role":"middle","text":"du am Morgen"},{"role":"end","text":"trinken"}];
const shared_17 = [shared_16];
const shared_18 = [{"role":"first","text":"Heute"},{"role":"verb","text":"fahre"},{"role":"middle","text":"ich mit dem Bus nach Hause"}];
const shared_19 = [shared_18];
const shared_20 = [{"role":"first","text":"Am Abend"},{"role":"verb","text":"ist"},{"role":"middle","text":"mein Bruder frei"}];
const shared_21 = [shared_20];
const shared_22 = [{"role":"first","text":"Jetzt"},{"role":"verb","text":"haben"},{"role":"middle","text":"wir ein neues Auto"}];
const shared_23 = [shared_22];
const shared_24 = [{"role":"verb","text":"Fährst"},{"role":"middle","text":"du heute mit dem Bus nach Hause"}];
const shared_25 = [shared_24];
const shared_26 = [{"role":"first","text":"Warum"},{"role":"verb","text":"fährst"},{"role":"middle","text":"du heute mit dem Bus nach Hause"}];
const shared_27 = [shared_26];
const shared_28 = [{"role":"first","text":"Wo"},{"role":"verb","text":"ist"},{"role":"middle","text":"dein Handy"}];
const shared_29 = [shared_28];
const shared_30 = [{"role":"link","text":"dass"},{"role":"middle","text":"der Termin morgen"},{"role":"end","text":"ist"}];
const shared_31 = [[{"role":"first","text":"Ich"},{"role":"verb","text":"weiß"}],shared_30];
const shared_32 = {"mode":"text","scope":"sentence","accepted":["Ich weiß, dass der Termin morgen ist."],"caseSensitive":false,"punctuationSensitive":false};
const shared_33 = {"id":"dass-simple-termin","targetId":"dass-simple","type":"sentence-build","word":"Ich weiß, dass der Termin morgen ist.","translation":"Я знаю, що зустріч завтра.","promptText":"ich / wissen / dass / der Termin / morgen / sein","support":"Я знаю, що зустріч завтра.","structure":shared_31,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_32};
const shared_34 = [{"role":"link","text":"dass"},{"role":"middle","text":"sie heute Zeit"},{"role":"end","text":"hat"}];
const shared_35 = [[{"role":"first","text":"Sie"},{"role":"verb","text":"sagt"}],shared_34];
const shared_36 = {"mode":"text","scope":"sentence","accepted":["Sie sagt, dass sie heute Zeit hat."],"caseSensitive":false,"punctuationSensitive":false};
const shared_37 = {"id":"dass-simple-zeit","targetId":"dass-simple","type":"sentence-build","word":"Sie sagt, dass sie heute Zeit hat.","translation":"Вона каже, що сьогодні має час.","promptText":"sie / sagen / dass / sie / heute Zeit / haben","support":"Вона каже, що сьогодні має час.","structure":shared_35,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_36};
const shared_38 = [{"role":"link","text":"dass"},{"role":"middle","text":"er später"},{"role":"end","text":"kommt"}];
const shared_39 = [[{"role":"first","text":"Wir"},{"role":"verb","text":"wissen"}],shared_38];
const shared_40 = {"mode":"text","scope":"sentence","accepted":["Wir wissen, dass er später kommt."],"caseSensitive":false,"punctuationSensitive":false};
const shared_41 = {"id":"dass-simple-kommen","targetId":"dass-simple","type":"sentence-build","word":"Wir wissen, dass er später kommt.","translation":"Ми знаємо, що він прийде пізніше.","promptText":"wir / wissen / dass / er / später / kommen","support":"Ми знаємо, що він прийде пізніше.","structure":shared_39,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_40};
const shared_42 = [{"role":"link","text":"dass"},{"role":"middle","text":"du heute"},{"role":"end","text":"anrufst"}];
const shared_43 = [[{"role":"first","text":"Ich"},{"role":"verb","text":"weiß"}],shared_42];
const shared_44 = {"mode":"text","scope":"sentence","accepted":["Ich weiß, dass du heute anrufst."],"caseSensitive":false,"punctuationSensitive":false};
const shared_45 = {"id":"dass-separable-anrufen","targetId":"dass-separable","type":"sentence-build","word":"Ich weiß, dass du heute anrufst.","translation":"Я знаю, що ти сьогодні зателефонуєш.","promptText":"ich / wissen / dass / du / heute / anrufen","support":"Я знаю, що ти сьогодні зателефонуєш.","structure":shared_43,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_44};
const shared_46 = [{"role":"link","text":"dass"},{"role":"middle","text":"er früh"},{"role":"end","text":"aufsteht"}];
const shared_47 = [[{"role":"first","text":"Sie"},{"role":"verb","text":"sagt"}],shared_46];
const shared_48 = {"mode":"text","scope":"sentence","accepted":["Sie sagt, dass er früh aufsteht."],"caseSensitive":false,"punctuationSensitive":false};
const shared_49 = {"id":"dass-separable-aufstehen","targetId":"dass-separable","type":"sentence-build","word":"Sie sagt, dass er früh aufsteht.","translation":"Вона каже, що він рано встає.","promptText":"sie / sagen / dass / er / früh / aufstehen","support":"Вона каже, що він рано встає.","structure":shared_47,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_48};
const shared_50 = [{"role":"link","text":"dass"},{"role":"middle","text":"sie morgen"},{"role":"end","text":"einkauft"}];
const shared_51 = [[{"role":"first","text":"Wir"},{"role":"verb","text":"wissen"}],shared_50];
const shared_52 = {"mode":"text","scope":"sentence","accepted":["Wir wissen, dass sie morgen einkauft."],"caseSensitive":false,"punctuationSensitive":false};
const shared_53 = {"id":"dass-separable-einkaufen","targetId":"dass-separable","type":"sentence-build","word":"Wir wissen, dass sie morgen einkauft.","translation":"Ми знаємо, що вона завтра робить покупки.","promptText":"wir / wissen / dass / sie / morgen / einkaufen","support":"Ми знаємо, що вона завтра робить покупки.","structure":shared_51,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_52};
const shared_54 = [{"role":"link","text":"dass"},{"role":"middle","text":"du morgen"},{"role":"end","text":"kommen kannst"}];
const shared_55 = [[{"role":"first","text":"Ich"},{"role":"verb","text":"weiß"}],shared_54];
const shared_56 = {"mode":"text","scope":"sentence","accepted":["Ich weiß, dass du morgen kommen kannst."],"caseSensitive":false,"punctuationSensitive":false};
const shared_57 = {"id":"dass-modal-kommen","targetId":"dass-modal","type":"sentence-build","word":"Ich weiß, dass du morgen kommen kannst.","translation":"Я знаю, що ти можеш прийти завтра.","promptText":"ich / wissen / dass / du / morgen / kommen / können","support":"Я знаю, що ти можеш прийти завтра.","structure":shared_55,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_56};
const shared_58 = [{"role":"link","text":"dass"},{"role":"middle","text":"sie heute"},{"role":"end","text":"lernen muss"}];
const shared_59 = [[{"role":"first","text":"Sie"},{"role":"verb","text":"sagt"}],shared_58];
const shared_60 = {"mode":"text","scope":"sentence","accepted":["Sie sagt, dass sie heute lernen muss."],"caseSensitive":false,"punctuationSensitive":false};
const shared_61 = {"id":"dass-modal-lernen","targetId":"dass-modal","type":"sentence-build","word":"Sie sagt, dass sie heute lernen muss.","translation":"Вона каже, що сьогодні мусить учитися.","promptText":"sie / sagen / dass / sie / heute / lernen / müssen","support":"Вона каже, що сьогодні мусить учитися.","structure":shared_59,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_60};
const shared_62 = [{"role":"link","text":"dass"},{"role":"middle","text":"er später"},{"role":"end","text":"arbeiten will"}];
const shared_63 = [[{"role":"first","text":"Wir"},{"role":"verb","text":"wissen"}],shared_62];
const shared_64 = {"mode":"text","scope":"sentence","accepted":["Wir wissen, dass er später arbeiten will."],"caseSensitive":false,"punctuationSensitive":false};
const shared_65 = {"id":"dass-modal-arbeiten","targetId":"dass-modal","type":"sentence-build","word":"Wir wissen, dass er später arbeiten will.","translation":"Ми знаємо, що він хоче працювати пізніше.","promptText":"wir / wissen / dass / er / später / arbeiten / wollen","support":"Ми знаємо, що він хоче працювати пізніше.","structure":shared_63,"category":"WORTFOLGE · NEBENSATZ","practiceVariants":false,"explanation":"Після dass відмінюване дієслово стоїть наприкінці підрядного речення; відокремлюваний префікс залишається з дієсловом.","response":shared_64};
const shared_66 = ["dass-simple-termin","dass-simple-zeit","dass-simple-kommen","dass-separable-anrufen","dass-separable-aufstehen","dass-separable-einkaufen","dass-modal-kommen","dass-modal-lernen","dass-modal-arbeiten"];

const cardsByKey = {
  "word-order-statements-learn:der-mann-ist-da:1o6cwd1:recall:asrzay": {"word":"Der Mann ist da.","translation":"Чоловік тут.","category":"WORTFOLGE · AUSSAGESATZ","example":"Subjekt + Verb + weitere Informationen","exampleTranslation":"У прямому розповідному реченні підмет стоїть першим, а відмінюване дієслово - другим.","structure":shared_1,"id":"word-order-statements-learn:der-mann-ist-da:1o6cwd1:recall:asrzay","targetId":"word-order-statements-learn:der-mann-ist-da:1o6cwd1","type":"recall","promptText":"Чоловік тут.","response":{"mode":"text","scope":"phrase","accepted":["Der Mann ist da."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-statements-learn:das-arbeitszimmer-ist-gro:wls4kx:recall:1r7j8md": {"word":"Das Arbeitszimmer ist groß.","translation":"Кабінет великий.","category":"WORTFOLGE · AUSSAGESATZ","example":"Subjekt + Verb + Ergänzung","exampleTranslation":"Навіть із прикметником відмінюване дієслово залишається на другому місці.","structure":shared_3,"id":"word-order-statements-learn:das-arbeitszimmer-ist-gro:wls4kx:recall:1r7j8md","targetId":"word-order-statements-learn:das-arbeitszimmer-ist-gro:wls4kx","type":"recall","promptText":"Кабінет великий.","response":{"mode":"text","scope":"phrase","accepted":["Das Arbeitszimmer ist groß."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-statements-learn:ich-fahre-heute-mit-dem-bus-nach-hause:fx8sa3:recall:dgc8cn": {"word":"Ich fahre heute mit dem Bus nach Hause.","translation":"Я сьогодні їду автобусом додому.","category":"WORTFOLGE · AUSSAGESATZ","example":"Subjekt + Verb + Temporal + Modal + Lokal","exampleTranslation":"Після дієслова інформація часто йде в порядку час - спосіб - місце.","structure":shared_5,"id":"word-order-statements-learn:ich-fahre-heute-mit-dem-bus-nach-hause:fx8sa3:recall:dgc8cn","targetId":"word-order-statements-learn:ich-fahre-heute-mit-dem-bus-nach-hause:fx8sa3","type":"recall","promptText":"Я сьогодні їду автобусом додому.","response":{"mode":"text","scope":"phrase","accepted":["Ich fahre heute mit dem Bus nach Hause."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-statements-practice:der-mann-ist-da:gxy8j1:sentence-build:jdzelf": {"word":"Der Mann ist da.","translation":"Чоловік тут.","category":"WORTFOLGE · SATZBILDUNG","prompt":"da / der Mann / sein.","example":"da / der Mann / sein.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Der Mann ist da.","answerTranslation":"Чоловік тут.","practiceType":"sentence","structure":shared_1,"id":"word-order-statements-practice:der-mann-ist-da:gxy8j1:sentence-build:jdzelf","targetId":"word-order-statements-practice:der-mann-ist-da:gxy8j1","type":"sentence-build","explanation":"У розповідному реченні дієслово стоїть на другому місці: спершу підмет der Mann, потім ist, а da — у кінці.","promptText":"da / der Mann / sein.","response":{"mode":"text","scope":"sentence","accepted":["Der Mann ist da."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-statements-practice:das-arbeitszimmer-ist-gro:h3ceps:sentence-build:1yvj3b6": {"word":"Das Arbeitszimmer ist groß.","translation":"Кабінет великий.","category":"WORTFOLGE · SATZBILDUNG","prompt":"sein / groß / das Arbeitszimmer.","example":"sein / groß / das Arbeitszimmer.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Das Arbeitszimmer ist groß.","answerTranslation":"Кабінет великий.","practiceType":"sentence","structure":shared_3,"id":"word-order-statements-practice:das-arbeitszimmer-ist-gro:h3ceps:sentence-build:1yvj3b6","targetId":"word-order-statements-practice:das-arbeitszimmer-ist-gro:h3ceps","type":"sentence-build","explanation":"Підмет das Arbeitszimmer стоїть першим, sein у формі ist — на другому місці, а прикметник groß іде в кінець.","promptText":"sein / groß / das Arbeitszimmer.","response":{"mode":"text","scope":"sentence","accepted":["Das Arbeitszimmer ist groß."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-statements-practice:ich-fahre-heute-mit-dem-bus-nach-hause:1bxtpe7:sentence-build:1aj81a8": {"word":"Ich fahre heute mit dem Bus nach Hause.","translation":"Я сьогодні їду автобусом додому.","category":"WORTFOLGE · SATZBILDUNG","prompt":"heute / ich / mit dem Bus / nach Hause / fahren.","example":"heute / ich / mit dem Bus / nach Hause / fahren.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich fahre heute mit dem Bus nach Hause.","answerTranslation":"Я сьогодні їду автобусом додому.","practiceType":"sentence","structure":shared_5,"id":"word-order-statements-practice:ich-fahre-heute-mit-dem-bus-nach-hause:1bxtpe7:sentence-build:1aj81a8","targetId":"word-order-statements-practice:ich-fahre-heute-mit-dem-bus-nach-hause:1bxtpe7","type":"sentence-build","explanation":"Дієслово fahre стоїть на другому місці після ich. Далі TeKaMoLo: спершу час (heute), потім спосіб (mit dem Bus), наприкінці місце (nach Hause).","promptText":"heute / ich / mit dem Bus / nach Hause / fahren.","response":{"mode":"text","scope":"sentence","accepted":["Ich fahre heute mit dem Bus nach Hause."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-statements-practice:meine-schwester-ist-schon-studentin:1ap5a6i:sentence-build:ilo36m": {"word":"Meine Schwester ist schon Studentin.","translation":"Моя сестра вже студентка.","category":"WORTFOLGE · SATZBILDUNG","prompt":"schon / meine Schwester / Studentin / sein.","example":"schon / meine Schwester / Studentin / sein.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Meine Schwester ist schon Studentin.","answerTranslation":"Моя сестра вже студентка.","practiceType":"sentence","structure":[[{"role":"first","text":"Meine Schwester"},{"role":"verb","text":"ist"},{"role":"middle","text":"schon Studentin"}]],"id":"word-order-statements-practice:meine-schwester-ist-schon-studentin:1ap5a6i:sentence-build:ilo36m","targetId":"word-order-statements-practice:meine-schwester-ist-schon-studentin:1ap5a6i","type":"sentence-build","explanation":"Підмет meine Schwester стоїть першим, ist — на другому місці. Schon іде одразу після дієслова, перед Studentin.","promptText":"schon / meine Schwester / Studentin / sein.","response":{"mode":"text","scope":"sentence","accepted":["Meine Schwester ist schon Studentin."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-tekamolo-learn:ich-fahre-heute-wegen-des-regens-mit-dem-bus-zur-arbeit:1b12w7k:recall:md70z": {"word":"Ich fahre heute wegen des Regens mit dem Bus zur Arbeit.","translation":"Я сьогодні їду автобусом на роботу через дощ.","category":"WORTFOLGE · TE-KA-MO-LO","example":"Subjekt + Verb + Temporal + Kausal + Modal + Lokal","exampleTranslation":"У середині речення обставини зазвичай стоять у порядку TE-KA-MO-LO: час - причина - спосіб - місце.","structure":shared_7,"id":"word-order-tekamolo-learn:ich-fahre-heute-wegen-des-regens-mit-dem-bus-zur-arbeit:1b12w7k:recall:md70z","targetId":"word-order-tekamolo-learn:ich-fahre-heute-wegen-des-regens-mit-dem-bus-zur-arbeit:1b12w7k","type":"recall","promptText":"Я сьогодні їду автобусом на роботу через дощ.","response":{"mode":"text","scope":"phrase","accepted":["Ich fahre heute wegen des Regens mit dem Bus zur Arbeit."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-tekamolo-learn:wir-lernen-heute-wegen-der-prufung-zusammen-in-der-bibliothek:bgl39n:recall:3xk9g7": {"word":"Wir lernen heute wegen der Prüfung zusammen in der Bibliothek.","translation":"Ми сьогодні вчимося разом у бібліотеці через іспит.","category":"WORTFOLGE · TE-KA-MO-LO","example":"Subjekt + Verb + Temporal + Kausal + Modal + Lokal","exampleTranslation":"TE = wann?, KA = warum?, MO = wie?, LO = wo?/wohin?.","structure":shared_9,"id":"word-order-tekamolo-learn:wir-lernen-heute-wegen-der-prufung-zusammen-in-der-bibliothek:bgl39n:recall:3xk9g7","targetId":"word-order-tekamolo-learn:wir-lernen-heute-wegen-der-prufung-zusammen-in-der-bibliothek:bgl39n","type":"recall","promptText":"Ми сьогодні вчимося разом у бібліотеці через іспит.","response":{"mode":"text","scope":"phrase","accepted":["Wir lernen heute wegen der Prüfung zusammen in der Bibliothek."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-tekamolo-practice:ich-fahre-heute-wegen-des-regens-mit-dem-bus-zur-arbeit:1yml32j:sentence-build:lpo88w": {"word":"Ich fahre heute wegen des Regens mit dem Bus zur Arbeit.","translation":"Я сьогодні їду автобусом на роботу через дощ.","category":"WORTFOLGE · TE-KA-MO-LO","prompt":"heute / zur Arbeit / ich / wegen des Regens / mit dem Bus / fahren.","example":"heute / zur Arbeit / ich / wegen des Regens / mit dem Bus / fahren.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich fahre heute wegen des Regens mit dem Bus zur Arbeit.","answerTranslation":"Я сьогодні їду автобусом на роботу через дощ.","practiceType":"sentence","structure":shared_7,"id":"word-order-tekamolo-practice:ich-fahre-heute-wegen-des-regens-mit-dem-bus-zur-arbeit:1yml32j:sentence-build:lpo88w","targetId":"word-order-tekamolo-practice:ich-fahre-heute-wegen-des-regens-mit-dem-bus-zur-arbeit:1yml32j","type":"sentence-build","explanation":"Дієслово fahre стоїть на другому місці після ich. Далі TeKaMoLo: heute (час) – wegen des Regens (причина) – mit dem Bus (спосіб) – zur Arbeit (місце).","promptText":"heute / zur Arbeit / ich / wegen des Regens / mit dem Bus / fahren.","response":{"mode":"text","scope":"sentence","accepted":["Ich fahre heute wegen des Regens mit dem Bus zur Arbeit."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-tekamolo-practice:wir-lernen-heute-wegen-der-prufung-zusammen-in-der-bibliothek:3pr55g:sentence-build:1f8gt26": {"word":"Wir lernen heute wegen der Prüfung zusammen in der Bibliothek.","translation":"Ми сьогодні вчимося разом у бібліотеці через іспит.","category":"WORTFOLGE · TE-KA-MO-LO","prompt":"in der Bibliothek / zusammen / heute / wir / wegen der Prüfung / lernen.","example":"in der Bibliothek / zusammen / heute / wir / wegen der Prüfung / lernen.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Wir lernen heute wegen der Prüfung zusammen in der Bibliothek.","answerTranslation":"Ми сьогодні вчимося разом у бібліотеці через іспит.","practiceType":"sentence","structure":shared_9,"id":"word-order-tekamolo-practice:wir-lernen-heute-wegen-der-prufung-zusammen-in-der-bibliothek:3pr55g:sentence-build:1f8gt26","targetId":"word-order-tekamolo-practice:wir-lernen-heute-wegen-der-prufung-zusammen-in-der-bibliothek:3pr55g","type":"sentence-build","explanation":"Дієслово lernen стоїть на другому місці після wir. Далі TeKaMoLo: heute (час) – wegen der Prüfung (причина) – zusammen (спосіб) – in der Bibliothek (місце).","promptText":"in der Bibliothek / zusammen / heute / wir / wegen der Prüfung / lernen.","response":{"mode":"text","scope":"sentence","accepted":["Wir lernen heute wegen der Prüfung zusammen in der Bibliothek."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-learn:ich-mag-am-morgen-kaffee-trinken:1uw1r5z:recall:g95vbw": {"word":"Ich mag am Morgen Kaffee trinken.","translation":"Я люблю вранці пити каву.","category":"WORTFOLGE · MODALVERB","example":"Subjekt (P1) + Modalverb (P2) + Temporal + Objekt + Verb am Ende","exampleTranslation":"У розповідному реченні підмет стоїть першим, відмінюване модальне дієслово - другим, а інфінітив - у кінці.","structure":shared_11,"id":"word-order-modal-learn:ich-mag-am-morgen-kaffee-trinken:1uw1r5z:recall:g95vbw","targetId":"word-order-modal-learn:ich-mag-am-morgen-kaffee-trinken:1uw1r5z","type":"recall","promptText":"Я люблю вранці пити каву.","response":{"mode":"text","scope":"phrase","accepted":["Ich mag am Morgen Kaffee trinken."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-learn:am-morgen-mag-ich-kaffee-trinken:1l87nh5:recall:bn3rk6": {"word":"Am Morgen mag ich Kaffee trinken.","translation":"Вранці я люблю пити каву.","category":"WORTFOLGE · MODALVERB","example":"Temporal + Modalverb (P2) + Subjekt (P3) + Objekt + Verb am Ende","exampleTranslation":"Якщо обставина часу стоїть першою, модальне дієслово все одно залишається на другому місці.","structure":shared_13,"id":"word-order-modal-learn:am-morgen-mag-ich-kaffee-trinken:1l87nh5:recall:bn3rk6","targetId":"word-order-modal-learn:am-morgen-mag-ich-kaffee-trinken:1l87nh5","type":"recall","promptText":"Вранці я люблю пити каву.","response":{"mode":"text","scope":"phrase","accepted":["Am Morgen mag ich Kaffee trinken."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-learn:magst-du-am-morgen-kaffee-trinken:7uoslf:recall:lazenf": {"word":"Magst du am Morgen Kaffee trinken?","translation":"Ти любиш вранці пити каву?","category":"WORTFOLGE · MODALVERB · JA/NEIN","example":"Modalverb (P1) + Subjekt (P2) + Temporal + Objekt + Verb am Ende","exampleTranslation":"У питанні без питального слова модальне дієслово відкриває речення, а інфінітив залишається в кінці.","structure":shared_15,"id":"word-order-modal-learn:magst-du-am-morgen-kaffee-trinken:7uoslf:recall:lazenf","targetId":"word-order-modal-learn:magst-du-am-morgen-kaffee-trinken:7uoslf","type":"recall","promptText":"Ти любиш вранці пити каву?","response":{"mode":"text","scope":"phrase","accepted":["Magst du am Morgen Kaffee trinken?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-learn:was-magst-du-am-morgen-trinken:xq9r12:recall:1ju8j8s": {"word":"Was magst du am Morgen trinken?","translation":"Що ти любиш пити вранці?","category":"WORTFOLGE · MODALVERB · W-FRAGE","example":"Fragewort + Modalverb (P2) + Subjekt (P3) + Temporal + Verb am Ende","exampleTranslation":"У W-Frage питальне слово стоїть першим, модальне дієслово - другим, а інфінітив - у кінці.","structure":shared_17,"id":"word-order-modal-learn:was-magst-du-am-morgen-trinken:xq9r12:recall:1ju8j8s","targetId":"word-order-modal-learn:was-magst-du-am-morgen-trinken:xq9r12","type":"recall","promptText":"Що ти любиш пити вранці?","response":{"mode":"text","scope":"phrase","accepted":["Was magst du am Morgen trinken?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-practice:ich-mag-am-morgen-kaffee-trinken:7tn4wu:sentence-build:1jm6aqd": {"word":"Ich mag am Morgen Kaffee trinken.","translation":"Я люблю вранці пити каву.","category":"WORTFOLGE · MODALVERB","prompt":"am Morgen / ich / Kaffee / trinken / mag.","example":"am Morgen / ich / Kaffee / trinken / mag.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich mag am Morgen Kaffee trinken.","answerTranslation":"Я люблю вранці пити каву.","practiceType":"sentence","structure":shared_11,"id":"word-order-modal-practice:ich-mag-am-morgen-kaffee-trinken:7tn4wu:sentence-build:1jm6aqd","targetId":"word-order-modal-practice:ich-mag-am-morgen-kaffee-trinken:7tn4wu","type":"sentence-build","explanation":"Модальне mag стоїть на другому місці після ich, а Infinitiv trinken — у самому кінці речення, після am Morgen і Kaffee.","promptText":"am Morgen / ich / Kaffee / trinken / mag.","response":{"mode":"text","scope":"sentence","accepted":["Ich mag am Morgen Kaffee trinken."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-practice:am-morgen-mag-ich-kaffee-trinken:nbwad2:sentence-build:1e3uc3h": {"word":"Am Morgen mag ich Kaffee trinken.","translation":"Вранці я люблю пити каву.","category":"WORTFOLGE · MODALVERB","prompt":"Kaffee / am Morgen / trinken / ich / mag.","example":"Kaffee / am Morgen / trinken / ich / mag.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Am Morgen mag ich Kaffee trinken.","answerTranslation":"Вранці я люблю пити каву.","practiceType":"sentence","structure":shared_13,"id":"word-order-modal-practice:am-morgen-mag-ich-kaffee-trinken:nbwad2:sentence-build:1e3uc3h","targetId":"word-order-modal-practice:am-morgen-mag-ich-kaffee-trinken:nbwad2","type":"sentence-build","explanation":"Am Morgen стоїть перед підметом, тому mag лишається на другому місці, а ich іде після нього (інверсія). Infinitiv trinken — у кінці.","promptText":"Kaffee / am Morgen / trinken / ich / mag.","response":{"mode":"text","scope":"sentence","accepted":["Am Morgen mag ich Kaffee trinken."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-practice:magst-du-am-morgen-kaffee-trinken:12ld88h:sentence-build:1x2e5a": {"word":"Magst du am Morgen Kaffee trinken?","translation":"Ти любиш вранці пити каву?","category":"WORTFOLGE · MODALVERB · JA/NEIN","prompt":"am Morgen / trinken / du / Kaffee / magst?","example":"am Morgen / trinken / du / Kaffee / magst?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Magst du am Morgen Kaffee trinken?","answerTranslation":"Ти любиш вранці пити каву?","practiceType":"sentence","structure":shared_15,"id":"word-order-modal-practice:magst-du-am-morgen-kaffee-trinken:12ld88h:sentence-build:1x2e5a","targetId":"word-order-modal-practice:magst-du-am-morgen-kaffee-trinken:12ld88h","type":"sentence-build","explanation":"У питанні так/ні модальне дієслово magst стоїть на першому місці, далі du, а Infinitiv trinken — у самому кінці.","promptText":"am Morgen / trinken / du / Kaffee / magst?","response":{"mode":"text","scope":"sentence","accepted":["Magst du am Morgen Kaffee trinken?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-practice:was-magst-du-am-morgen-trinken:1j49tv3:sentence-build:1dpvtev": {"word":"Was magst du am Morgen trinken?","translation":"Що ти любиш пити вранці?","category":"WORTFOLGE · MODALVERB · W-FRAGE","prompt":"am Morgen / trinken / du / was / magst?","example":"am Morgen / trinken / du / was / magst?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Was magst du am Morgen trinken?","answerTranslation":"Що ти любиш пити вранці?","practiceType":"sentence","structure":shared_17,"id":"word-order-modal-practice:was-magst-du-am-morgen-trinken:1j49tv3:sentence-build:1dpvtev","targetId":"word-order-modal-practice:was-magst-du-am-morgen-trinken:1j49tv3","type":"sentence-build","explanation":"У W-Frage was стоїть першим, модальне magst — другим, далі du і am Morgen. Infinitiv trinken іде в кінець.","promptText":"am Morgen / trinken / du / was / magst?","response":{"mode":"text","scope":"sentence","accepted":["Was magst du am Morgen trinken?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-practice:ich-mochte-am-abend-einen-tee-trinken:1b2vps:sentence-build:18bjlfk": {"word":"Ich möchte am Abend einen Tee trinken.","translation":"Я хотів би / хотіла б увечері випити чаю.","category":"WORTFOLGE · MODALVERB","prompt":"am Abend / einen Tee / ich / trinken / möchte.","example":"am Abend / einen Tee / ich / trinken / möchte.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ich möchte am Abend einen Tee trinken.","answerTranslation":"Я хотів би / хотіла б увечері випити чаю.","practiceType":"sentence","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"möchte"},{"role":"middle","text":"am Abend einen Tee"},{"role":"end","text":"trinken"}]],"id":"word-order-modal-practice:ich-mochte-am-abend-einen-tee-trinken:1b2vps:sentence-build:18bjlfk","targetId":"word-order-modal-practice:ich-mochte-am-abend-einen-tee-trinken:1b2vps","type":"sentence-build","explanation":"Модальне möchte стоїть на другому місці після ich, а Infinitiv trinken — у кінці, після am Abend і einen Tee.","promptText":"am Abend / einen Tee / ich / trinken / möchte.","response":{"mode":"text","scope":"sentence","accepted":["Ich möchte am Abend einen Tee trinken."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-modal-practice:wann-kannst-du-deutsch-lernen:a9w20i:sentence-build:17th6gg": {"word":"Wann kannst du Deutsch lernen?","translation":"Коли ти можеш вивчати німецьку?","category":"WORTFOLGE · MODALVERB · W-FRAGE","prompt":"Deutsch / du / wann / lernen / kannst?","example":"Deutsch / du / wann / lernen / kannst?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Wann kannst du Deutsch lernen?","answerTranslation":"Коли ти можеш вивчати німецьку?","practiceType":"sentence","structure":[[{"role":"first","text":"Wann"},{"role":"verb","text":"kannst"},{"role":"middle","text":"du Deutsch"},{"role":"end","text":"lernen"}]],"id":"word-order-modal-practice:wann-kannst-du-deutsch-lernen:a9w20i:sentence-build:17th6gg","targetId":"word-order-modal-practice:wann-kannst-du-deutsch-lernen:a9w20i","type":"sentence-build","explanation":"У W-Frage wann стоїть першим, модальне kannst — другим, далі du. Infinitiv lernen іде в кінець, після Deutsch.","promptText":"Deutsch / du / wann / lernen / kannst?","response":{"mode":"text","scope":"sentence","accepted":["Wann kannst du Deutsch lernen?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-inversion-learn:heute-fahre-ich-mit-dem-bus-nach-hause:2hd5fv:recall:1vqpd05": {"word":"Heute fahre ich mit dem Bus nach Hause.","translation":"Сьогодні я їду автобусом додому.","category":"WORTFOLGE · INVERSION","example":"Temporal + Verb + Subjekt + Modal + Lokal","exampleTranslation":"Якщо час стоїть першим, дієслово все одно посідає другу позицію, а підмет іде після нього.","structure":shared_19,"id":"word-order-inversion-learn:heute-fahre-ich-mit-dem-bus-nach-hause:2hd5fv:recall:1vqpd05","targetId":"word-order-inversion-learn:heute-fahre-ich-mit-dem-bus-nach-hause:2hd5fv","type":"recall","promptText":"Сьогодні я їду автобусом додому.","response":{"mode":"text","scope":"phrase","accepted":["Heute fahre ich mit dem Bus nach Hause."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-inversion-learn:am-abend-ist-mein-bruder-frei:13h3gkl:recall:10tesa8": {"word":"Am Abend ist mein Bruder frei.","translation":"Увечері мій брат вільний.","category":"WORTFOLGE · INVERSION","example":"Temporal + Verb + Subjekt + Ergänzung","exampleTranslation":"Початкове слово або фраза змінює місце підмета, але не місце дієслова.","structure":shared_21,"id":"word-order-inversion-learn:am-abend-ist-mein-bruder-frei:13h3gkl:recall:10tesa8","targetId":"word-order-inversion-learn:am-abend-ist-mein-bruder-frei:13h3gkl","type":"recall","promptText":"Увечері мій брат вільний.","response":{"mode":"text","scope":"phrase","accepted":["Am Abend ist mein Bruder frei."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-inversion-learn:jetzt-haben-wir-ein-neues-auto:jj5key:recall:4ovfew": {"word":"Jetzt haben wir ein neues Auto.","translation":"Тепер у нас є нова машина.","category":"WORTFOLGE · INVERSION","example":"Temporal + Verb + Subjekt + Objekt","exampleTranslation":"У стверджувальному реченні відмінюване дієслово завжди на другому місці.","structure":shared_23,"id":"word-order-inversion-learn:jetzt-haben-wir-ein-neues-auto:jj5key:recall:4ovfew","targetId":"word-order-inversion-learn:jetzt-haben-wir-ein-neues-auto:jj5key","type":"recall","promptText":"Тепер у нас є нова машина.","response":{"mode":"text","scope":"phrase","accepted":["Jetzt haben wir ein neues Auto."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-inversion-practice:heute-fahre-ich-mit-dem-bus-nach-hause:lg0yf1:sentence-build:153r328": {"word":"Heute fahre ich mit dem Bus nach Hause.","translation":"Сьогодні я їду автобусом додому.","category":"WORTFOLGE · SATZBILDUNG","prompt":"ich / heute / mit dem Bus / nach Hause / fahren.","example":"ich / heute / mit dem Bus / nach Hause / fahren.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Heute fahre ich mit dem Bus nach Hause.","answerTranslation":"Сьогодні я їду автобусом додому.","practiceType":"sentence","structure":shared_19,"id":"word-order-inversion-practice:heute-fahre-ich-mit-dem-bus-nach-hause:lg0yf1:sentence-build:153r328","targetId":"word-order-inversion-practice:heute-fahre-ich-mit-dem-bus-nach-hause:lg0yf1","type":"sentence-build","explanation":"Heute стоїть перед підметом, тому fahre лишається на другому місці, а ich іде після дієслова (інверсія). Далі mit dem Bus, потім nach Hause.","promptText":"ich / heute / mit dem Bus / nach Hause / fahren.","response":{"mode":"text","scope":"sentence","accepted":["Heute fahre ich mit dem Bus nach Hause."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-inversion-practice:am-abend-ist-mein-bruder-frei:1o5t4vy:sentence-build:18kttis": {"word":"Am Abend ist mein Bruder frei.","translation":"Увечері мій брат вільний.","category":"WORTFOLGE · SATZBILDUNG","prompt":"frei / mein Bruder / sein / am Abend.","example":"frei / mein Bruder / sein / am Abend.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Am Abend ist mein Bruder frei.","answerTranslation":"Увечері мій брат вільний.","practiceType":"sentence","structure":shared_21,"id":"word-order-inversion-practice:am-abend-ist-mein-bruder-frei:1o5t4vy:sentence-build:18kttis","targetId":"word-order-inversion-practice:am-abend-ist-mein-bruder-frei:1o5t4vy","type":"sentence-build","explanation":"Am Abend стоїть перед підметом, тому ist лишається на другому місці, а mein Bruder іде після дієслова (інверсія). Frei — у кінці.","promptText":"frei / mein Bruder / sein / am Abend.","response":{"mode":"text","scope":"sentence","accepted":["Am Abend ist mein Bruder frei."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-inversion-practice:morgen-ist-die-mutter-zu-hause:13ir91k:sentence-build:o30l4b": {"word":"Morgen ist die Mutter zu Hause.","translation":"Завтра мама вдома.","category":"WORTFOLGE · SATZBILDUNG","prompt":"die Mutter / morgen / zu Hause / sein.","example":"die Mutter / morgen / zu Hause / sein.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Morgen ist die Mutter zu Hause.","answerTranslation":"Завтра мама вдома.","practiceType":"sentence","structure":[[{"role":"first","text":"Morgen"},{"role":"verb","text":"ist"},{"role":"middle","text":"die Mutter zu Hause"}]],"id":"word-order-inversion-practice:morgen-ist-die-mutter-zu-hause:13ir91k:sentence-build:o30l4b","targetId":"word-order-inversion-practice:morgen-ist-die-mutter-zu-hause:13ir91k","type":"sentence-build","explanation":"Morgen стоїть першим, тому ist лишається на другому місці, а die Mutter іде після дієслова (інверсія). Zu Hause — у кінці.","promptText":"die Mutter / morgen / zu Hause / sein.","response":{"mode":"text","scope":"sentence","accepted":["Morgen ist die Mutter zu Hause."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-inversion-practice:jetzt-haben-wir-ein-neues-auto:8dymei:sentence-build:gn7rov": {"word":"Jetzt haben wir ein neues Auto.","translation":"Тепер у нас є нова машина.","category":"WORTFOLGE · SATZBILDUNG","prompt":"ein neues Auto / jetzt / wir / haben.","example":"ein neues Auto / jetzt / wir / haben.","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Jetzt haben wir ein neues Auto.","answerTranslation":"Тепер у нас є нова машина.","practiceType":"sentence","structure":shared_23,"id":"word-order-inversion-practice:jetzt-haben-wir-ein-neues-auto:8dymei:sentence-build:gn7rov","targetId":"word-order-inversion-practice:jetzt-haben-wir-ein-neues-auto:8dymei","type":"sentence-build","explanation":"Jetzt стоїть першим, тому haben лишається на другому місці, а wir іде після дієслова (інверсія). Ein neues Auto — у кінці.","promptText":"ein neues Auto / jetzt / wir / haben.","response":{"mode":"text","scope":"sentence","accepted":["Jetzt haben wir ein neues Auto."],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-learn:fahrst-du-heute-mit-dem-bus-nach-hause:tl8be:recall:b3raqm": {"word":"Fährst du heute mit dem Bus nach Hause?","translation":"Ти сьогодні їдеш автобусом додому?","category":"WORTFOLGE · JA/NEIN-FRAGE","example":"Verb + Subjekt + weitere Informationen","exampleTranslation":"У питанні без питального слова відмінюване дієслово стоїть на першому місці.","structure":shared_25,"id":"word-order-questions-learn:fahrst-du-heute-mit-dem-bus-nach-hause:tl8be:recall:b3raqm","targetId":"word-order-questions-learn:fahrst-du-heute-mit-dem-bus-nach-hause:tl8be","type":"recall","promptText":"Ти сьогодні їдеш автобусом додому?","response":{"mode":"text","scope":"phrase","accepted":["Fährst du heute mit dem Bus nach Hause?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-learn:warum-fahrst-du-heute-mit-dem-bus-nach-hause:x6d8aa:recall:7qv814": {"word":"Warum fährst du heute mit dem Bus nach Hause?","translation":"Чому ти сьогодні їдеш автобусом додому?","category":"WORTFOLGE · W-FRAGE","example":"Fragewort + Verb + Subjekt + weitere Informationen","exampleTranslation":"У W-Frage питальне слово стоїть першим, а відмінюване дієслово - другим.","structure":shared_27,"id":"word-order-questions-learn:warum-fahrst-du-heute-mit-dem-bus-nach-hause:x6d8aa:recall:7qv814","targetId":"word-order-questions-learn:warum-fahrst-du-heute-mit-dem-bus-nach-hause:x6d8aa","type":"recall","promptText":"Чому ти сьогодні їдеш автобусом додому?","response":{"mode":"text","scope":"phrase","accepted":["Warum fährst du heute mit dem Bus nach Hause?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-learn:wo-ist-dein-handy:9e8zp5:recall:wd81ya": {"word":"Wo ist dein Handy?","translation":"Де твій телефон?","category":"WORTFOLGE · W-FRAGE","example":"Fragewort + Verb + Subjekt","exampleTranslation":"Після питального слова одразу ставте відмінюване дієслово.","structure":shared_29,"id":"word-order-questions-learn:wo-ist-dein-handy:9e8zp5:recall:wd81ya","targetId":"word-order-questions-learn:wo-ist-dein-handy:9e8zp5","type":"recall","promptText":"Де твій телефон?","response":{"mode":"text","scope":"phrase","accepted":["Wo ist dein Handy?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-practice:fahrst-du-heute-mit-dem-bus-nach-hause:1ywutgy:sentence-build:v7bv7v": {"word":"Fährst du heute mit dem Bus nach Hause?","translation":"Ти сьогодні їдеш автобусом додому?","category":"WORTFOLGE · FRAGEBILDUNG","prompt":"du / heute / mit dem Bus / nach Hause / fahren?","example":"du / heute / mit dem Bus / nach Hause / fahren?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Fährst du heute mit dem Bus nach Hause?","answerTranslation":"Ти сьогодні їдеш автобусом додому?","practiceType":"sentence","structure":shared_25,"id":"word-order-questions-practice:fahrst-du-heute-mit-dem-bus-nach-hause:1ywutgy:sentence-build:v7bv7v","targetId":"word-order-questions-practice:fahrst-du-heute-mit-dem-bus-nach-hause:1ywutgy","type":"sentence-build","explanation":"У питанні так/ні дієслово стоїть першим: Fährst du … (для du a → ä). Далі heute – mit dem Bus – nach Hause за TeKaMoLo.","promptText":"du / heute / mit dem Bus / nach Hause / fahren?","response":{"mode":"text","scope":"sentence","accepted":["Fährst du heute mit dem Bus nach Hause?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-practice:ist-der-mann-da:fy6ucc:sentence-build:1p4mm0u": {"word":"Ist der Mann da?","translation":"Чоловік тут?","category":"WORTFOLGE · FRAGEBILDUNG","prompt":"da / der Mann / sein?","example":"da / der Mann / sein?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Ist der Mann da?","answerTranslation":"Чоловік тут?","practiceType":"sentence","structure":[[{"role":"verb","text":"Ist"},{"role":"middle","text":"der Mann da"}]],"id":"word-order-questions-practice:ist-der-mann-da:fy6ucc:sentence-build:1p4mm0u","targetId":"word-order-questions-practice:ist-der-mann-da:fy6ucc","type":"sentence-build","explanation":"У питанні так/ні дієслово стоїть на першому місці: ist, потім підмет der Mann, а da — у кінці.","promptText":"da / der Mann / sein?","response":{"mode":"text","scope":"sentence","accepted":["Ist der Mann da?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-practice:warum-fahrst-du-heute-mit-dem-bus-nach-hause:1roeekh:sentence-build:y8q2gf": {"word":"Warum fährst du heute mit dem Bus nach Hause?","translation":"Чому ти сьогодні їдеш автобусом додому?","category":"WORTFOLGE · W-FRAGE","prompt":"warum / du / heute / mit dem Bus / nach Hause / fahren?","example":"warum / du / heute / mit dem Bus / nach Hause / fahren?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Warum fährst du heute mit dem Bus nach Hause?","answerTranslation":"Чому ти сьогодні їдеш автобусом додому?","practiceType":"sentence","structure":shared_27,"id":"word-order-questions-practice:warum-fahrst-du-heute-mit-dem-bus-nach-hause:1roeekh:sentence-build:y8q2gf","targetId":"word-order-questions-practice:warum-fahrst-du-heute-mit-dem-bus-nach-hause:1roeekh","type":"sentence-build","explanation":"У W-Frage warum стоїть першим, fährst (для du a → ä) — другим, далі du. Потім heute – mit dem Bus – nach Hause за TeKaMoLo.","promptText":"warum / du / heute / mit dem Bus / nach Hause / fahren?","response":{"mode":"text","scope":"sentence","accepted":["Warum fährst du heute mit dem Bus nach Hause?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-practice:wo-ist-dein-handy:ft0g5t:sentence-build:8micqq": {"word":"Wo ist dein Handy?","translation":"Де твій телефон?","category":"WORTFOLGE · W-FRAGE","prompt":"dein Handy / wo / sein?","example":"dein Handy / wo / sein?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Wo ist dein Handy?","answerTranslation":"Де твій телефон?","practiceType":"sentence","structure":shared_29,"id":"word-order-questions-practice:wo-ist-dein-handy:ft0g5t:sentence-build:8micqq","targetId":"word-order-questions-practice:wo-ist-dein-handy:ft0g5t","type":"sentence-build","explanation":"У W-Frage питальне слово wo стоїть першим, дієслово ist — другим, а підмет dein Handy — після дієслова.","promptText":"dein Handy / wo / sein?","response":{"mode":"text","scope":"sentence","accepted":["Wo ist dein Handy?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-practice:wann-ist-er-zu-hause:e8rx11:sentence-build:lw70po": {"word":"Wann ist er zu Hause?","translation":"Коли він удома?","category":"WORTFOLGE · W-FRAGE","prompt":"er / zu Hause / wann / sein?","example":"er / zu Hause / wann / sein?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Wann ist er zu Hause?","answerTranslation":"Коли він удома?","practiceType":"sentence","structure":[[{"role":"first","text":"Wann"},{"role":"verb","text":"ist"},{"role":"middle","text":"er zu Hause"}]],"id":"word-order-questions-practice:wann-ist-er-zu-hause:e8rx11:sentence-build:lw70po","targetId":"word-order-questions-practice:wann-ist-er-zu-hause:e8rx11","type":"sentence-build","explanation":"У W-Frage wann стоїть першим, ist — другим, далі підмет er, а zu Hause — у кінці.","promptText":"er / zu Hause / wann / sein?","response":{"mode":"text","scope":"sentence","accepted":["Wann ist er zu Hause?"],"caseSensitive":false,"punctuationSensitive":false}},
  "word-order-questions-practice:wie-geht-es-dir:1pg6d1v:sentence-build:154ln62": {"word":"Wie geht es dir?","translation":"Як у тебе справи?","category":"WORTFOLGE · W-FRAGE","prompt":"es / dir / wie / gehen?","example":"es / dir / wie / gehen?","exampleTranslation":"Розстав слова в правильному порядку та напиши повне німецьке речення.","answer":"Wie geht es dir?","answerTranslation":"Як у тебе справи?","practiceType":"sentence","structure":[[{"role":"first","text":"Wie"},{"role":"verb","text":"geht"},{"role":"middle","text":"es dir"}]],"id":"word-order-questions-practice:wie-geht-es-dir:1pg6d1v:sentence-build:154ln62","targetId":"word-order-questions-practice:wie-geht-es-dir:1pg6d1v","type":"sentence-build","explanation":"У W-Frage wie стоїть першим, geht — другим. Підмет тут es, тому gehen має форму 3-ї особи однини, а dir (Dativ) іде в кінець.","promptText":"es / dir / wie / gehen?","response":{"mode":"text","scope":"sentence","accepted":["Wie geht es dir?"],"caseSensitive":false,"punctuationSensitive":false}},
  "dass-simple-termin": shared_33,
  "dass-simple-zeit": shared_37,
  "dass-simple-kommen": shared_41,
  "dass-separable-anrufen": shared_45,
  "dass-separable-aufstehen": shared_49,
  "dass-separable-einkaufen": shared_53,
  "dass-modal-kommen": shared_57,
  "dass-modal-lernen": shared_61,
  "dass-modal-arbeiten": shared_65,
};

const cards = [
  {"word":"Der Mann ist da.","translation":"Чоловік тут.","category":"WORTFOLGE · AUSSAGESATZ","example":"Subjekt + Verb + weitere Informationen","exampleTranslation":"У прямому розповідному реченні підмет стоїть першим, а відмінюване дієслово - другим.","structure":shared_1},
  {"word":"Das Arbeitszimmer ist groß.","translation":"Кабінет великий.","category":"WORTFOLGE · AUSSAGESATZ","example":"Subjekt + Verb + Ergänzung","exampleTranslation":"Навіть із прикметником відмінюване дієслово залишається на другому місці.","structure":shared_3},
  {"word":"Ich fahre heute mit dem Bus nach Hause.","translation":"Я сьогодні їду автобусом додому.","category":"WORTFOLGE · AUSSAGESATZ","example":"Subjekt + Verb + Temporal + Modal + Lokal","exampleTranslation":"Після дієслова інформація часто йде в порядку час - спосіб - місце.","structure":shared_5},
  {"word":"Ich fahre heute wegen des Regens mit dem Bus zur Arbeit.","translation":"Я сьогодні їду автобусом на роботу через дощ.","category":"WORTFOLGE · TE-KA-MO-LO","example":"Subjekt + Verb + Temporal + Kausal + Modal + Lokal","exampleTranslation":"У середині речення обставини зазвичай стоять у порядку TE-KA-MO-LO: час - причина - спосіб - місце.","structure":shared_7},
  {"word":"Wir lernen heute wegen der Prüfung zusammen in der Bibliothek.","translation":"Ми сьогодні вчимося разом у бібліотеці через іспит.","category":"WORTFOLGE · TE-KA-MO-LO","example":"Subjekt + Verb + Temporal + Kausal + Modal + Lokal","exampleTranslation":"TE = wann?, KA = warum?, MO = wie?, LO = wo?/wohin?.","structure":shared_9},
  {"word":"Ich mag am Morgen Kaffee trinken.","translation":"Я люблю вранці пити каву.","category":"WORTFOLGE · MODALVERB","example":"Subjekt (P1) + Modalverb (P2) + Temporal + Objekt + Verb am Ende","exampleTranslation":"У розповідному реченні підмет стоїть першим, відмінюване модальне дієслово - другим, а інфінітив - у кінці.","structure":shared_11},
  {"word":"Am Morgen mag ich Kaffee trinken.","translation":"Вранці я люблю пити каву.","category":"WORTFOLGE · MODALVERB","example":"Temporal + Modalverb (P2) + Subjekt (P3) + Objekt + Verb am Ende","exampleTranslation":"Якщо обставина часу стоїть першою, модальне дієслово все одно залишається на другому місці.","structure":shared_13},
  {"word":"Magst du am Morgen Kaffee trinken?","translation":"Ти любиш вранці пити каву?","category":"WORTFOLGE · MODALVERB · JA/NEIN","example":"Modalverb (P1) + Subjekt (P2) + Temporal + Objekt + Verb am Ende","exampleTranslation":"У питанні без питального слова модальне дієслово відкриває речення, а інфінітив залишається в кінці.","structure":shared_15},
  {"word":"Was magst du am Morgen trinken?","translation":"Що ти любиш пити вранці?","category":"WORTFOLGE · MODALVERB · W-FRAGE","example":"Fragewort + Modalverb (P2) + Subjekt (P3) + Temporal + Verb am Ende","exampleTranslation":"У W-Frage питальне слово стоїть першим, модальне дієслово - другим, а інфінітив - у кінці.","structure":shared_17},
  {"word":"Heute fahre ich mit dem Bus nach Hause.","translation":"Сьогодні я їду автобусом додому.","category":"WORTFOLGE · INVERSION","example":"Temporal + Verb + Subjekt + Modal + Lokal","exampleTranslation":"Якщо час стоїть першим, дієслово все одно посідає другу позицію, а підмет іде після нього.","structure":shared_19},
  {"word":"Am Abend ist mein Bruder frei.","translation":"Увечері мій брат вільний.","category":"WORTFOLGE · INVERSION","example":"Temporal + Verb + Subjekt + Ergänzung","exampleTranslation":"Початкове слово або фраза змінює місце підмета, але не місце дієслова.","structure":shared_21},
  {"word":"Jetzt haben wir ein neues Auto.","translation":"Тепер у нас є нова машина.","category":"WORTFOLGE · INVERSION","example":"Temporal + Verb + Subjekt + Objekt","exampleTranslation":"У стверджувальному реченні відмінюване дієслово завжди на другому місці.","structure":shared_23},
  {"word":"Fährst du heute mit dem Bus nach Hause?","translation":"Ти сьогодні їдеш автобусом додому?","category":"WORTFOLGE · JA/NEIN-FRAGE","example":"Verb + Subjekt + weitere Informationen","exampleTranslation":"У питанні без питального слова відмінюване дієслово стоїть на першому місці.","structure":shared_25},
  {"word":"Warum fährst du heute mit dem Bus nach Hause?","translation":"Чому ти сьогодні їдеш автобусом додому?","category":"WORTFOLGE · W-FRAGE","example":"Fragewort + Verb + Subjekt + weitere Informationen","exampleTranslation":"У W-Frage питальне слово стоїть першим, а відмінюване дієслово - другим.","structure":shared_27},
  {"word":"Wo ist dein Handy?","translation":"Де твій телефон?","category":"WORTFOLGE · W-FRAGE","example":"Fragewort + Verb + Subjekt","exampleTranslation":"Після питального слова одразу ставте відмінюване дієслово.","structure":shared_29},
  shared_33,
  shared_37,
  shared_41,
  shared_45,
  shared_49,
  shared_53,
  shared_57,
  shared_61,
  shared_65
];

export default {
  "title": "Порядок слів",
  "label": "Порядок слів",
  "badge": "S",
  "tip": "Use TE-KA-MO-LO for several adverbials: time, reason, manner, then place.",
  "guide": {
    "title": "Порядок слів у реченні",
    "intro": "Німецький порядок слів суворіший, ніж український. Спочатку визначте тип речення, а потім знайдіть місце для відмінюваного дієслова й інфінітива.",
    "rules": [
      {
        "title": "TE-KA-MO-LO",
        "detail": "Коли в середині речення є кілька обставин, їхній звичний порядок: TE (wann?) - KA (warum?) - MO (wie?) - LO (wo?/wohin?).",
        "formula": "Ich fahre heute wegen des Regens mit dem Bus zur Arbeit."
      },
      {
        "title": "Пряме речення з модальним дієсловом",
        "detail": "Підмет стоїть першим, модальне дієслово - другим, а друге дієслово в інфінітиві - в кінці.",
        "formula": "Ich mag am Morgen Kaffee trinken.",
        "visual": {
          "structure": shared_11
        }
      },
      {
        "title": "Інверсія з модальним дієсловом",
        "detail": "Час або інша фраза може стояти першою, але модальне дієслово залишається на другому місці.",
        "formula": "Am Morgen mag ich Kaffee trinken.",
        "visual": {
          "structure": shared_13
        }
      },
      {
        "title": "Питання ja/nein",
        "detail": "Без питального слова модальне дієслово стоїть першим, підмет - другим, а інфінітив - у кінці.",
        "formula": "Magst du am Morgen Kaffee trinken?",
        "visual": {
          "structure": shared_15
        }
      },
      {
        "title": "W-Frage з модальним дієсловом",
        "detail": "Питальне слово стоїть першим, модальне дієслово - другим, підмет - після нього, а інфінітив - у кінці.",
        "formula": "Was magst du am Morgen trinken?",
        "visual": {
          "structure": shared_17
        }
      },
      {
        "title": "Інші розповідні речення",
        "detail": "Без модального дієслова відмінюване дієслово все одно стоїть на другому місці: підмет або обставина часу можуть бути першими.",
        "formula": "Heute fahre ich mit dem Bus nach Hause.",
        "visual": {
          "structure": shared_19
        }
      },
      {
        "title": "Підрядне речення з dass",
        "detail": "Dass означає «що» і вводить підрядне речення: перед ним ставимо кому, а відмінюване дієслово переносимо в кінець. Das з однією s може бути артиклем або займенником.",
        "formula": "Ich weiß, dass der Termin morgen ist.",
        "visual": {
          "structure": shared_31
        }
      }
    ]
  },
  "id": "word-order",
  "catalog": {"title":"Порядок слів","germanTitle":"Wortstellung","outcome":"Будувати розповідні й питальні речення з правильним порядком слів.","className":"Синтаксис"},
  cards,
  stages: [
    {
      "id": "word-order-statements-learn",
      "title": "Вивчення прямого порядку слів",
      "objective": "Порівняйте речення, де підмет стоїть першим, а відмінюване дієслово — другим.",
      "mode": "learn",
      "chapter": "Прямий порядок слів",
      "phase": "Вивчення",
      "progressId": "word-order-statements-learn",
      cards: selectCards(cardsByKey, [
        "word-order-statements-learn:der-mann-ist-da:1o6cwd1:recall:asrzay",
        "word-order-statements-learn:das-arbeitszimmer-ist-gro:wls4kx:recall:1r7j8md",
        "word-order-statements-learn:ich-fahre-heute-mit-dem-bus-nach-hause:fx8sa3:recall:dgc8cn"
      ]),
    },
    {
      "id": "word-order-statements-practice",
      "title": "Практика прямого порядку слів",
      "objective": "Складіть із німецьких фрагментів розповідні речення з дієсловом на другому місці.",
      "mode": "input",
      "chapter": "Прямий порядок слів",
      "phase": "Практика",
      "progressId": "word-order-statements-practice",
      cards: selectCards(cardsByKey, [
        "word-order-statements-practice:der-mann-ist-da:gxy8j1:sentence-build:jdzelf",
        "word-order-statements-practice:das-arbeitszimmer-ist-gro:h3ceps:sentence-build:1yvj3b6",
        "word-order-statements-practice:ich-fahre-heute-mit-dem-bus-nach-hause:1bxtpe7:sentence-build:1aj81a8",
        "word-order-statements-practice:meine-schwester-ist-schon-studentin:1ap5a6i:sentence-build:ilo36m"
      ]),
    },
    {
      "id": "word-order-tekamolo-learn",
      "title": "Вивчення TE-KA-MO-LO",
      "objective": "Дотримуйтеся звичного порядку обставин: час, причина, спосіб дії, місце.",
      "mode": "learn",
      "chapter": "Обставини · TE-KA-MO-LO",
      "phase": "Вивчення",
      "progressId": "word-order-tekamolo-learn",
      cards: selectCards(cardsByKey, [
        "word-order-tekamolo-learn:ich-fahre-heute-wegen-des-regens-mit-dem-bus-zur-arbeit:1b12w7k:recall:md70z",
        "word-order-tekamolo-learn:wir-lernen-heute-wegen-der-prufung-zusammen-in-der-bibliothek:bgl39n:recall:3xk9g7"
      ]),
    },
    {
      "id": "word-order-tekamolo-practice",
      "title": "Практика TE-KA-MO-LO",
      "objective": "Складіть речення з обставинами часу, причини, способу дії й місця в порядку TE-KA-MO-LO.",
      "mode": "input",
      "chapter": "Обставини · TE-KA-MO-LO",
      "phase": "Практика",
      "progressId": "word-order-tekamolo-practice",
      cards: selectCards(cardsByKey, [
        "word-order-tekamolo-practice:ich-fahre-heute-wegen-des-regens-mit-dem-bus-zur-arbeit:1yml32j:sentence-build:lpo88w",
        "word-order-tekamolo-practice:wir-lernen-heute-wegen-der-prufung-zusammen-in-der-bibliothek:3pr55g:sentence-build:1f8gt26"
      ]),
    },
    {
      "id": "word-order-modal-learn",
      "title": "Вивчення порядку слів із модальними дієсловами",
      "objective": "Вивчіть чотири конструкції з матеріалу: модальне дієслово на другому місці, інфінітив у кінці й правильний порядок у розповідях та запитаннях.",
      "mode": "learn",
      "chapter": "Модальні дієслова",
      "phase": "Вивчення",
      "progressId": "word-order-modal-learn",
      cards: selectCards(cardsByKey, [
        "word-order-modal-learn:ich-mag-am-morgen-kaffee-trinken:1uw1r5z:recall:g95vbw",
        "word-order-modal-learn:am-morgen-mag-ich-kaffee-trinken:1l87nh5:recall:bn3rk6",
        "word-order-modal-learn:magst-du-am-morgen-kaffee-trinken:7uoslf:recall:lazenf",
        "word-order-modal-learn:was-magst-du-am-morgen-trinken:xq9r12:recall:1ju8j8s"
      ]),
    },
    {
      "id": "word-order-modal-practice",
      "title": "Практика порядку слів із модальними дієсловами",
      "objective": "Складіть речення з модальними дієсловами. Збережіть місце відмінюваного дієслова, а інфінітив поставте в кінець.",
      "mode": "input",
      "chapter": "Модальні дієслова",
      "phase": "Практика",
      "progressId": "word-order-modal-practice",
      cards: selectCards(cardsByKey, [
        "word-order-modal-practice:ich-mag-am-morgen-kaffee-trinken:7tn4wu:sentence-build:1jm6aqd",
        "word-order-modal-practice:am-morgen-mag-ich-kaffee-trinken:nbwad2:sentence-build:1e3uc3h",
        "word-order-modal-practice:magst-du-am-morgen-kaffee-trinken:12ld88h:sentence-build:1x2e5a",
        "word-order-modal-practice:was-magst-du-am-morgen-trinken:1j49tv3:sentence-build:1dpvtev",
        "word-order-modal-practice:ich-mochte-am-abend-einen-tee-trinken:1b2vps:sentence-build:18bjlfk",
        "word-order-modal-practice:wann-kannst-du-deutsch-lernen:a9w20i:sentence-build:17th6gg"
      ]),
    },
    {
      "id": "word-order-inversion-learn",
      "title": "Вивчення інверсії",
      "objective": "Почніть із часу або іншого виразу, поставте дієслово другим, а підмет — після нього.",
      "mode": "learn",
      "chapter": "Інверсія",
      "phase": "Вивчення",
      "progressId": "word-order-inversion-learn",
      cards: selectCards(cardsByKey, [
        "word-order-inversion-learn:heute-fahre-ich-mit-dem-bus-nach-hause:2hd5fv:recall:1vqpd05",
        "word-order-inversion-learn:am-abend-ist-mein-bruder-frei:13h3gkl:recall:10tesa8",
        "word-order-inversion-learn:jetzt-haben-wir-ein-neues-auto:jj5key:recall:4ovfew"
      ]),
    },
    {
      "id": "word-order-inversion-practice",
      "title": "Практика інверсії",
      "objective": "Складіть із німецьких фрагментів речення, що починаються з часового виразу.",
      "mode": "input",
      "chapter": "Інверсія",
      "phase": "Практика",
      "progressId": "word-order-inversion-practice",
      cards: selectCards(cardsByKey, [
        "word-order-inversion-practice:heute-fahre-ich-mit-dem-bus-nach-hause:lg0yf1:sentence-build:153r328",
        "word-order-inversion-practice:am-abend-ist-mein-bruder-frei:1o5t4vy:sentence-build:18kttis",
        "word-order-inversion-practice:morgen-ist-die-mutter-zu-hause:13ir91k:sentence-build:o30l4b",
        "word-order-inversion-practice:jetzt-haben-wir-ein-neues-auto:8dymei:sentence-build:gn7rov"
      ]),
    },
    {
      "id": "word-order-questions-learn",
      "title": "Вивчення питальних речень",
      "objective": "Порівняйте загальні й спеціальні запитання та знайдіть місце відмінюваного дієслова.",
      "mode": "learn",
      "chapter": "Запитання",
      "phase": "Вивчення",
      "progressId": "word-order-questions-learn",
      cards: selectCards(cardsByKey, [
        "word-order-questions-learn:fahrst-du-heute-mit-dem-bus-nach-hause:tl8be:recall:b3raqm",
        "word-order-questions-learn:warum-fahrst-du-heute-mit-dem-bus-nach-hause:x6d8aa:recall:7qv814",
        "word-order-questions-learn:wo-ist-dein-handy:9e8zp5:recall:wd81ya"
      ]),
    },
    {
      "id": "word-order-questions-practice",
      "title": "Практика питальних речень",
      "objective": "Складіть із німецьких фрагментів загальні й спеціальні запитання.",
      "mode": "input",
      "chapter": "Запитання",
      "phase": "Практика",
      "progressId": "word-order-questions-practice",
      cards: selectCards(cardsByKey, [
        "word-order-questions-practice:fahrst-du-heute-mit-dem-bus-nach-hause:1ywutgy:sentence-build:v7bv7v",
        "word-order-questions-practice:ist-der-mann-da:fy6ucc:sentence-build:1p4mm0u",
        "word-order-questions-practice:warum-fahrst-du-heute-mit-dem-bus-nach-hause:1roeekh:sentence-build:y8q2gf",
        "word-order-questions-practice:wo-ist-dein-handy:ft0g5t:sentence-build:8micqq",
        "word-order-questions-practice:wann-ist-er-zu-hause:e8rx11:sentence-build:lw70po",
        "word-order-questions-practice:wie-geht-es-dir:1pg6d1v:sentence-build:154ln62"
      ]),
    },
    {
      "id": "word-order-dass-learn",
      "title": "Вивчення: підрядне речення з dass",
      "objective": "Після dass поставте відмінюване дієслово в кінець підрядного речення.",
      "mode": "learn",
      "chapter": "Підрядне речення · dass",
      "phase": "Вивчення",
      "progressId": "word-order-dass-learn",
      cards: selectCards(cardsByKey, [
        "dass-simple-termin",
        "dass-simple-zeit",
        "dass-simple-kommen",
        "dass-separable-anrufen",
        "dass-separable-aufstehen",
        "dass-separable-einkaufen",
        "dass-modal-kommen",
        "dass-modal-lernen",
        "dass-modal-arbeiten"
      ]),
    },
    {
      "id": "word-order-dass-recall",
      "title": "Практика: підрядне речення з dass",
      "objective": "Напишіть відповідь німецькою за українським значенням. Після dass поставте відмінюване дієслово в кінець підрядного речення.",
      "mode": "input",
      "chapter": "Підрядне речення · dass",
      "phase": "Практика",
      "progressId": "word-order-dass-recall",
      cards: selectCards(cardsByKey, [
        "dass-simple-termin",
        "dass-simple-zeit",
        "dass-simple-kommen",
        "dass-separable-anrufen",
        "dass-separable-aufstehen",
        "dass-separable-einkaufen",
        "dass-modal-kommen",
        "dass-modal-lernen",
        "dass-modal-arbeiten"
      ]),
    },
  ],
};
