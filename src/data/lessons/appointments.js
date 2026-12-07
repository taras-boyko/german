import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"phrase","accepted":["einen Termin vereinbaren"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"phrase","accepted":["einen Termin absagen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"phrase","accepted":["einen Termin verschieben"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"word","accepted":["schieben"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = {"mode":"text","scope":"word","accepted":["geschoben"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"mode":"text","scope":"word","accepted":["feststecken"],"caseSensitive":false,"punctuationSensitive":false};
const shared_6 = {"mode":"text","scope":"word","accepted":["wahrscheinlich"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"mode":"text","scope":"phrase","accepted":["Bescheid sagen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_8 = {"mode":"text","scope":"phrase","accepted":["noch gar nicht"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = {"mode":"text","scope":"word","accepted":["gearbeitet"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"mode":"text","scope":"phrase","accepted":["Sehr geehrte Frau"],"caseSensitive":false,"punctuationSensitive":false};

const cards = [
  {"id":"appointment-vereinbaren-arzt","targetId":"appointment-vereinbaren","type":"recall","word":"einen Termin vereinbaren","translation":"домовитися про зустріч","promptText":"домовитися про зустріч (інфінітив із einen Termin)","support":"Я хочу домовитися про прийом.","example":"Ich möchte einen Termin vereinbaren.","exampleTranslation":"Я хочу домовитися про прийом.","explanation":"Vereinbaren означає домовитися про час зустрічі; Termin тут стоїть в Akkusativ.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_0},
  {"id":"appointment-vereinbaren-buero","targetId":"appointment-vereinbaren","type":"recall","word":"einen Termin vereinbaren","translation":"домовитися про зустріч","promptText":"домовитися про зустріч (інфінітив із einen Termin)","support":"Ми можемо домовитися про зустріч.","example":"Wir können einen Termin vereinbaren.","exampleTranslation":"Ми можемо домовитися про зустріч.","explanation":"Vereinbaren означає домовитися про час зустрічі; Termin тут стоїть в Akkusativ.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_0},
  {"id":"appointment-vereinbaren-morgen","targetId":"appointment-vereinbaren","type":"recall","word":"einen Termin vereinbaren","translation":"домовитися про зустріч","promptText":"домовитися про зустріч (інфінітив із einen Termin)","support":"Вона хоче завтра домовитися про зустріч.","example":"Sie möchte morgen einen Termin vereinbaren.","exampleTranslation":"Вона хоче завтра домовитися про зустріч.","explanation":"Vereinbaren означає домовитися про час зустрічі; Termin тут стоїть в Akkusativ.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_0},
  {"id":"appointment-vereinbaren-reverse","targetId":"appointment-vereinbaren","type":"recall-reverse","word":"einen Termin vereinbaren","translation":"домовитися про зустріч / узгодити зустріч","promptText":"einen Termin vereinbaren","example":"Ich möchte einen Termin vereinbaren.","exampleTranslation":"Я хочу домовитися про прийом.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["домовитися про зустріч","узгодити зустріч"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-absagen-heute","targetId":"appointment-absagen","type":"recall","word":"einen Termin absagen","translation":"скасувати зустріч","promptText":"скасувати зустріч (інфінітив із einen Termin)","support":"Я мушу скасувати зустріч.","example":"Ich muss einen Termin absagen.","exampleTranslation":"Я мушу скасувати зустріч.","explanation":"Absagen означає скасувати; у головному реченні префікс ab відокремлюється.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_1},
  {"id":"appointment-absagen-arzt","targetId":"appointment-absagen","type":"recall","word":"einen Termin absagen","translation":"скасувати зустріч","promptText":"скасувати зустріч (інфінітив із einen Termin)","support":"Вона хоче скасувати прийом.","example":"Sie will einen Termin absagen.","exampleTranslation":"Вона хоче скасувати прийом.","explanation":"Absagen означає скасувати; у головному реченні префікс ab відокремлюється.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_1},
  {"id":"appointment-absagen-morgen","targetId":"appointment-absagen","type":"recall","word":"einen Termin absagen","translation":"скасувати зустріч","promptText":"скасувати зустріч (інфінітив із einen Termin)","support":"Ми мусимо скасувати зустріч.","example":"Wir müssen einen Termin absagen.","exampleTranslation":"Ми мусимо скасувати зустріч.","explanation":"Absagen означає скасувати; у головному реченні префікс ab відокремлюється.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_1},
  {"id":"appointment-absagen-reverse","targetId":"appointment-absagen","type":"recall-reverse","word":"einen Termin absagen","translation":"скасувати зустріч / скасовувати зустріч","promptText":"einen Termin absagen","example":"Ich muss einen Termin absagen.","exampleTranslation":"Я мушу скасувати зустріч.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["скасувати зустріч","скасовувати зустріч"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-verschieben-bitte","targetId":"appointment-verschieben","type":"recall","word":"einen Termin verschieben","translation":"перенести зустріч","promptText":"перенести зустріч на інший час (інфінітив із einen Termin)","support":"Чи можемо ми перенести зустріч?","example":"Können wir einen Termin verschieben?","exampleTranslation":"Чи можемо ми перенести зустріч?","explanation":"Verschieben означає перенести на інший час, а не скасувати.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_2},
  {"id":"appointment-verschieben-morgen","targetId":"appointment-verschieben","type":"recall","word":"einen Termin verschieben","translation":"перенести зустріч","promptText":"перенести зустріч на інший час (інфінітив із einen Termin)","support":"Я хочу перенести зустріч.","example":"Ich möchte einen Termin verschieben.","exampleTranslation":"Я хочу перенести зустріч.","explanation":"Verschieben означає перенести на інший час, а не скасувати.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_2},
  {"id":"appointment-verschieben-krank","targetId":"appointment-verschieben","type":"recall","word":"einen Termin verschieben","translation":"перенести зустріч","promptText":"перенести зустріч на інший час (інфінітив із einen Termin)","support":"Він мусить перенести зустріч.","example":"Er muss einen Termin verschieben.","exampleTranslation":"Він мусить перенести зустріч.","explanation":"Verschieben означає перенести на інший час, а не скасувати.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_2},
  {"id":"appointment-verschieben-reverse","targetId":"appointment-verschieben","type":"recall-reverse","word":"einen Termin verschieben","translation":"перенести зустріч / переносити зустріч","promptText":"einen Termin verschieben","example":"Können wir einen Termin verschieben?","exampleTranslation":"Чи можемо ми перенести зустріч?","category":"TERMINE · PLANUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["перенести зустріч","переносити зустріч"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-schieben-tisch","targetId":"appointment-schieben","type":"recall","word":"schieben","translation":"штовхати; пересувати","promptText":"штовхати або пересувати (інфінітив)","support":"Ми можемо пересунути стіл.","example":"Wir können den Tisch schieben.","exampleTranslation":"Ми можемо пересунути стіл.","explanation":"Schieben — штовхати або пересувати; Partizip II — geschoben. Verschieben також може означати перенести зустріч.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_3},
  {"id":"appointment-schieben-wagen","targetId":"appointment-schieben","type":"recall","word":"schieben","translation":"штовхати; пересувати","promptText":"штовхати або пересувати (інфінітив)","support":"Я мушу штовхати візок.","example":"Ich muss den Wagen schieben.","exampleTranslation":"Я мушу штовхати візок.","explanation":"Schieben — штовхати або пересувати; Partizip II — geschoben. Verschieben також може означати перенести зустріч.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_3},
  {"id":"appointment-schieben-stuhl","targetId":"appointment-schieben","type":"recall","word":"schieben","translation":"штовхати; пересувати","promptText":"штовхати або пересувати (інфінітив)","support":"Вона хоче пересунути стілець.","example":"Sie möchte den Stuhl schieben.","exampleTranslation":"Вона хоче пересунути стілець.","explanation":"Schieben — штовхати або пересувати; Partizip II — geschoben. Verschieben також може означати перенести зустріч.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_3},
  {"id":"appointment-schieben-reverse","targetId":"appointment-schieben","type":"recall-reverse","word":"schieben","translation":"штовхати / пересувати","promptText":"schieben","example":"Wir können den Tisch schieben.","exampleTranslation":"Ми можемо пересунути стіл.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["штовхати","пересувати"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-geschoben-tisch","targetId":"appointment-geschoben","type":"recall","word":"geschoben","translation":"пересунув / пересунула","promptText":"Partizip II від schieben","support":"Я пересунув / пересунула стіл.","example":"Ich habe den Tisch geschoben.","exampleTranslation":"Я пересунув / пересунула стіл.","explanation":"Schieben → hat geschoben. Не плутайте з verschieben → hat verschoben.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_4},
  {"id":"appointment-geschoben-wagen","targetId":"appointment-geschoben","type":"recall","word":"geschoben","translation":"пересунув / пересунула","promptText":"Partizip II від schieben","support":"Він штовхав візок.","example":"Er hat den Wagen geschoben.","exampleTranslation":"Він штовхав візок.","explanation":"Schieben → hat geschoben. Не плутайте з verschieben → hat verschoben.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_4},
  {"id":"appointment-geschoben-stuhl","targetId":"appointment-geschoben","type":"recall","word":"geschoben","translation":"пересунув / пересунула","promptText":"Partizip II від schieben","support":"Вона пересунула стілець.","example":"Sie hat den Stuhl geschoben.","exampleTranslation":"Вона пересунула стілець.","explanation":"Schieben → hat geschoben. Не плутайте з verschieben → hat verschoben.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":shared_4},
  {"id":"appointment-geschoben-reverse","targetId":"appointment-geschoben","type":"recall-reverse","word":"geschoben","translation":"пересунув / пересунула / штовхав / штовхала","promptText":"geschoben","example":"Ich habe den Tisch geschoben.","exampleTranslation":"Я пересунув / пересунула стіл.","category":"TERMINE · PLANUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["пересунув","пересунула","штовхав","штовхала"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-feststecken-aufzug","targetId":"appointment-feststecken","type":"recall","word":"feststecken","translation":"застрягти","promptText":"застрягти (інфінітив)","support":"Я можу застрягти в ліфті.","example":"Ich kann im Aufzug feststecken.","exampleTranslation":"Я можу застрягти в ліфті.","explanation":"Feststecken — відокремлюване дієслово: Ich stecke im Aufzug fest.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_5},
  {"id":"appointment-feststecken-verkehr","targetId":"appointment-feststecken","type":"recall","word":"feststecken","translation":"застрягти","promptText":"застрягти (інфінітив)","support":"Ми можемо застрягти в заторі.","example":"Wir können im Verkehr feststecken.","exampleTranslation":"Ми можемо застрягти в заторі.","explanation":"Feststecken — відокремлюване дієслово: Ich stecke im Aufzug fest.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_5},
  {"id":"appointment-feststecken-tuer","targetId":"appointment-feststecken","type":"recall","word":"feststecken","translation":"застрягти","promptText":"застрягти (інфінітив)","support":"Двері можуть застрягти.","example":"Die Tür kann feststecken.","exampleTranslation":"Двері можуть застрягти.","explanation":"Feststecken — відокремлюване дієслово: Ich stecke im Aufzug fest.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_5},
  {"id":"appointment-feststecken-reverse","targetId":"appointment-feststecken","type":"recall-reverse","word":"feststecken","translation":"застрягти / застрягати","promptText":"feststecken","example":"Ich kann im Aufzug feststecken.","exampleTranslation":"Я можу застрягти в ліфті.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["застрягти","застрягати"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-wahrscheinlich-spaet","targetId":"appointment-wahrscheinlich","type":"recall","word":"wahrscheinlich","translation":"ймовірно","promptText":"ймовірно; скоріше за все","support":"Я, ймовірно, прийду пізніше.","example":"Ich komme wahrscheinlich später.","exampleTranslation":"Я, ймовірно, прийду пізніше.","explanation":"Wahrscheinlich виражає ймовірність, а не певність.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_6},
  {"id":"appointment-wahrscheinlich-morgen","targetId":"appointment-wahrscheinlich","type":"recall","word":"wahrscheinlich","translation":"ймовірно","promptText":"ймовірно; скоріше за все","support":"Вона, ймовірно, буде тут завтра.","example":"Sie ist wahrscheinlich morgen da.","exampleTranslation":"Вона, ймовірно, буде тут завтра.","explanation":"Wahrscheinlich виражає ймовірність, а не певність.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_6},
  {"id":"appointment-wahrscheinlich-frei","targetId":"appointment-wahrscheinlich","type":"recall","word":"wahrscheinlich","translation":"ймовірно","promptText":"ймовірно; скоріше за все","support":"Ми, ймовірно, маємо час.","example":"Wir haben wahrscheinlich Zeit.","exampleTranslation":"Ми, ймовірно, маємо час.","explanation":"Wahrscheinlich виражає ймовірність, а не певність.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_6},
  {"id":"appointment-wahrscheinlich-reverse","targetId":"appointment-wahrscheinlich","type":"recall-reverse","word":"wahrscheinlich","translation":"ймовірно / скоріше за все / напевно","promptText":"wahrscheinlich","example":"Ich komme wahrscheinlich später.","exampleTranslation":"Я, ймовірно, прийду пізніше.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ймовірно","скоріше за все","напевно"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-bescheid-mir","targetId":"appointment-bescheid","type":"recall","word":"Bescheid sagen","translation":"повідомити","promptText":"повідомити когось (сталий вираз із Bescheid)","support":"Можеш повідомити мені?","example":"Kannst du mir Bescheid sagen?","exampleTranslation":"Можеш повідомити мені?","explanation":"Jemandem Bescheid sagen — повідомити комусь; адресат стоїть у Dativ.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_7},
  {"id":"appointment-bescheid-ihm","targetId":"appointment-bescheid","type":"recall","word":"Bescheid sagen","translation":"повідомити","promptText":"повідомити когось (сталий вираз із Bescheid)","support":"Будь ласка, повідомте йому.","example":"Bitte sagen Sie ihm Bescheid.","exampleTranslation":"Будь ласка, повідомте йому.","explanation":"Jemandem Bescheid sagen — повідомити комусь; адресат стоїть у Dativ.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_7},
  {"id":"appointment-bescheid-uns","targetId":"appointment-bescheid","type":"recall","word":"Bescheid sagen","translation":"повідомити","promptText":"повідомити когось (сталий вираз із Bescheid)","support":"Вона хоче повідомити нам.","example":"Sie möchte uns Bescheid sagen.","exampleTranslation":"Вона хоче повідомити нам.","explanation":"Jemandem Bescheid sagen — повідомити комусь; адресат стоїть у Dativ.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_7},
  {"id":"appointment-bescheid-reverse","targetId":"appointment-bescheid","type":"recall-reverse","word":"Bescheid sagen","translation":"повідомити / дати знати","promptText":"Bescheid sagen","example":"Kannst du mir Bescheid sagen?","exampleTranslation":"Можеш повідомити мені?","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["повідомити","дати знати"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-noch-gar-nicht-gearbeitet","targetId":"appointment-noch-gar-nicht","type":"recall","word":"noch gar nicht","translation":"ще зовсім не","promptText":"ще зовсім не (три слова)","support":"Я сьогодні ще зовсім не працював / не працювала.","example":"Ich habe heute noch gar nicht gearbeitet.","exampleTranslation":"Я сьогодні ще зовсім не працював / не працювала.","explanation":"Noch gar nicht підсилює заперечення: дія ще зовсім не відбулася.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_8},
  {"id":"appointment-noch-gar-nicht-gelesen","targetId":"appointment-noch-gar-nicht","type":"recall","word":"noch gar nicht","translation":"ще зовсім не","promptText":"ще зовсім не (три слова)","support":"Я ще зовсім не читав / не читала листа.","example":"Ich habe den Brief noch gar nicht gelesen.","exampleTranslation":"Я ще зовсім не читав / не читала листа.","explanation":"Noch gar nicht підсилює заперечення: дія ще зовсім не відбулася.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_8},
  {"id":"appointment-noch-gar-nicht-gegessen","targetId":"appointment-noch-gar-nicht","type":"recall","word":"noch gar nicht","translation":"ще зовсім не","promptText":"ще зовсім не (три слова)","support":"Ми ще зовсім не їли.","example":"Wir haben noch gar nicht gegessen.","exampleTranslation":"Ми ще зовсім не їли.","explanation":"Noch gar nicht підсилює заперечення: дія ще зовсім не відбулася.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_8},
  {"id":"appointment-noch-gar-nicht-reverse","targetId":"appointment-noch-gar-nicht","type":"recall-reverse","word":"noch gar nicht","translation":"ще зовсім не / ще взагалі не","promptText":"noch gar nicht","example":"Ich habe heute noch gar nicht gearbeitet.","exampleTranslation":"Я сьогодні ще зовсім не працював / не працювала.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ще зовсім не","ще взагалі не"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-gearbeitet-heute","targetId":"appointment-gearbeitet","type":"recall","word":"gearbeitet","translation":"працював / працювала","promptText":"Partizip II від arbeiten","support":"Я сьогодні ще не працював / не працювала.","example":"Ich habe heute noch nicht gearbeitet.","exampleTranslation":"Я сьогодні ще не працював / не працювала.","explanation":"Arbeiten → hat gearbeitet: у Perfekt допоміжне haben стоїть у реченні, а gearbeitet — в кінці.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_9},
  {"id":"appointment-gearbeitet-gestern","targetId":"appointment-gearbeitet","type":"recall","word":"gearbeitet","translation":"працював / працювала","promptText":"Partizip II від arbeiten","support":"Вона вчора довго працювала.","example":"Sie hat gestern lange gearbeitet.","exampleTranslation":"Вона вчора довго працювала.","explanation":"Arbeiten → hat gearbeitet: у Perfekt допоміжне haben стоїть у реченні, а gearbeitet — в кінці.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_9},
  {"id":"appointment-gearbeitet-zusammen","targetId":"appointment-gearbeitet","type":"recall","word":"gearbeitet","translation":"працював / працювала","promptText":"Partizip II від arbeiten","support":"Ми працювали разом.","example":"Wir haben zusammen gearbeitet.","exampleTranslation":"Ми працювали разом.","explanation":"Arbeiten → hat gearbeitet: у Perfekt допоміжне haben стоїть у реченні, а gearbeitet — в кінці.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_9},
  {"id":"appointment-gearbeitet-reverse","targetId":"appointment-gearbeitet","type":"recall-reverse","word":"gearbeitet","translation":"працював / працювала / працювали","promptText":"gearbeitet","example":"Ich habe heute noch nicht gearbeitet.","exampleTranslation":"Я сьогодні ще не працював / не працювала.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["працював","працювала","працювали"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"appointment-geehrte-frau-1","targetId":"appointment-geehrte-frau","type":"recall","word":"Sehr geehrte Frau","translation":"Шановна пані","promptText":"формальне звертання до пані перед прізвищем","support":"Шановна пані Мюллер, я пишу Вам.","example":"Sehr geehrte Frau Müller, ich schreibe Ihnen.","exampleTranslation":"Шановна пані Мюллер, я пишу Вам.","explanation":"Sehr geehrte Frau + прізвище — формальне звертання; geehrte тут не означає інфінітив ehren.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_10},
  {"id":"appointment-geehrte-frau-2","targetId":"appointment-geehrte-frau","type":"recall","word":"Sehr geehrte Frau","translation":"Шановна пані","promptText":"формальне звертання до пані перед прізвищем","support":"Шановна пані Вебер, щиро дякую.","example":"Sehr geehrte Frau Weber, vielen Dank.","exampleTranslation":"Шановна пані Вебер, щиро дякую.","explanation":"Sehr geehrte Frau + прізвище — формальне звертання; geehrte тут не означає інфінітив ehren.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_10},
  {"id":"appointment-geehrte-frau-3","targetId":"appointment-geehrte-frau","type":"recall","word":"Sehr geehrte Frau","translation":"Шановна пані","promptText":"формальне звертання до пані перед прізвищем","support":"Шановна пані Бауер, я прийду пізніше.","example":"Sehr geehrte Frau Bauer, ich komme später.","exampleTranslation":"Шановна пані Бауер, я прийду пізніше.","explanation":"Sehr geehrte Frau + прізвище — формальне звертання; geehrte тут не означає інфінітив ehren.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":shared_10},
  {"id":"appointment-geehrte-frau-reverse","targetId":"appointment-geehrte-frau","type":"recall-reverse","word":"Sehr geehrte Frau","translation":"шановна пані","promptText":"Sehr geehrte Frau","example":"Sehr geehrte Frau Müller, ich schreibe Ihnen.","exampleTranslation":"Шановна пані Мюллер, я пишу Вам.","category":"TERMINE · NACHRICHT","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["шановна пані"],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Домовленості та повідомлення",
  "label": "Домовленості та повідомлення",
  "badge": "Termin",
  "tip": "Arrange, cancel or move appointments and explain a delay.",
  "guide": {
    "title": "Домовленості та повідомлення",
    "intro": "Домовляйтеся про зустріч, повідомляйте про зміни та обирайте формальне або неформальне звертання.",
    "rules": [
      {
        "title": "Домовитися, скасувати чи перенести",
        "detail": "Vereinbaren — домовитися про час, absagen — скасувати, verschieben — перенести на інший час.",
        "formula": "einen Termin vereinbaren · einen Termin absagen · einen Termin verschieben"
      },
      {
        "title": "Затримка і повідомлення",
        "detail": "Feststecken — застрягти; es nicht zum Termin schaffen — не встигнути на зустріч. Jemandem Bescheid sagen — повідомити комусь.",
        "formula": "Ich stecke im Aufzug fest. · Bitte sagen Sie ihm Bescheid."
      },
      {
        "title": "Формальне й неформальне звертання",
        "detail": "У формальному листі використовуйте Sehr geehrte Frau + прізвище та Sie / Ihnen; знайомій людині можна написати Hallo і du.",
        "formula": "Sehr geehrte Frau Müller, · Hallo Anna,"
      },
      {
        "title": "Ще зовсім не",
        "detail": "Noch gar nicht підсилює заперечення. У Perfekt працювати — haben + gearbeitet.",
        "formula": "Ich habe heute noch gar nicht gearbeitet."
      }
    ]
  },
  "id": "appointments",
  "catalog": {"title":"Домовленості та повідомлення","germanTitle":"Termine und Nachrichten","outcome":"Домовлятися про зустріч, переносити або скасовувати її та повідомляти про затримку.","className":"Лексика","level":"A2"},
  cards,
  stages: [
    {
      "id": "appointments-plan-learn",
      "title": "Вивчення: домовленості",
      "objective": "Вивчіть слова для домовленості, скасування й перенесення зустрічі.",
      "mode": "learn",
      "chapter": "Домовленості",
      "phase": "Вивчення",
      "progressId": "appointments-plan-learn",
      cards: selectCards(cardsByKey, [
        "appointment-vereinbaren-arzt",
        "appointment-vereinbaren-buero",
        "appointment-vereinbaren-morgen",
        "appointment-absagen-heute",
        "appointment-absagen-arzt",
        "appointment-absagen-morgen",
        "appointment-verschieben-bitte",
        "appointment-verschieben-morgen",
        "appointment-verschieben-krank",
        "appointment-schieben-tisch",
        "appointment-schieben-wagen",
        "appointment-schieben-stuhl",
        "appointment-geschoben-tisch",
        "appointment-geschoben-wagen",
        "appointment-geschoben-stuhl"
      ]),
    },
    {
      "id": "appointments-plan-practice",
      "title": "Практика: домовленості",
      "objective": "Пригадайте слова й вирази німецькою або їхнє українське значення.",
      "mode": "input",
      "chapter": "Домовленості",
      "phase": "Практика",
      "progressId": "appointments-plan-practice",
      cards: selectCards(cardsByKey, [
        "appointment-vereinbaren-arzt",
        "appointment-vereinbaren-buero",
        "appointment-vereinbaren-morgen",
        "appointment-vereinbaren-reverse",
        "appointment-absagen-heute",
        "appointment-absagen-arzt",
        "appointment-absagen-morgen",
        "appointment-absagen-reverse",
        "appointment-verschieben-bitte",
        "appointment-verschieben-morgen",
        "appointment-verschieben-krank",
        "appointment-verschieben-reverse",
        "appointment-schieben-tisch",
        "appointment-schieben-wagen",
        "appointment-schieben-stuhl",
        "appointment-schieben-reverse",
        "appointment-geschoben-tisch",
        "appointment-geschoben-wagen",
        "appointment-geschoben-stuhl",
        "appointment-geschoben-reverse"
      ]),
    },
    {
      "id": "appointments-message-learn",
      "title": "Вивчення: повідомлення",
      "objective": "Вивчіть слова для повідомлення про затримку та формальне звертання.",
      "mode": "learn",
      "chapter": "Повідомлення",
      "phase": "Вивчення",
      "progressId": "appointments-message-learn",
      cards: selectCards(cardsByKey, [
        "appointment-feststecken-aufzug",
        "appointment-feststecken-verkehr",
        "appointment-feststecken-tuer",
        "appointment-wahrscheinlich-spaet",
        "appointment-wahrscheinlich-morgen",
        "appointment-wahrscheinlich-frei",
        "appointment-bescheid-mir",
        "appointment-bescheid-ihm",
        "appointment-bescheid-uns",
        "appointment-noch-gar-nicht-gearbeitet",
        "appointment-noch-gar-nicht-gelesen",
        "appointment-noch-gar-nicht-gegessen",
        "appointment-gearbeitet-heute",
        "appointment-gearbeitet-gestern",
        "appointment-gearbeitet-zusammen",
        "appointment-geehrte-frau-1",
        "appointment-geehrte-frau-2",
        "appointment-geehrte-frau-3"
      ]),
    },
    {
      "id": "appointments-message-practice",
      "title": "Практика: повідомлення",
      "objective": "Пригадайте слова й вирази німецькою або їхнє українське значення.",
      "mode": "input",
      "chapter": "Повідомлення",
      "phase": "Практика",
      "progressId": "appointments-message-practice",
      cards: selectCards(cardsByKey, [
        "appointment-feststecken-aufzug",
        "appointment-feststecken-verkehr",
        "appointment-feststecken-tuer",
        "appointment-feststecken-reverse",
        "appointment-wahrscheinlich-spaet",
        "appointment-wahrscheinlich-morgen",
        "appointment-wahrscheinlich-frei",
        "appointment-wahrscheinlich-reverse",
        "appointment-bescheid-mir",
        "appointment-bescheid-ihm",
        "appointment-bescheid-uns",
        "appointment-bescheid-reverse",
        "appointment-noch-gar-nicht-gearbeitet",
        "appointment-noch-gar-nicht-gelesen",
        "appointment-noch-gar-nicht-gegessen",
        "appointment-noch-gar-nicht-reverse",
        "appointment-gearbeitet-heute",
        "appointment-gearbeitet-gestern",
        "appointment-gearbeitet-zusammen",
        "appointment-gearbeitet-reverse",
        "appointment-geehrte-frau-1",
        "appointment-geehrte-frau-2",
        "appointment-geehrte-frau-3",
        "appointment-geehrte-frau-reverse"
      ]),
    },
  ],
};
