import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"word","accepted":["war"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = [{"label":"ich"},{"label":"du"},{"label":"er/sie/es"},{"label":"wir"},{"label":"ihr"},{"label":"sie/Sie"}];
const shared_2 = [{"stem":"war","ending":""},{"stem":"war","ending":"st"},{"stem":"war","ending":""},{"stem":"war","ending":"en"},{"stem":"war","ending":"t"},{"stem":"war","ending":"en"}];
const shared_3 = {"label":"Prät.","title":"Präteritum","cells":shared_2};
const shared_4 = [shared_3];
const shared_5 = {"title":"sein · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":0}};
const shared_6 = {"mode":"text","scope":"word","accepted":["warst"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"title":"sein · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":1}};
const shared_8 = {"title":"sein · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":2}};
const shared_9 = {"mode":"text","scope":"word","accepted":["waren"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"title":"sein · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":3}};
const shared_11 = {"mode":"text","scope":"word","accepted":["wart"],"caseSensitive":false,"punctuationSensitive":false};
const shared_12 = {"title":"sein · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":4}};
const shared_13 = {"title":"sein · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_4,"active":{"row":0,"column":5}};
const shared_14 = {"mode":"text","scope":"word","accepted":["hatte"],"caseSensitive":false,"punctuationSensitive":false};
const shared_15 = [{"stem":"hatt","ending":"e"},{"stem":"hatt","ending":"est"},{"stem":"hatt","ending":"e"},{"stem":"hatt","ending":"en"},{"stem":"hatt","ending":"et"},{"stem":"hatt","ending":"en"}];
const shared_16 = {"label":"Prät.","title":"Präteritum","cells":shared_15};
const shared_17 = [shared_16];
const shared_18 = {"title":"haben · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_17,"active":{"row":0,"column":0}};
const shared_19 = {"mode":"text","scope":"word","accepted":["hattest"],"caseSensitive":false,"punctuationSensitive":false};
const shared_20 = {"title":"haben · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_17,"active":{"row":0,"column":1}};
const shared_21 = {"title":"haben · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_17,"active":{"row":0,"column":2}};
const shared_22 = {"mode":"text","scope":"word","accepted":["hatten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_23 = {"title":"haben · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_17,"active":{"row":0,"column":3}};
const shared_24 = {"mode":"text","scope":"word","accepted":["hattet"],"caseSensitive":false,"punctuationSensitive":false};
const shared_25 = {"title":"haben · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_17,"active":{"row":0,"column":4}};
const shared_26 = {"title":"haben · ich = er/sie/es","forms":true,"columns":shared_1,"rows":shared_17,"active":{"row":0,"column":5}};
const shared_27 = [{"role":"first","text":"Sie"},{"role":"verb","text":"hatte"},{"role":"middle","text":"einen Hund"}];
const shared_28 = [shared_27];
const shared_29 = {"mode":"text","scope":"sentence","accepted":["Sie hatte einen Hund."],"caseSensitive":false,"punctuationSensitive":false};
const shared_30 = [{"role":"first","text":"Gestern"},{"role":"verb","text":"hatte"},{"role":"middle","text":"ich keine Zeit"}];
const shared_31 = [shared_30];
const shared_32 = {"mode":"text","scope":"sentence","accepted":["Gestern hatte ich keine Zeit."],"caseSensitive":false,"punctuationSensitive":false};
const shared_33 = ["praeteritum-sein-ich-jung","praeteritum-sein-ich-zuhause","praeteritum-sein-ich-berlin","praeteritum-sein-du-muede","praeteritum-sein-du-krank","praeteritum-sein-du-neugierig","praeteritum-sein-sie-krank","praeteritum-sein-wetter-herrlich","praeteritum-sein-es-kalt","praeteritum-sein-wir-italien","praeteritum-sein-wir-bibliothek","praeteritum-sein-wir-kinder","praeteritum-sein-ihr-puenktlich","praeteritum-sein-ihr-park","praeteritum-sein-ihr-zuhause","praeteritum-sein-freunde-park","praeteritum-sein-sie-berlin","praeteritum-sein-besitzer"];
const shared_34 = ["praeteritum-haben-ich-auto","praeteritum-haben-ich-handy","praeteritum-haben-ich-zeit","praeteritum-haben-du-glueck","praeteritum-haben-du-fahrrad","praeteritum-haben-du-hund","praeteritum-haben-hund-hunger","praeteritum-haben-sie-hund","praeteritum-haben-haus-fenster","praeteritum-haben-wir-spass","praeteritum-haben-wir-karten","praeteritum-haben-wir-pruefung","praeteritum-haben-ihr-wetter","praeteritum-haben-ihr-haus","praeteritum-haben-ihr-zeit","praeteritum-haben-kinder-hunger","praeteritum-haben-freunde-buecher","praeteritum-haben-sie-termin"];
const shared_35 = ["praeteritum-choice-italien","praeteritum-choice-zuhause","praeteritum-choice-bibliothek","praeteritum-choice-film","praeteritum-choice-muede","praeteritum-choice-neugierig","praeteritum-choice-kalt","praeteritum-choice-winter","praeteritum-choice-wetter","praeteritum-choice-fenster","praeteritum-choice-fahrrad","praeteritum-choice-kamin","praeteritum-choice-keine-zeit","praeteritum-choice-viel-zeit","praeteritum-choice-nachmittag","praeteritum-choice-glueck","praeteritum-choice-hunger","praeteritum-choice-spass","praeteritum-story-abends","praeteritum-story-besitzer","praeteritum-story-karten"];
const shared_36 = ["praeteritum-transform-du-muede","praeteritum-transform-es-kalt","praeteritum-transform-wir-schule","praeteritum-transform-sie-hund","praeteritum-transform-wir-hunger","praeteritum-transform-ihr-haus","praeteritum-order-wir-wohnung","praeteritum-order-ich-fahrrad","praeteritum-order-kinder-schule","praeteritum-order-jahr-berge","praeteritum-order-gestern-zeit","praeteritum-order-woche-wetter","praeteritum-translate-haus","praeteritum-translate-muede","praeteritum-translate-winter","praeteritum-translate-hund","praeteritum-translate-zeit","praeteritum-translate-idee"];

const cards = [
  {"id":"praeteritum-sein-ich-jung","targetId":"praeteritum-sein-ich","type":"cloze","word":"ich war","translation":"Раніше я був / була молодим / молодою.","promptText":"Ich ___ früher jung.","support":"Раніше я був / була молодим / молодою.","example":"Ich war früher jung.","exampleTranslation":"Раніше я був / була молодим / молодою.","explanation":"Для ich форма sein у Präteritum збігається з формою er/sie/es. Форма ich: war.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_5},
  {"id":"praeteritum-sein-ich-zuhause","targetId":"praeteritum-sein-ich","type":"cloze","word":"ich war","translation":"Учора я був / була вдома.","promptText":"Gestern ___ ich zu Hause.","support":"Учора я був / була вдома.","example":"Gestern war ich zu Hause.","exampleTranslation":"Учора я був / була вдома.","explanation":"Для ich форма sein у Präteritum збігається з формою er/sie/es. Форма ich: war.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_5},
  {"id":"praeteritum-sein-ich-berlin","targetId":"praeteritum-sein-ich","type":"cloze","word":"ich war","translation":"Торік я часто був / була в Берліні.","promptText":"Letztes Jahr ___ ich oft in Berlin.","support":"Торік я часто був / була в Берліні.","example":"Letztes Jahr war ich oft in Berlin.","exampleTranslation":"Торік я часто був / була в Берліні.","explanation":"Для ich форма sein у Präteritum збігається з формою er/sie/es. Форма ich: war.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_5},
  {"id":"praeteritum-sein-du-muede","targetId":"praeteritum-sein-du","type":"cloze","word":"du warst","translation":"Учора ти був / була дуже стомлений / стомлена.","promptText":"Du ___ gestern sehr müde.","support":"Учора ти був / була дуже стомлений / стомлена.","example":"Du warst gestern sehr müde.","exampleTranslation":"Учора ти був / була дуже стомлений / стомлена.","explanation":"Для du до war додаємо -st. Форма du: warst.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_6,"answerParts":{"stem":"war","ending":"st"},"paradigm":shared_7},
  {"id":"praeteritum-sein-du-krank","targetId":"praeteritum-sein-du","type":"cloze","word":"du warst","translation":"Ти хворів / хворіла минулого тижня?","promptText":"___ du letzte Woche krank?","support":"Ти хворів / хворіла минулого тижня?","example":"Warst du letzte Woche krank?","exampleTranslation":"Ти хворів / хворіла минулого тижня?","explanation":"Для du до war додаємо -st. Форма du: warst.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_6,"answerParts":{"stem":"war","ending":"st"},"paradigm":shared_7},
  {"id":"praeteritum-sein-du-neugierig","targetId":"praeteritum-sein-du","type":"cloze","word":"du warst","translation":"У дитинстві ти був / була дуже допитливим / допитливою.","promptText":"Als Kind ___ du sehr neugierig.","support":"У дитинстві ти був / була дуже допитливим / допитливою.","example":"Als Kind warst du sehr neugierig.","exampleTranslation":"У дитинстві ти був / була дуже допитливим / допитливою.","explanation":"Для du до war додаємо -st. Форма du: warst.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_6,"answerParts":{"stem":"war","ending":"st"},"paradigm":shared_7},
  {"id":"praeteritum-sein-sie-krank","targetId":"praeteritum-sein-er","type":"cloze","word":"er/sie/es war","translation":"Учора вона хворіла.","promptText":"Sie ___ gestern krank.","support":"Учора вона хворіла.","example":"Sie war gestern krank.","exampleTranslation":"Учора вона хворіла.","explanation":"Для er, sie, es і підмета в однині вживаємо ту саму форму, що й для ich. Форма er/sie/es: war.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_8},
  {"id":"praeteritum-sein-wetter-herrlich","targetId":"praeteritum-sein-er","type":"cloze","word":"er/sie/es war","translation":"Погода була чудовою.","promptText":"Das Wetter ___ herrlich.","support":"Погода була чудовою.","example":"Das Wetter war herrlich.","exampleTranslation":"Погода була чудовою.","explanation":"Для er, sie, es і підмета в однині вживаємо ту саму форму, що й для ich. Форма er/sie/es: war.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_8},
  {"id":"praeteritum-sein-es-kalt","targetId":"praeteritum-sein-er","type":"cloze","word":"er/sie/es war","translation":"Надворі було холодно.","promptText":"Es ___ draußen kalt.","support":"Надворі було холодно.","example":"Es war draußen kalt.","exampleTranslation":"Надворі було холодно.","explanation":"Для er, sie, es і підмета в однині вживаємо ту саму форму, що й для ich. Форма er/sie/es: war.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_8},
  {"id":"praeteritum-sein-wir-italien","targetId":"praeteritum-sein-wir","type":"cloze","word":"wir waren","translation":"Торік ми були у відпустці в Італії.","promptText":"Letztes Jahr ___ wir in Italien im Urlaub.","support":"Торік ми були у відпустці в Італії.","example":"Letztes Jahr waren wir in Italien im Urlaub.","exampleTranslation":"Торік ми були у відпустці в Італії.","explanation":"Для wir до war додаємо -en. Форма wir: waren.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_10},
  {"id":"praeteritum-sein-wir-bibliothek","targetId":"praeteritum-sein-wir","type":"cloze","word":"wir waren","translation":"Два роки тому ми часто були в бібліотеці.","promptText":"Wir ___ vor zwei Jahren oft in der Bibliothek.","support":"Два роки тому ми часто були в бібліотеці.","example":"Wir waren vor zwei Jahren oft in der Bibliothek.","exampleTranslation":"Два роки тому ми часто були в бібліотеці.","explanation":"Для wir до war додаємо -en. Форма wir: waren.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_10},
  {"id":"praeteritum-sein-wir-kinder","targetId":"praeteritum-sein-wir","type":"cloze","word":"wir waren","translation":"У дитинстві ми завжди були допитливими.","promptText":"Als Kinder ___ wir immer neugierig.","support":"У дитинстві ми завжди були допитливими.","example":"Als Kinder waren wir immer neugierig.","exampleTranslation":"У дитинстві ми завжди були допитливими.","explanation":"Для wir до war додаємо -en. Форма wir: waren.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_10},
  {"id":"praeteritum-sein-ihr-puenktlich","targetId":"praeteritum-sein-ihr","type":"cloze","word":"ihr wart","translation":"Учора ви були пунктуальними.","promptText":"Ihr ___ gestern pünktlich.","support":"Учора ви були пунктуальними.","example":"Ihr wart gestern pünktlich.","exampleTranslation":"Учора ви були пунктуальними.","explanation":"Для ihr до war додаємо -t. Форма ihr: wart.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"war","ending":"t"},"paradigm":shared_12},
  {"id":"praeteritum-sein-ihr-park","targetId":"praeteritum-sein-ihr","type":"cloze","word":"ihr wart","translation":"Ви раніше часто були в парку?","promptText":"___ ihr früher oft im Park?","support":"Ви раніше часто були в парку?","example":"Wart ihr früher oft im Park?","exampleTranslation":"Ви раніше часто були в парку?","explanation":"Для ihr до war додаємо -t. Форма ihr: wart.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"war","ending":"t"},"paradigm":shared_12},
  {"id":"praeteritum-sein-ihr-zuhause","targetId":"praeteritum-sein-ihr","type":"cloze","word":"ihr wart","translation":"На вихідних ви були вдома.","promptText":"Ihr ___ am Wochenende zu Hause.","support":"На вихідних ви були вдома.","example":"Ihr wart am Wochenende zu Hause.","exampleTranslation":"На вихідних ви були вдома.","explanation":"Для ihr до war додаємо -t. Форма ihr: wart.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"war","ending":"t"},"paradigm":shared_12},
  {"id":"praeteritum-sein-freunde-park","targetId":"praeteritum-sein-sie","type":"cloze","word":"sie/Sie waren","translation":"Раніше мої друзі щодня після обіду були в парку.","promptText":"Meine Freunde ___ früher jeden Nachmittag im Park.","support":"Раніше мої друзі щодня після обіду були в парку.","example":"Meine Freunde waren früher jeden Nachmittag im Park.","exampleTranslation":"Раніше мої друзі щодня після обіду були в парку.","explanation":"Для sie (вони) і ввічливого Sie форма така сама, як для wir. Форма sie/Sie: waren.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_13},
  {"id":"praeteritum-sein-sie-berlin","targetId":"praeteritum-sein-sie","type":"cloze","word":"sie/Sie waren","translation":"Учора Ви були в Берліні.","promptText":"Sie ___ gestern in Berlin.","support":"Учора Ви були в Берліні.","example":"Sie waren gestern in Berlin.","exampleTranslation":"Учора Ви були в Берліні.","explanation":"Для sie (вони) і ввічливого Sie форма така сама, як для wir. Форма sie/Sie: waren.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_13},
  {"id":"praeteritum-sein-besitzer","targetId":"praeteritum-sein-sie","type":"cloze","word":"sie/Sie waren","translation":"Господарі були дуже привітними.","promptText":"Die Besitzer ___ sehr freundlich.","support":"Господарі були дуже привітними.","example":"Die Besitzer waren sehr freundlich.","exampleTranslation":"Господарі були дуже привітними.","explanation":"Для sie (вони) і ввічливого Sie форма така сама, як для wir. Форма sie/Sie: waren.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_13},
  {"id":"praeteritum-haben-ich-auto","targetId":"praeteritum-haben-ich","type":"cloze","word":"ich hatte","translation":"Тоді в мене не було власного автомобіля.","promptText":"Ich ___ damals kein eigenes Auto.","support":"Тоді в мене не було власного автомобіля.","example":"Ich hatte damals kein eigenes Auto.","exampleTranslation":"Тоді в мене не було власного автомобіля.","explanation":"Для ich форма haben у Präteritum збігається з формою er/sie/es. Форма ich: hatte.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_18},
  {"id":"praeteritum-haben-ich-handy","targetId":"praeteritum-haben-ich","type":"cloze","word":"ich hatte","translation":"Раніше в мене був мобільний телефон.","promptText":"Früher ___ ich ein Handy.","support":"Раніше в мене був мобільний телефон.","example":"Früher hatte ich ein Handy.","exampleTranslation":"Раніше в мене був мобільний телефон.","explanation":"Для ich форма haben у Präteritum збігається з формою er/sie/es. Форма ich: hatte.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_18},
  {"id":"praeteritum-haben-ich-zeit","targetId":"praeteritum-haben-ich","type":"cloze","word":"ich hatte","translation":"Учора в мене не було часу.","promptText":"Gestern ___ ich keine Zeit.","support":"Учора в мене не було часу.","example":"Gestern hatte ich keine Zeit.","exampleTranslation":"Учора в мене не було часу.","explanation":"Для ich форма haben у Präteritum збігається з формою er/sie/es. Форма ich: hatte.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_18},
  {"id":"praeteritum-haben-du-glueck","targetId":"praeteritum-haben-du","type":"cloze","word":"du hattest","translation":"Учора тобі дуже пощастило.","promptText":"Du ___ gestern viel Glück.","support":"Учора тобі дуже пощастило.","example":"Du hattest gestern viel Glück.","exampleTranslation":"Учора тобі дуже пощастило.","explanation":"Для du до основи hatt додаємо -est. Форма du: hattest.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_19,"answerParts":{"stem":"hatt","ending":"est"},"paradigm":shared_20},
  {"id":"praeteritum-haben-du-fahrrad","targetId":"praeteritum-haben-du","type":"cloze","word":"du hattest","translation":"Раніше в тебе був велосипед?","promptText":"___ du früher ein Fahrrad?","support":"Раніше в тебе був велосипед?","example":"Hattest du früher ein Fahrrad?","exampleTranslation":"Раніше в тебе був велосипед?","explanation":"Для du до основи hatt додаємо -est. Форма du: hattest.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_19,"answerParts":{"stem":"hatt","ending":"est"},"paradigm":shared_20},
  {"id":"praeteritum-haben-du-hund","targetId":"praeteritum-haben-du","type":"cloze","word":"du hattest","translation":"У дитинстві в тебе був собака.","promptText":"Als Kind ___ du einen Hund.","support":"У дитинстві в тебе був собака.","example":"Als Kind hattest du einen Hund.","exampleTranslation":"У дитинстві в тебе був собака.","explanation":"Для du до основи hatt додаємо -est. Форма du: hattest.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_19,"answerParts":{"stem":"hatt","ending":"est"},"paradigm":shared_20},
  {"id":"praeteritum-haben-hund-hunger","targetId":"praeteritum-haben-er","type":"cloze","word":"er/sie/es hatte","translation":"Собака був голодний.","promptText":"Der Hund ___ Hunger.","support":"Собака був голодний.","example":"Der Hund hatte Hunger.","exampleTranslation":"Собака був голодний.","explanation":"Для er, sie, es і підмета в однині вживаємо ту саму форму, що й для ich. Форма er/sie/es: hatte.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_21},
  {"id":"praeteritum-haben-sie-hund","targetId":"praeteritum-haben-er","type":"cloze","word":"er/sie/es hatte","translation":"Раніше в неї був собака.","promptText":"Sie ___ früher einen Hund.","support":"Раніше в неї був собака.","example":"Sie hatte früher einen Hund.","exampleTranslation":"Раніше в неї був собака.","explanation":"Для er, sie, es і підмета в однині вживаємо ту саму форму, що й для ich. Форма er/sie/es: hatte.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_21},
  {"id":"praeteritum-haben-haus-fenster","targetId":"praeteritum-haben-er","type":"cloze","word":"er/sie/es hatte","translation":"Будинок мав багато вікон.","promptText":"Das Haus ___ viele Fenster.","support":"Будинок мав багато вікон.","example":"Das Haus hatte viele Fenster.","exampleTranslation":"Будинок мав багато вікон.","explanation":"Для er, sie, es і підмета в однині вживаємо ту саму форму, що й для ich. Форма er/sie/es: hatte.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_21},
  {"id":"praeteritum-haben-wir-spass","targetId":"praeteritum-haben-wir","type":"cloze","word":"wir hatten","translation":"Ми добре провели час у кіно.","promptText":"Wir ___ viel Spaß im Kino.","support":"Ми добре провели час у кіно.","example":"Wir hatten viel Spaß im Kino.","exampleTranslation":"Ми добре провели час у кіно.","explanation":"Для wir до основи hatt додаємо -en. Форма wir: hatten.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_23},
  {"id":"praeteritum-haben-wir-karten","targetId":"praeteritum-haben-wir","type":"cloze","word":"wir hatten","translation":"У мого брата й мене була карткова гра.","promptText":"Mein Bruder und ich ___ ein Kartenspiel.","support":"У мого брата й мене була карткова гра.","example":"Mein Bruder und ich hatten ein Kartenspiel.","exampleTranslation":"У мого брата й мене була карткова гра.","explanation":"Для wir до основи hatt додаємо -en. Форма wir: hatten.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_23},
  {"id":"praeteritum-haben-wir-pruefung","targetId":"praeteritum-haben-wir","type":"cloze","word":"wir hatten","translation":"Минулого тижня в нас був іспит з німецької.","promptText":"Wir ___ letzte Woche eine Deutschprüfung.","support":"Минулого тижня в нас був іспит з німецької.","example":"Wir hatten letzte Woche eine Deutschprüfung.","exampleTranslation":"Минулого тижня в нас був іспит з німецької.","explanation":"Для wir до основи hatt додаємо -en. Форма wir: hatten.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_23},
  {"id":"praeteritum-haben-ihr-wetter","targetId":"praeteritum-haben-ihr","type":"cloze","word":"ihr hattet","translation":"Вам справді пощастило з погодою.","promptText":"Ihr ___ wirklich Glück mit dem Wetter.","support":"Вам справді пощастило з погодою.","example":"Ihr hattet wirklich Glück mit dem Wetter.","exampleTranslation":"Вам справді пощастило з погодою.","explanation":"Для ihr до основи hatt додаємо -et. Форма ihr: hattet.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_24,"answerParts":{"stem":"hatt","ending":"et"},"paradigm":shared_25},
  {"id":"praeteritum-haben-ihr-haus","targetId":"praeteritum-haben-ihr","type":"cloze","word":"ihr hattet","translation":"У вас раніше був гарний будинок?","promptText":"___ ihr früher ein schönes Haus?","support":"У вас раніше був гарний будинок?","example":"Hattet ihr früher ein schönes Haus?","exampleTranslation":"У вас раніше був гарний будинок?","explanation":"Для ihr до основи hatt додаємо -et. Форма ihr: hattet.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_24,"answerParts":{"stem":"hatt","ending":"et"},"paradigm":shared_25},
  {"id":"praeteritum-haben-ihr-zeit","targetId":"praeteritum-haben-ihr","type":"cloze","word":"ihr hattet","translation":"Учора у вас було багато часу.","promptText":"Ihr ___ gestern viel Zeit.","support":"Учора у вас було багато часу.","example":"Ihr hattet gestern viel Zeit.","exampleTranslation":"Учора у вас було багато часу.","explanation":"Для ihr до основи hatt додаємо -et. Форма ihr: hattet.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_24,"answerParts":{"stem":"hatt","ending":"et"},"paradigm":shared_25},
  {"id":"praeteritum-haben-kinder-hunger","targetId":"praeteritum-haben-sie","type":"cloze","word":"sie/Sie hatten","translation":"Діти були голодні.","promptText":"Die Kinder ___ Hunger.","support":"Діти були голодні.","example":"Die Kinder hatten Hunger.","exampleTranslation":"Діти були голодні.","explanation":"Для sie (вони) і ввічливого Sie форма така сама, як для wir. Форма sie/Sie: hatten.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_26},
  {"id":"praeteritum-haben-freunde-buecher","targetId":"praeteritum-haben-sie","type":"cloze","word":"sie/Sie hatten","translation":"Раніше в моїх друзів було багато книжок.","promptText":"Meine Freunde ___ früher viele Bücher.","support":"Раніше в моїх друзів було багато книжок.","example":"Meine Freunde hatten früher viele Bücher.","exampleTranslation":"Раніше в моїх друзів було багато книжок.","explanation":"Для sie (вони) і ввічливого Sie форма така сама, як для wir. Форма sie/Sie: hatten.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_26},
  {"id":"praeteritum-haben-sie-termin","targetId":"praeteritum-haben-sie","type":"cloze","word":"sie/Sie hatten","translation":"Учора у Вас була домовлена зустріч.","promptText":"Sie ___ gestern einen Termin.","support":"Учора у Вас була домовлена зустріч.","example":"Sie hatten gestern einen Termin.","exampleTranslation":"Учора у Вас була домовлена зустріч.","explanation":"Для sie (вони) і ввічливого Sie форма така сама, як для wir. Форма sie/Sie: hatten.","category":"PRÄTERITUM · FORMEN","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_26},
  {"id":"praeteritum-choice-italien","targetId":"praeteritum-choice-place","type":"cloze","word":"wir waren","translation":"Торік ми були у відпустці в Італії.","promptText":"Letztes Jahr ___ wir in Italien im Urlaub.","support":"Торік ми були у відпустці в Італії.","example":"Letztes Jahr waren wir in Italien im Urlaub.","exampleTranslation":"Торік ми були у відпустці в Італії.","explanation":"Місце перебування описує sein у минулому часі. Форма wir: waren.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_10},
  {"id":"praeteritum-choice-zuhause","targetId":"praeteritum-choice-place","type":"cloze","word":"ich war","translation":"Учора я був / була вдома.","promptText":"Gestern ___ ich zu Hause.","support":"Учора я був / була вдома.","example":"Gestern war ich zu Hause.","exampleTranslation":"Учора я був / була вдома.","explanation":"Місце перебування описує sein у минулому часі. Форма ich: war.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_5},
  {"id":"praeteritum-choice-bibliothek","targetId":"praeteritum-choice-place","type":"cloze","word":"du warst","translation":"Два роки тому ти часто був / була в бібліотеці.","promptText":"Vor zwei Jahren ___ du oft in der Bibliothek.","support":"Два роки тому ти часто був / була в бібліотеці.","example":"Vor zwei Jahren warst du oft in der Bibliothek.","exampleTranslation":"Два роки тому ти часто був / була в бібліотеці.","explanation":"Місце перебування описує sein у минулому часі. Форма du: warst.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_6,"answerParts":{"stem":"war","ending":"st"},"paradigm":shared_7},
  {"id":"praeteritum-choice-film","targetId":"praeteritum-choice-condition","type":"cloze","word":"er/sie/es war","translation":"Фільм був дуже захопливим.","promptText":"Der Film ___ sehr spannend.","support":"Фільм був дуже захопливим.","example":"Der Film war sehr spannend.","exampleTranslation":"Фільм був дуже захопливим.","explanation":"Стан або ознаку з прикметником описує sein у минулому часі. Форма er/sie/es: war.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_8},
  {"id":"praeteritum-choice-muede","targetId":"praeteritum-choice-condition","type":"cloze","word":"du warst","translation":"Учора ти був / була дуже стомлений / стомлена.","promptText":"Gestern ___ du sehr müde.","support":"Учора ти був / була дуже стомлений / стомлена.","example":"Gestern warst du sehr müde.","exampleTranslation":"Учора ти був / була дуже стомлений / стомлена.","explanation":"Стан або ознаку з прикметником описує sein у минулому часі. Форма du: warst.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_6,"answerParts":{"stem":"war","ending":"st"},"paradigm":shared_7},
  {"id":"praeteritum-choice-neugierig","targetId":"praeteritum-choice-condition","type":"cloze","word":"wir waren","translation":"У дитинстві ми були допитливими.","promptText":"Als Kinder ___ wir neugierig.","support":"У дитинстві ми були допитливими.","example":"Als Kinder waren wir neugierig.","exampleTranslation":"У дитинстві ми були допитливими.","explanation":"Стан або ознаку з прикметником описує sein у минулому часі. Форма wir: waren.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_10},
  {"id":"praeteritum-choice-kalt","targetId":"praeteritum-choice-weather","type":"cloze","word":"er/sie/es war","translation":"Минулої зими було дуже холодно.","promptText":"Letzten Winter ___ es sehr kalt.","support":"Минулої зими було дуже холодно.","example":"Letzten Winter war es sehr kalt.","exampleTranslation":"Минулої зими було дуже холодно.","explanation":"Погоду й температуру з прикметником описує sein. Форма er/sie/es: war.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_8},
  {"id":"praeteritum-choice-winter","targetId":"praeteritum-choice-weather","type":"cloze","word":"sie/Sie waren","translation":"Раніше зими були холоднішими.","promptText":"Früher ___ die Winter kälter.","support":"Раніше зими були холоднішими.","example":"Früher waren die Winter kälter.","exampleTranslation":"Раніше зими були холоднішими.","explanation":"Погоду й температуру з прикметником описує sein. Форма sie/Sie: waren.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_13},
  {"id":"praeteritum-choice-wetter","targetId":"praeteritum-choice-weather","type":"cloze","word":"er/sie/es war","translation":"Учора погода була чудовою.","promptText":"Das Wetter ___ gestern herrlich.","support":"Учора погода була чудовою.","example":"Das Wetter war gestern herrlich.","exampleTranslation":"Учора погода була чудовою.","explanation":"Погоду й температуру з прикметником описує sein. Форма er/sie/es: war.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_0,"answerParts":{"stem":"war","ending":""},"paradigm":shared_8},
  {"id":"praeteritum-choice-fenster","targetId":"praeteritum-choice-possession","type":"cloze","word":"er/sie/es hatte","translation":"Старий будинок мав багато гарних вікон.","promptText":"Das alte Haus ___ viele schöne Fenster.","support":"Старий будинок мав багато гарних вікон.","example":"Das alte Haus hatte viele schöne Fenster.","exampleTranslation":"Старий будинок мав багато гарних вікон.","explanation":"Наявність або належність чогось виражає haben. Форма er/sie/es: hatte.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_21},
  {"id":"praeteritum-choice-fahrrad","targetId":"praeteritum-choice-possession","type":"cloze","word":"ich hatte","translation":"У дитинстві в мене був червоний велосипед.","promptText":"In meiner Kindheit ___ ich ein rotes Fahrrad.","support":"У дитинстві в мене був червоний велосипед.","example":"In meiner Kindheit hatte ich ein rotes Fahrrad.","exampleTranslation":"У дитинстві в мене був червоний велосипед.","explanation":"Наявність або належність чогось виражає haben. Форма ich: hatte.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_18},
  {"id":"praeteritum-choice-kamin","targetId":"praeteritum-choice-possession","type":"cloze","word":"er/sie/es hatte","translation":"У хатинці був камін.","promptText":"Die Hütte ___ einen Kamin.","support":"У хатинці був камін.","example":"Die Hütte hatte einen Kamin.","exampleTranslation":"У хатинці був камін.","explanation":"Наявність або належність чогось виражає haben. Форма er/sie/es: hatte.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_21},
  {"id":"praeteritum-choice-keine-zeit","targetId":"praeteritum-choice-time","type":"cloze","word":"ich hatte","translation":"Учора в мене не було часу.","promptText":"Gestern ___ ich keine Zeit.","support":"Учора в мене не було часу.","example":"Gestern hatte ich keine Zeit.","exampleTranslation":"Учора в мене не було часу.","explanation":"Наявність часу виражає haben: Zeit haben. Форма ich: hatte.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_18},
  {"id":"praeteritum-choice-viel-zeit","targetId":"praeteritum-choice-time","type":"cloze","word":"wir hatten","translation":"Минулого тижня в нас було багато часу.","promptText":"Letzte Woche ___ wir viel Zeit.","support":"Минулого тижня в нас було багато часу.","example":"Letzte Woche hatten wir viel Zeit.","exampleTranslation":"Минулого тижня в нас було багато часу.","explanation":"Наявність часу виражає haben: Zeit haben. Форма wir: hatten.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_23},
  {"id":"praeteritum-choice-nachmittag","targetId":"praeteritum-choice-time","type":"cloze","word":"ihr hattet","translation":"Раніше у вас був час щодня після обіду.","promptText":"Früher ___ ihr jeden Nachmittag Zeit.","support":"Раніше у вас був час щодня після обіду.","example":"Früher hattet ihr jeden Nachmittag Zeit.","exampleTranslation":"Раніше у вас був час щодня після обіду.","explanation":"Наявність часу виражає haben: Zeit haben. Форма ihr: hattet.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_24,"answerParts":{"stem":"hatt","ending":"et"},"paradigm":shared_25},
  {"id":"praeteritum-choice-glueck","targetId":"praeteritum-choice-experience","type":"cloze","word":"ihr hattet","translation":"Вам справді пощастило з погодою.","promptText":"Ihr ___ wirklich Glück mit dem Wetter.","support":"Вам справді пощастило з погодою.","example":"Ihr hattet wirklich Glück mit dem Wetter.","exampleTranslation":"Вам справді пощастило з погодою.","explanation":"Німецькі вирази Hunger, Glück і Spaß утворюються з haben. Форма ihr: hattet.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_24,"answerParts":{"stem":"hatt","ending":"et"},"paradigm":shared_25},
  {"id":"praeteritum-choice-hunger","targetId":"praeteritum-choice-experience","type":"cloze","word":"er/sie/es hatte","translation":"Собака був голодний.","promptText":"Der Hund ___ Hunger.","support":"Собака був голодний.","example":"Der Hund hatte Hunger.","exampleTranslation":"Собака був голодний.","explanation":"Німецькі вирази Hunger, Glück і Spaß утворюються з haben. Форма er/sie/es: hatte.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"hatt","ending":"e"},"paradigm":shared_21},
  {"id":"praeteritum-choice-spass","targetId":"praeteritum-choice-experience","type":"cloze","word":"wir hatten","translation":"Ми з братом весело каталися на лижах.","promptText":"Mein Bruder und ich ___ viel Spaß beim Skifahren.","support":"Ми з братом весело каталися на лижах.","example":"Mein Bruder und ich hatten viel Spaß beim Skifahren.","exampleTranslation":"Ми з братом весело каталися на лижах.","explanation":"Німецькі вирази Hunger, Glück і Spaß утворюються з haben. Форма wir: hatten.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_23},
  {"id":"praeteritum-story-abends","targetId":"praeteritum-choice-story","type":"cloze","word":"wir waren","translation":"Під час відпустки в горах ми ввечері були в маленькій хатинці.","promptText":"Im Urlaub in den Bergen ___ wir abends in einer kleinen Hütte.","support":"Під час відпустки в горах ми ввечері були в маленькій хатинці.","example":"Im Urlaub in den Bergen waren wir abends in einer kleinen Hütte.","exampleTranslation":"Під час відпустки в горах ми ввечері були в маленькій хатинці.","explanation":"У розповіді обери дієслово за змістом: місце чи ознака — sein, наявність речі — haben. Форма wir: waren.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_10},
  {"id":"praeteritum-story-besitzer","targetId":"praeteritum-choice-story","type":"cloze","word":"sie/Sie waren","translation":"У хатинці господарі були дуже привітними.","promptText":"In der Hütte ___ die Besitzer sehr freundlich.","support":"У хатинці господарі були дуже привітними.","example":"In der Hütte waren die Besitzer sehr freundlich.","exampleTranslation":"У хатинці господарі були дуже привітними.","explanation":"У розповіді обери дієслово за змістом: місце чи ознака — sein, наявність речі — haben. Форма sie/Sie: waren.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_9,"answerParts":{"stem":"war","ending":"en"},"paradigm":shared_13},
  {"id":"praeteritum-story-karten","targetId":"praeteritum-choice-story","type":"cloze","word":"wir hatten","translation":"У відпустці в нас із сестрою була карткова гра.","promptText":"Im Urlaub ___ meine Schwester und ich ein Kartenspiel.","support":"У відпустці в нас із сестрою була карткова гра.","example":"Im Urlaub hatten meine Schwester und ich ein Kartenspiel.","exampleTranslation":"У відпустці в нас із сестрою була карткова гра.","explanation":"У розповіді обери дієслово за змістом: місце чи ознака — sein, наявність речі — haben. Форма wir: hatten.","category":"PRÄTERITUM · LÜCKENTEXT","practiceVariants":false,"response":shared_22,"answerParts":{"stem":"hatt","ending":"en"},"paradigm":shared_23},
  {"id":"praeteritum-transform-du-muede","targetId":"praeteritum-sentence-transform-sein","type":"sentence-build","word":"Du warst müde.","translation":"Ти був / була стомлений / стомлена.","promptText":"Du bist müde.","support":"Постав дієслово у Präteritum; інші слова не змінюй.","example":"Du warst müde.","exampleTranslation":"Ти був / була стомлений / стомлена.","explanation":"Постав форму sein у Präteritum за підметом, решту речення залиш без змін.","structure":[[{"role":"first","text":"Du"},{"role":"verb","text":"warst"},{"role":"middle","text":"müde"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Du warst müde."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-transform-es-kalt","targetId":"praeteritum-sentence-transform-sein","type":"sentence-build","word":"Es war kalt draußen.","translation":"Надворі було холодно.","promptText":"Es ist kalt draußen.","support":"Постав дієслово у Präteritum; інші слова не змінюй.","example":"Es war kalt draußen.","exampleTranslation":"Надворі було холодно.","explanation":"Постав форму sein у Präteritum за підметом, решту речення залиш без змін.","structure":[[{"role":"first","text":"Es"},{"role":"verb","text":"war"},{"role":"middle","text":"kalt draußen"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Es war kalt draußen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-transform-wir-schule","targetId":"praeteritum-sentence-transform-sein","type":"sentence-build","word":"Wir waren in der Schule.","translation":"Ми були в школі.","promptText":"Wir sind in der Schule.","support":"Постав дієслово у Präteritum; інші слова не змінюй.","example":"Wir waren in der Schule.","exampleTranslation":"Ми були в школі.","explanation":"Постав форму sein у Präteritum за підметом, решту речення залиш без змін.","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"waren"},{"role":"middle","text":"in der Schule"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Wir waren in der Schule."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-transform-sie-hund","targetId":"praeteritum-sentence-transform-haben","type":"sentence-build","word":"Sie hatte einen Hund.","translation":"У неї був собака.","promptText":"Sie hat einen Hund.","support":"Постав дієслово у Präteritum; інші слова не змінюй.","example":"Sie hatte einen Hund.","exampleTranslation":"У неї був собака.","explanation":"Постав форму haben у Präteritum за підметом, решту речення залиш без змін.","structure":shared_28,"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":shared_29},
  {"id":"praeteritum-transform-wir-hunger","targetId":"praeteritum-sentence-transform-haben","type":"sentence-build","word":"Wir hatten Hunger.","translation":"Ми були голодні.","promptText":"Wir haben Hunger.","support":"Постав дієслово у Präteritum; інші слова не змінюй.","example":"Wir hatten Hunger.","exampleTranslation":"Ми були голодні.","explanation":"Постав форму haben у Präteritum за підметом, решту речення залиш без змін.","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"hatten"},{"role":"middle","text":"Hunger"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Wir hatten Hunger."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-transform-ihr-haus","targetId":"praeteritum-sentence-transform-haben","type":"sentence-build","word":"Ihr hattet ein schönes Haus.","translation":"У вас був гарний будинок.","promptText":"Ihr habt ein schönes Haus.","support":"Постав дієслово у Präteritum; інші слова не змінюй.","example":"Ihr hattet ein schönes Haus.","exampleTranslation":"У вас був гарний будинок.","explanation":"Постав форму haben у Präteritum за підметом, решту речення залиш без змін.","structure":[[{"role":"first","text":"Ihr"},{"role":"verb","text":"hattet"},{"role":"middle","text":"ein schönes Haus"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Ihr hattet ein schönes Haus."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-order-wir-wohnung","targetId":"praeteritum-sentence-subject-first","type":"sentence-build","word":"Wir hatten eine neue Wohnung.","translation":"Ми мали нову квартиру.","promptText":"eine neue Wohnung / Wir / hatten","support":"Ми мали нову квартиру. Почни з «Wir».","example":"Wir hatten eine neue Wohnung.","exampleTranslation":"Ми мали нову квартиру.","explanation":"Коли підмет стоїть першим, відмінюване дієслово стоїть на другому місці.","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"hatten"},{"role":"middle","text":"eine neue Wohnung"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Wir hatten eine neue Wohnung."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-order-ich-fahrrad","targetId":"praeteritum-sentence-subject-first","type":"sentence-build","word":"Ich hatte ein rotes Fahrrad.","translation":"У мене був червоний велосипед.","promptText":"ein rotes Fahrrad / hatte / Ich","support":"У мене був червоний велосипед. Почни з «Ich».","example":"Ich hatte ein rotes Fahrrad.","exampleTranslation":"У мене був червоний велосипед.","explanation":"Коли підмет стоїть першим, відмінюване дієслово стоїть на другому місці.","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"hatte"},{"role":"middle","text":"ein rotes Fahrrad"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Ich hatte ein rotes Fahrrad."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-order-kinder-schule","targetId":"praeteritum-sentence-subject-first","type":"sentence-build","word":"Die Kinder waren in der Schule.","translation":"Діти були в школі.","promptText":"in der Schule / Die Kinder / waren","support":"Діти були в школі. Почни з «Die Kinder».","example":"Die Kinder waren in der Schule.","exampleTranslation":"Діти були в школі.","explanation":"Коли підмет стоїть першим, відмінюване дієслово стоїть на другому місці.","structure":[[{"role":"first","text":"Die Kinder"},{"role":"verb","text":"waren"},{"role":"middle","text":"in der Schule"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Die Kinder waren in der Schule."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-order-jahr-berge","targetId":"praeteritum-sentence-time-first","type":"sentence-build","word":"Letztes Jahr waren wir in den Bergen.","translation":"Минулого року ми були в горах.","promptText":"wir / in den Bergen / waren / Letztes Jahr","support":"Минулого року ми були в горах. Почни з «Letztes Jahr».","example":"Letztes Jahr waren wir in den Bergen.","exampleTranslation":"Минулого року ми були в горах.","explanation":"Обставина часу займає перше місце, дієслово — друге, а підмет іде після нього.","structure":[[{"role":"first","text":"Letztes Jahr"},{"role":"verb","text":"waren"},{"role":"middle","text":"wir in den Bergen"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Letztes Jahr waren wir in den Bergen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-order-gestern-zeit","targetId":"praeteritum-sentence-time-first","type":"sentence-build","word":"Gestern hatte ich keine Zeit.","translation":"Учора в мене не було часу.","promptText":"keine Zeit / ich / hatte / Gestern","support":"Учора в мене не було часу. Почни з «Gestern».","example":"Gestern hatte ich keine Zeit.","exampleTranslation":"Учора в мене не було часу.","explanation":"Обставина часу займає перше місце, дієслово — друге, а підмет іде після нього.","structure":shared_31,"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":shared_32},
  {"id":"praeteritum-order-woche-wetter","targetId":"praeteritum-sentence-time-first","type":"sentence-build","word":"Letzte Woche war das Wetter schön.","translation":"Минулого тижня погода була гарною.","promptText":"das Wetter / war / schön / Letzte Woche","support":"Минулого тижня погода була гарною. Почни з «Letzte Woche».","example":"Letzte Woche war das Wetter schön.","exampleTranslation":"Минулого тижня погода була гарною.","explanation":"Обставина часу займає перше місце, дієслово — друге, а підмет іде після нього.","structure":[[{"role":"first","text":"Letzte Woche"},{"role":"verb","text":"war"},{"role":"middle","text":"das Wetter schön"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Letzte Woche war das Wetter schön."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-translate-haus","targetId":"praeteritum-sentence-translate-sein","type":"sentence-build","word":"Das Haus war sehr gemütlich.","translation":"Будинок був дуже затишним.","promptText":"Будинок був дуже затишним.","support":"Використай «das Haus» і «sehr gemütlich»; почни з «Das Haus».","example":"Das Haus war sehr gemütlich.","exampleTranslation":"Будинок був дуже затишним.","explanation":"Місце або ознаку в минулому передає sein; форма узгоджується з підметом. У запитанні без питального слова дієслово стоїть першим.","structure":[[{"role":"first","text":"Das Haus"},{"role":"verb","text":"war"},{"role":"middle","text":"sehr gemütlich"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Das Haus war sehr gemütlich."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-translate-muede","targetId":"praeteritum-sentence-translate-sein","type":"sentence-build","word":"Warst du gestern müde?","translation":"Ти був / була стомлений / стомлена вчора?","promptText":"Ти був / була стомлений / стомлена вчора?","support":"Використай «du», «gestern» і «müde»; почни з дієслова.","example":"Warst du gestern müde?","exampleTranslation":"Ти був / була стомлений / стомлена вчора?","explanation":"Місце або ознаку в минулому передає sein; форма узгоджується з підметом. У запитанні без питального слова дієслово стоїть першим.","structure":[[{"role":"verb","text":"Warst"},{"role":"middle","text":"du gestern müde"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Warst du gestern müde?"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-translate-winter","targetId":"praeteritum-sentence-translate-sein","type":"sentence-build","word":"Dieser Winter war sehr kalt.","translation":"Ця зима була дуже холодною.","promptText":"Ця зима була дуже холодною.","support":"Використай «dieser Winter» і «sehr kalt»; почни з «Dieser Winter».","example":"Dieser Winter war sehr kalt.","exampleTranslation":"Ця зима була дуже холодною.","explanation":"Місце або ознаку в минулому передає sein; форма узгоджується з підметом. У запитанні без питального слова дієслово стоїть першим.","structure":[[{"role":"first","text":"Dieser Winter"},{"role":"verb","text":"war"},{"role":"middle","text":"sehr kalt"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Dieser Winter war sehr kalt."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"praeteritum-translate-hund","targetId":"praeteritum-sentence-translate-haben","type":"sentence-build","word":"Sie hatte einen Hund.","translation":"Вона мала собаку.","promptText":"Вона мала собаку.","support":"Використай «sie» і «einen Hund»; почни з «Sie».","example":"Sie hatte einen Hund.","exampleTranslation":"Вона мала собаку.","explanation":"Наявність речі, часу або ідеї в минулому передає haben; форма узгоджується з підметом.","structure":shared_28,"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":shared_29},
  {"id":"praeteritum-translate-zeit","targetId":"praeteritum-sentence-translate-haben","type":"sentence-build","word":"Gestern hatte ich keine Zeit.","translation":"Учора в мене не було часу.","promptText":"Учора в мене не було часу.","support":"Використай «gestern», «ich» і «keine Zeit»; почни з «Gestern».","example":"Gestern hatte ich keine Zeit.","exampleTranslation":"Учора в мене не було часу.","explanation":"Наявність речі, часу або ідеї в минулому передає haben; форма узгоджується з підметом.","structure":shared_31,"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":shared_32},
  {"id":"praeteritum-translate-idee","targetId":"praeteritum-sentence-translate-haben","type":"sentence-build","word":"Ich hatte eine tolle Idee für das Projekt.","translation":"Я мав / мала чудову ідею для проєкту.","promptText":"Я мав / мала чудову ідею для проєкту.","support":"Використай «ich», «eine tolle Idee» і «für das Projekt»; почни з «Ich».","example":"Ich hatte eine tolle Idee für das Projekt.","exampleTranslation":"Я мав / мала чудову ідею для проєкту.","explanation":"Наявність речі, часу або ідеї в минулому передає haben; форма узгоджується з підметом.","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"hatte"},{"role":"middle","text":"eine tolle Idee für das Projekt"}]],"category":"PRÄTERITUM · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Ich hatte eine tolle Idee für das Projekt."],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Минулий час: haben і sein",
  "label": "Минулий час: haben і sein",
  "badge": "war",
  "tip": "Для минулого місця чи стану вживайте sein, для наявності речі або часу — haben. Форма залежить від підмета.",
  "guide": {
    "title": "Präteritum: haben і sein",
    "intro": "Ці дієслова часто вживаються в Präteritum навіть у розмові. Вони описують минулий стан, місце перебування або те, що хтось мав.",
    "rules": [
      {
        "title": "Коли вживають Präteritum",
        "detail": "У повідомленнях, репортажах і письмових розповідях Präteritum поширений для багатьох дієслів. У розмові haben і sein часто стоять у Präteritum, навіть коли для інших дієслів уживають Perfekt."
      },
      {
        "title": "Порівняй форми за особами",
        "detail": "Ich і er/sie/es мають однакові форми; wir і sie/Sie теж збігаються.",
        "table": {
          "columns": [
            {
              "label": "haben"
            },
            {
              "label": "sein"
            }
          ],
          "rows": [
            {
              "label": "ich",
              "cells": [
                "hatte",
                "war"
              ]
            },
            {
              "label": "du",
              "cells": [
                "hattest",
                "warst"
              ]
            },
            {
              "label": "er/sie/es",
              "cells": [
                "hatte",
                "war"
              ]
            },
            {
              "label": "wir",
              "cells": [
                "hatten",
                "waren"
              ]
            },
            {
              "label": "ihr",
              "cells": [
                "hattet",
                "wart"
              ]
            },
            {
              "label": "sie/Sie",
              "cells": [
                "hatten",
                "waren"
              ]
            }
          ],
          "highlights": [
            {
              "row": 0,
              "column": 0
            },
            {
              "row": 0,
              "column": 1
            },
            {
              "row": 2,
              "column": 0
            },
            {
              "row": 2,
              "column": 1
            },
            {
              "row": 3,
              "column": 0
            },
            {
              "row": 3,
              "column": 1
            },
            {
              "row": 5,
              "column": 0
            },
            {
              "row": 5,
              "column": 1
            }
          ],
          "note": "Для ich і er/sie/es форми збігаються; для wir і sie/Sie також."
        }
      },
      {
        "title": "Місце й стан",
        "detail": "Sein описує місце перебування або ознаку з прикметником: Ich war in Berlin. Das Wetter war kalt."
      },
      {
        "title": "Речі, час і відчуття",
        "detail": "Haben виражає наявність: Ich hatte ein Auto. Деякі вирази теж уживають haben: Hunger haben, Zeit haben, Glück haben, Spaß haben."
      },
      {
        "title": "Не плутай із допоміжним дієсловом Perfekt",
        "detail": "Тут haben і sein самі називають наявність або стан. Правило вибору допоміжного дієслова для Perfekt — інше."
      },
      {
        "title": "Порівняй із Perfekt",
        "detail": "Той самий минулий стан чи наявність можна передати й через Perfekt, але в розмові короткий Präteritum часто природніший.",
        "formula": "Ich war zu Hause. · Ich bin zu Hause gewesen. · Ich hatte ein Auto. · Ich habe ein Auto gehabt."
      },
      {
        "title": "Порядок слів у реченні",
        "detail": "Відмінювана форма стоїть на другому місці. Після обставини часу підмет іде за дієсловом.",
        "formula": "Gestern war ich zu Hause.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Gestern"
              },
              {
                "role": "verb",
                "text": "war"
              },
              {
                "role": "middle",
                "text": "ich zu Hause"
              }
            ]
          ]
        }
      }
    ]
  },
  "id": "praeteritum-haben-sein",
  "catalog": {"title":"Минулий час: haben і sein","germanTitle":"Präteritum: haben und sein","outcome":"Утворювати форми Präteritum дієслів haben і sein та розповідати про минулі стани, місця й наявність речей.","className":"Морфологія","level":"A1"},
  cards,
  stages: [
    {
      "id": "praeteritum-sein-learn",
      "title": "Форми sein у минулому",
      "objective": "Вивчіть шість форм sein у реченнях про місце й стан.",
      "mode": "learn",
      "chapter": "Форми sein",
      "phase": "Вивчення",
      "progressId": "praeteritum-sein-learn",
      cards: selectCards(cardsByKey, [
        "praeteritum-sein-ich-jung",
        "praeteritum-sein-ich-zuhause",
        "praeteritum-sein-ich-berlin",
        "praeteritum-sein-du-muede",
        "praeteritum-sein-du-krank",
        "praeteritum-sein-du-neugierig",
        "praeteritum-sein-sie-krank",
        "praeteritum-sein-wetter-herrlich",
        "praeteritum-sein-es-kalt",
        "praeteritum-sein-wir-italien",
        "praeteritum-sein-wir-bibliothek",
        "praeteritum-sein-wir-kinder",
        "praeteritum-sein-ihr-puenktlich",
        "praeteritum-sein-ihr-park",
        "praeteritum-sein-ihr-zuhause",
        "praeteritum-sein-freunde-park",
        "praeteritum-sein-sie-berlin",
        "praeteritum-sein-besitzer"
      ]),
    },
    {
      "id": "praeteritum-sein-practice",
      "title": "Практика форм sein",
      "objective": "Введіть форму sein у Präteritum за підметом.",
      "mode": "input",
      "chapter": "Форми sein",
      "phase": "Практика",
      "progressId": "praeteritum-sein-practice",
      cards: selectCards(cardsByKey, [
        "praeteritum-sein-ich-jung",
        "praeteritum-sein-ich-zuhause",
        "praeteritum-sein-ich-berlin",
        "praeteritum-sein-du-muede",
        "praeteritum-sein-du-krank",
        "praeteritum-sein-du-neugierig",
        "praeteritum-sein-sie-krank",
        "praeteritum-sein-wetter-herrlich",
        "praeteritum-sein-es-kalt",
        "praeteritum-sein-wir-italien",
        "praeteritum-sein-wir-bibliothek",
        "praeteritum-sein-wir-kinder",
        "praeteritum-sein-ihr-puenktlich",
        "praeteritum-sein-ihr-park",
        "praeteritum-sein-ihr-zuhause",
        "praeteritum-sein-freunde-park",
        "praeteritum-sein-sie-berlin",
        "praeteritum-sein-besitzer"
      ]),
    },
    {
      "id": "praeteritum-haben-learn",
      "title": "Форми haben у минулому",
      "objective": "Вивчіть шість форм haben у реченнях про минуле.",
      "mode": "learn",
      "chapter": "Форми haben",
      "phase": "Вивчення",
      "progressId": "praeteritum-haben-learn",
      cards: selectCards(cardsByKey, [
        "praeteritum-haben-ich-auto",
        "praeteritum-haben-ich-handy",
        "praeteritum-haben-ich-zeit",
        "praeteritum-haben-du-glueck",
        "praeteritum-haben-du-fahrrad",
        "praeteritum-haben-du-hund",
        "praeteritum-haben-hund-hunger",
        "praeteritum-haben-sie-hund",
        "praeteritum-haben-haus-fenster",
        "praeteritum-haben-wir-spass",
        "praeteritum-haben-wir-karten",
        "praeteritum-haben-wir-pruefung",
        "praeteritum-haben-ihr-wetter",
        "praeteritum-haben-ihr-haus",
        "praeteritum-haben-ihr-zeit",
        "praeteritum-haben-kinder-hunger",
        "praeteritum-haben-freunde-buecher",
        "praeteritum-haben-sie-termin"
      ]),
    },
    {
      "id": "praeteritum-haben-practice",
      "title": "Практика форм haben",
      "objective": "Введіть форму haben у Präteritum за підметом.",
      "mode": "input",
      "chapter": "Форми haben",
      "phase": "Практика",
      "progressId": "praeteritum-haben-practice",
      cards: selectCards(cardsByKey, [
        "praeteritum-haben-ich-auto",
        "praeteritum-haben-ich-handy",
        "praeteritum-haben-ich-zeit",
        "praeteritum-haben-du-glueck",
        "praeteritum-haben-du-fahrrad",
        "praeteritum-haben-du-hund",
        "praeteritum-haben-hund-hunger",
        "praeteritum-haben-sie-hund",
        "praeteritum-haben-haus-fenster",
        "praeteritum-haben-wir-spass",
        "praeteritum-haben-wir-karten",
        "praeteritum-haben-wir-pruefung",
        "praeteritum-haben-ihr-wetter",
        "praeteritum-haben-ihr-haus",
        "praeteritum-haben-ihr-zeit",
        "praeteritum-haben-kinder-hunger",
        "praeteritum-haben-freunde-buecher",
        "praeteritum-haben-sie-termin"
      ]),
    },
    {
      "id": "praeteritum-choice-learn",
      "title": "Місце, стан і наявність",
      "objective": "Порівняйте речення про місця, стани, речі та відпустку.",
      "mode": "learn",
      "chapter": "Вибір за змістом",
      "phase": "Вивчення",
      "progressId": "praeteritum-choice-learn",
      cards: selectCards(cardsByKey, [
        "praeteritum-choice-italien",
        "praeteritum-choice-zuhause",
        "praeteritum-choice-bibliothek",
        "praeteritum-choice-film",
        "praeteritum-choice-muede",
        "praeteritum-choice-neugierig",
        "praeteritum-choice-kalt",
        "praeteritum-choice-winter",
        "praeteritum-choice-wetter",
        "praeteritum-choice-fenster",
        "praeteritum-choice-fahrrad",
        "praeteritum-choice-kamin",
        "praeteritum-choice-keine-zeit",
        "praeteritum-choice-viel-zeit",
        "praeteritum-choice-nachmittag",
        "praeteritum-choice-glueck",
        "praeteritum-choice-hunger",
        "praeteritum-choice-spass",
        "praeteritum-story-abends",
        "praeteritum-story-besitzer",
        "praeteritum-story-karten"
      ]),
    },
    {
      "id": "praeteritum-choice-practice",
      "title": "Практика вибору за змістом",
      "objective": "За змістом введіть форму haben або sein у Präteritum.",
      "mode": "input",
      "chapter": "Вибір за змістом",
      "phase": "Практика",
      "progressId": "praeteritum-choice-practice",
      cards: selectCards(cardsByKey, [
        "praeteritum-choice-italien",
        "praeteritum-choice-zuhause",
        "praeteritum-choice-bibliothek",
        "praeteritum-choice-film",
        "praeteritum-choice-muede",
        "praeteritum-choice-neugierig",
        "praeteritum-choice-kalt",
        "praeteritum-choice-winter",
        "praeteritum-choice-wetter",
        "praeteritum-choice-fenster",
        "praeteritum-choice-fahrrad",
        "praeteritum-choice-kamin",
        "praeteritum-choice-keine-zeit",
        "praeteritum-choice-viel-zeit",
        "praeteritum-choice-nachmittag",
        "praeteritum-choice-glueck",
        "praeteritum-choice-hunger",
        "praeteritum-choice-spass",
        "praeteritum-story-abends",
        "praeteritum-story-besitzer",
        "praeteritum-story-karten"
      ]),
    },
    {
      "id": "praeteritum-sentences-learn",
      "title": "Речення про минуле",
      "objective": "Порівняйте перетворення з Präsens, порядок слів і переклад.",
      "mode": "learn",
      "chapter": "Речення про минуле",
      "phase": "Вивчення",
      "progressId": "praeteritum-sentences-learn",
      cards: selectCards(cardsByKey, [
        "praeteritum-transform-du-muede",
        "praeteritum-transform-es-kalt",
        "praeteritum-transform-wir-schule",
        "praeteritum-transform-sie-hund",
        "praeteritum-transform-wir-hunger",
        "praeteritum-transform-ihr-haus",
        "praeteritum-order-wir-wohnung",
        "praeteritum-order-ich-fahrrad",
        "praeteritum-order-kinder-schule",
        "praeteritum-order-jahr-berge",
        "praeteritum-order-gestern-zeit",
        "praeteritum-order-woche-wetter",
        "praeteritum-translate-haus",
        "praeteritum-translate-muede",
        "praeteritum-translate-winter",
        "praeteritum-translate-hund",
        "praeteritum-translate-zeit",
        "praeteritum-translate-idee"
      ]),
    },
    {
      "id": "praeteritum-sentences-practice",
      "title": "Побудова речень про минуле",
      "objective": "Перетворіть, складіть або перекладіть повне речення за підказкою.",
      "mode": "input",
      "chapter": "Речення про минуле",
      "phase": "Практика",
      "progressId": "praeteritum-sentences-practice",
      cards: selectCards(cardsByKey, [
        "praeteritum-transform-du-muede",
        "praeteritum-transform-es-kalt",
        "praeteritum-transform-wir-schule",
        "praeteritum-transform-sie-hund",
        "praeteritum-transform-wir-hunger",
        "praeteritum-transform-ihr-haus",
        "praeteritum-order-wir-wohnung",
        "praeteritum-order-ich-fahrrad",
        "praeteritum-order-kinder-schule",
        "praeteritum-order-jahr-berge",
        "praeteritum-order-gestern-zeit",
        "praeteritum-order-woche-wetter",
        "praeteritum-translate-haus",
        "praeteritum-translate-muede",
        "praeteritum-translate-winter",
        "praeteritum-translate-hund",
        "praeteritum-translate-zeit",
        "praeteritum-translate-idee"
      ]),
    },
  ],
};
