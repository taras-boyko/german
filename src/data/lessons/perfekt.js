import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"word","accepted":["habe"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"word","accepted":["ist"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = ["perfekt-frame-hausaufgaben","perfekt-frame-abholen","perfekt-frame-schreiben","perfekt-frame-fahren","perfekt-frame-ankommen","perfekt-frame-bleiben"];
const shared_3 = ["perfekt-auxiliary-object-brief","perfekt-auxiliary-object-door","perfekt-auxiliary-object-film","perfekt-auxiliary-activity-work","perfekt-auxiliary-activity-speak","perfekt-auxiliary-activity-sleep","perfekt-auxiliary-movement-berlin","perfekt-auxiliary-movement-arrive","perfekt-auxiliary-movement-home","perfekt-auxiliary-state-asleep","perfekt-auxiliary-state-awake","perfekt-auxiliary-state-become"];
const shared_4 = ["perfekt-regular-machen","perfekt-regular-spielen","perfekt-regular-malen","perfekt-separable-abholen","perfekt-separable-aufraeumen","perfekt-separable-zumachen"];
const shared_5 = ["perfekt-no-ge-erzaehlen","perfekt-no-ge-beantworten","perfekt-no-ge-bearbeiten","perfekt-no-ge-studieren","perfekt-no-ge-reparieren","perfekt-no-ge-telefonieren"];
const shared_6 = ["perfekt-irregular-schreiben","perfekt-irregular-sprechen","perfekt-irregular-abfahren","perfekt-irregular-ankommen","perfekt-irregular-versprechen","perfekt-irregular-verbringen","perfekt-irregular-gefallen","perfekt-irregular-gehoeren"];

const cards = [
  {"id":"perfekt-frame-hausaufgaben","targetId":"perfekt-frame-haben","type":"sentence-build","auxiliary":{"verb":"haben","form":"habe"},"structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"habe"},{"role":"middle","text":"gestern die Hausaufgaben"},{"role":"end","text":"gemacht"}]],"word":"Ich habe gestern die Hausaufgaben gemacht.","translation":"Я вчора зробив / зробила домашнє завдання.","category":"PERFEKT · SATZRAHMEN","promptText":"Я вчора зробив / зробила домашнє завдання.","example":"haben + gemacht","exampleTranslation":"Відмінюване haben стоїть на другому місці, Partizip II — у кінці.","explanation":"Perfekt утворюється з відмінюваної форми haben та Partizip II у кінці речення.","response":{"mode":"text","scope":"sentence","accepted":["Ich habe gestern die Hausaufgaben gemacht."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-frame-abholen","targetId":"perfekt-frame-haben","type":"sentence-build","auxiliary":{"verb":"haben","form":"habe"},"structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"habe"},{"role":"middle","text":"meine Tochter von der Schule"},{"role":"end","text":"abgeholt"}]],"word":"Ich habe meine Tochter von der Schule abgeholt.","translation":"Я забрав / забрала доньку зі школи.","category":"PERFEKT · SATZRAHMEN","promptText":"Я забрав / забрала доньку зі школи.","example":"habe + abgeholt","exampleTranslation":"У відокремлюваному дієслові ge стоїть між префіксом і основою.","explanation":"Abholen утворює Partizip II abgeholt і вживається з haben.","response":{"mode":"text","scope":"sentence","accepted":["Ich habe meine Tochter von der Schule abgeholt."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-frame-schreiben","targetId":"perfekt-frame-haben","type":"sentence-build","auxiliary":{"verb":"haben","form":"hat"},"structure":[[{"role":"first","text":"Sie"},{"role":"verb","text":"hat"},{"role":"middle","text":"eine E-Mail"},{"role":"end","text":"geschrieben"}]],"word":"Sie hat eine E-Mail geschrieben.","translation":"Вона написала електронного листа.","category":"PERFEKT · SATZRAHMEN","promptText":"Вона написала електронного листа.","example":"hat + geschrieben","exampleTranslation":"Неправильний Partizip II потрібно запам’ятати разом з інфінітивом.","explanation":"Schreiben утворює Partizip II geschrieben і вживається з haben.","response":{"mode":"text","scope":"sentence","accepted":["Sie hat eine E-Mail geschrieben."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-frame-fahren","targetId":"perfekt-frame-sein","type":"sentence-build","auxiliary":{"verb":"sein","form":"sind"},"structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"sind"},{"role":"middle","text":"nach Berlin"},{"role":"end","text":"gefahren"}]],"word":"Wir sind nach Berlin gefahren.","translation":"Ми поїхали до Берліна.","category":"PERFEKT · SATZRAHMEN","promptText":"Ми поїхали до Берліна.","example":"sein + gefahren","exampleTranslation":"Рух до іншого місця зазвичай утворює Perfekt із sein.","explanation":"Fahren у значенні руху до іншого місця вживається з sein.","response":{"mode":"text","scope":"sentence","accepted":["Wir sind nach Berlin gefahren."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-frame-ankommen","targetId":"perfekt-frame-sein","type":"sentence-build","auxiliary":{"verb":"sein","form":"ist"},"structure":[[{"role":"first","text":"Der Bus"},{"role":"verb","text":"ist"},{"role":"middle","text":"spät"},{"role":"end","text":"angekommen"}]],"word":"Der Bus ist spät angekommen.","translation":"Автобус прибув пізно.","category":"PERFEKT · SATZRAHMEN","promptText":"Автобус прибув пізно.","example":"ist + angekommen","exampleTranslation":"Ankommen описує прибуття й утворює Perfekt із sein.","explanation":"Ankommen вживається з sein; Partizip II має форму angekommen.","response":{"mode":"text","scope":"sentence","accepted":["Der Bus ist spät angekommen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-frame-bleiben","targetId":"perfekt-frame-sein","type":"sentence-build","auxiliary":{"verb":"sein","form":"ist"},"structure":[[{"role":"first","text":"Er"},{"role":"verb","text":"ist"},{"role":"middle","text":"zu Hause"},{"role":"end","text":"geblieben"}]],"word":"Er ist zu Hause geblieben.","translation":"Він залишився вдома.","category":"PERFEKT · SATZRAHMEN","promptText":"Він залишився вдома.","example":"ist + geblieben","exampleTranslation":"Bleiben належить до поширених дієслів, що утворюють Perfekt із sein.","explanation":"Bleiben вживається з sein і має Partizip II geblieben.","response":{"mode":"text","scope":"sentence","accepted":["Er ist zu Hause geblieben."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-auxiliary-object-brief","targetId":"perfekt-auxiliary-haben-object","type":"cloze","auxiliary":{"verb":"haben","form":"habe"},"word":"Ich habe einen Brief geschrieben.","translation":"Я написав / написала листа.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Ich ___ einen Brief geschrieben.","support":"У реченні є прямий додаток: einen Brief.","example":"Ich habe einen Brief geschrieben.","exampleTranslation":"Прямий додаток зазвичай вимагає haben.","explanation":"Використовуємо haben, бо дія має прямий додаток einen Brief.","practiceVariants":false,"response":shared_0},
  {"id":"perfekt-auxiliary-object-door","targetId":"perfekt-auxiliary-haben-object","type":"cloze","auxiliary":{"verb":"haben","form":"hat"},"word":"Sie hat die Tür geöffnet.","translation":"Вона відчинила двері.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Sie ___ die Tür geöffnet.","support":"У реченні є прямий додаток: die Tür.","example":"Sie hat die Tür geöffnet.","exampleTranslation":"Прямий додаток зазвичай вимагає haben.","explanation":"Використовуємо haben, бо дія має прямий додаток die Tür.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["hat"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-auxiliary-object-film","targetId":"perfekt-auxiliary-haben-object","type":"cloze","auxiliary":{"verb":"haben","form":"habt"},"word":"Ihr habt den Film gesehen.","translation":"Ви подивилися фільм.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Ihr ___ den Film gesehen.","support":"У реченні є прямий додаток: den Film.","example":"Ihr habt den Film gesehen.","exampleTranslation":"Прямий додаток зазвичай вимагає haben.","explanation":"Використовуємо haben, бо дія має прямий додаток den Film.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["habt"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-auxiliary-activity-work","targetId":"perfekt-auxiliary-haben-activity","type":"cloze","auxiliary":{"verb":"haben","form":"habe"},"word":"Ich habe gestern gearbeitet.","translation":"Я вчора працював / працювала.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Ich ___ gestern gearbeitet.","support":"Це просто дія, без переміщення до іншого місця.","example":"Ich habe gestern gearbeitet.","exampleTranslation":"Звичайна діяльність утворює Perfekt із haben.","explanation":"Використовуємо haben, бо arbeiten описує діяльність, а не переміщення.","practiceVariants":false,"response":shared_0},
  {"id":"perfekt-auxiliary-activity-speak","targetId":"perfekt-auxiliary-haben-activity","type":"cloze","auxiliary":{"verb":"haben","form":"haben"},"word":"Wir haben lange gesprochen.","translation":"Ми довго розмовляли.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Wir ___ lange gesprochen.","support":"Це діяльність, а не зміна місця.","example":"Wir haben lange gesprochen.","exampleTranslation":"Звичайна діяльність утворює Perfekt із haben.","explanation":"Використовуємо haben, бо sprechen описує діяльність.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["haben"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-auxiliary-activity-sleep","targetId":"perfekt-auxiliary-haben-activity","type":"cloze","auxiliary":{"verb":"haben","form":"hast"},"word":"Du hast gut geschlafen.","translation":"Ти добре спав / спала.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Du ___ gut geschlafen.","support":"Це стан або діяльність без переміщення.","example":"Du hast gut geschlafen.","exampleTranslation":"Сон утворює Perfekt із haben.","explanation":"Використовуємо haben, бо schlafen не означає переміщення або зміну стану.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["hast"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-auxiliary-movement-berlin","targetId":"perfekt-auxiliary-sein-movement","type":"cloze","auxiliary":{"verb":"sein","form":"ist"},"word":"Er ist nach Berlin gefahren.","translation":"Він поїхав до Берліна.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Er ___ nach Berlin gefahren.","support":"Підмет перемістився до іншого місця: nach Berlin.","example":"Er ist nach Berlin gefahren.","exampleTranslation":"Переміщення до іншого місця зазвичай вимагає sein.","explanation":"Використовуємо sein, бо fahren описує переміщення до іншого місця.","practiceVariants":false,"response":shared_1},
  {"id":"perfekt-auxiliary-movement-arrive","targetId":"perfekt-auxiliary-sein-movement","type":"cloze","auxiliary":{"verb":"sein","form":"sind"},"word":"Wir sind spät angekommen.","translation":"Ми прибули пізно.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Wir ___ spät angekommen.","support":"Дієслово означає прибуття.","example":"Wir sind spät angekommen.","exampleTranslation":"Прибуття утворює Perfekt із sein.","explanation":"Використовуємо sein, бо ankommen означає прибуття в інше місце.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["sind"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-auxiliary-movement-home","targetId":"perfekt-auxiliary-sein-movement","type":"cloze","auxiliary":{"verb":"sein","form":"seid"},"word":"Ihr seid nach Hause gegangen.","translation":"Ви пішли додому.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Ihr ___ nach Hause gegangen.","support":"Підмет перемістився додому.","example":"Ihr seid nach Hause gegangen.","exampleTranslation":"Переміщення до іншого місця зазвичай вимагає sein.","explanation":"Використовуємо sein, бо gehen описує переміщення.","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["seid"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-auxiliary-state-asleep","targetId":"perfekt-auxiliary-sein-state","type":"cloze","auxiliary":{"verb":"sein","form":"ist"},"word":"Das Kind ist eingeschlafen.","translation":"Дитина заснула.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Das Kind ___ eingeschlafen.","support":"Відбулася зміна стану: дитина не спала, а потім заснула.","example":"Das Kind ist eingeschlafen.","exampleTranslation":"Зміна стану утворює Perfekt із sein.","explanation":"Використовуємо sein, бо einschlafen означає перехід у новий стан.","practiceVariants":false,"response":shared_1},
  {"id":"perfekt-auxiliary-state-awake","targetId":"perfekt-auxiliary-sein-state","type":"cloze","auxiliary":{"verb":"sein","form":"ist"},"word":"Meine Schwester ist aufgewacht.","translation":"Моя сестра прокинулася.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Meine Schwester ___ aufgewacht.","support":"Відбулася зміна стану: від сну до пробудження.","example":"Meine Schwester ist aufgewacht.","exampleTranslation":"Зміна стану утворює Perfekt із sein.","explanation":"Використовуємо sein, бо aufwachen означає зміну стану.","practiceVariants":false,"response":shared_1},
  {"id":"perfekt-auxiliary-state-become","targetId":"perfekt-auxiliary-sein-state","type":"cloze","auxiliary":{"verb":"sein","form":"ist"},"word":"Der Mann ist krank geworden.","translation":"Чоловік захворів.","category":"PERFEKT · HABEN ODER SEIN","promptText":"Der Mann ___ krank geworden.","support":"Стан змінився: здоровий → хворий.","example":"Der Mann ist krank geworden.","exampleTranslation":"Зміна стану утворює Perfekt із sein.","explanation":"Використовуємо sein, бо werden означає перехід у новий стан.","practiceVariants":false,"response":shared_1},
  {"id":"perfekt-regular-machen","targetId":"perfekt-participle-machen","type":"recall","word":"gemacht","translation":"Partizip II від machen · робити","category":"PERFEKT · GE-…-T","promptText":"Утвори Partizip II: machen","example":"Ich habe meine Hausaufgaben gemacht.","exampleTranslation":"Я зробив / зробила домашнє завдання.","explanation":"Регулярне дієслово: ge- + mach + -t.","response":{"mode":"text","scope":"word","accepted":["gemacht"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-regular-spielen","targetId":"perfekt-participle-spielen","type":"recall","word":"gespielt","translation":"Partizip II від spielen · грати","category":"PERFEKT · GE-…-T","promptText":"Утвори Partizip II: spielen","example":"Die Kinder haben im Park gespielt.","exampleTranslation":"Діти гралися в парку.","explanation":"Регулярне дієслово: ge- + spiel + -t.","response":{"mode":"text","scope":"word","accepted":["gespielt"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-regular-malen","targetId":"perfekt-participle-malen","type":"recall","word":"gemalt","translation":"Partizip II від malen · малювати","category":"PERFEKT · GE-…-T","promptText":"Утвори Partizip II: malen","example":"Du hast ein schönes Bild gemalt.","exampleTranslation":"Ти намалював / намалювала гарну картину.","explanation":"Регулярне дієслово: ge- + mal + -t.","response":{"mode":"text","scope":"word","accepted":["gemalt"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-separable-abholen","targetId":"perfekt-participle-abholen","type":"recall","word":"abgeholt","translation":"Partizip II від abholen · забирати","category":"PERFEKT · TRENNBAR","promptText":"Утвори Partizip II: abholen","example":"Ich habe meine Tochter von der Schule abgeholt.","exampleTranslation":"Я забрав / забрала доньку зі школи.","explanation":"У відокремлюваному дієслові ge стоїть після префікса: ab + ge + holt.","response":{"mode":"text","scope":"word","accepted":["abgeholt"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-separable-aufraeumen","targetId":"perfekt-participle-aufraeumen","type":"recall","word":"aufgeräumt","translation":"Partizip II від aufräumen · прибирати","category":"PERFEKT · TRENNBAR","promptText":"Утвори Partizip II: aufräumen","example":"Wir haben die Küche aufgeräumt.","exampleTranslation":"Ми прибрали кухню.","explanation":"У відокремлюваному дієслові ge стоїть після префікса: auf + ge + räumt.","response":{"mode":"text","scope":"word","accepted":["aufgeräumt"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-separable-zumachen","targetId":"perfekt-participle-zumachen","type":"recall","word":"zugemacht","translation":"Partizip II від zumachen · зачиняти","category":"PERFEKT · TRENNBAR","promptText":"Утвори Partizip II: zumachen","example":"Sie hat das Fenster zugemacht.","exampleTranslation":"Вона зачинила вікно.","explanation":"У відокремлюваному дієслові ge стоїть після префікса: zu + ge + macht.","response":{"mode":"text","scope":"word","accepted":["zugemacht"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-no-ge-erzaehlen","targetId":"perfekt-participle-erzaehlen","type":"recall","word":"erzählt","translation":"Partizip II від erzählen · розповідати","category":"PERFEKT · OHNE GE-","promptText":"Утвори Partizip II: erzählen","example":"Er hat eine interessante Geschichte erzählt.","exampleTranslation":"Він розповів цікаву історію.","explanation":"Невідокремлюваний префікс er- блокує ge-: erzähl + -t.","response":{"mode":"text","scope":"word","accepted":["erzählt"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-no-ge-beantworten","targetId":"perfekt-participle-beantworten","type":"recall","word":"beantwortet","translation":"Partizip II від beantworten · відповідати","category":"PERFEKT · OHNE GE-","promptText":"Утвори Partizip II: beantworten","example":"Ihr habt alle Fragen beantwortet.","exampleTranslation":"Ви відповіли на всі запитання.","explanation":"Невідокремлюваний префікс be- блокує ge-; основа на -t потребує -et.","response":{"mode":"text","scope":"word","accepted":["beantwortet"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-no-ge-bearbeiten","targetId":"perfekt-participle-bearbeiten","type":"recall","word":"bearbeitet","translation":"Partizip II від bearbeiten · опрацьовувати","category":"PERFEKT · OHNE GE-","promptText":"Утвори Partizip II: bearbeiten","example":"Wir haben die Aufgabe zusammen bearbeitet.","exampleTranslation":"Ми разом опрацювали завдання.","explanation":"Невідокремлюваний префікс be- блокує ge-; основа на -t потребує -et.","response":{"mode":"text","scope":"word","accepted":["bearbeitet"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-no-ge-studieren","targetId":"perfekt-participle-studieren","type":"recall","word":"studiert","translation":"Partizip II від studieren · навчатися","category":"PERFEKT · -IEREN","promptText":"Утвори Partizip II: studieren","example":"Ich habe in Kyjiw studiert.","exampleTranslation":"Я навчався / навчалася в Києві.","explanation":"Дієслова на -ieren не мають ge- й утворюють Partizip II із закінченням -iert.","response":{"mode":"text","scope":"word","accepted":["studiert"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-no-ge-reparieren","targetId":"perfekt-participle-reparieren","type":"recall","word":"repariert","translation":"Partizip II від reparieren · ремонтувати","category":"PERFEKT · -IEREN","promptText":"Утвори Partizip II: reparieren","example":"Der Mechaniker hat das Auto repariert.","exampleTranslation":"Механік відремонтував автомобіль.","explanation":"Дієслова на -ieren не мають ge- й утворюють Partizip II із закінченням -iert.","response":{"mode":"text","scope":"word","accepted":["repariert"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-no-ge-telefonieren","targetId":"perfekt-participle-telefonieren","type":"recall","word":"telefoniert","translation":"Partizip II від telefonieren · телефонувати","category":"PERFEKT · -IEREN","promptText":"Утвори Partizip II: telefonieren","example":"Sie hat lange mit ihrer Mutter telefoniert.","exampleTranslation":"Вона довго розмовляла телефоном зі своєю мамою.","explanation":"Дієслова на -ieren не мають ge- й утворюють Partizip II із закінченням -iert.","response":{"mode":"text","scope":"word","accepted":["telefoniert"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-irregular-schreiben","targetId":"perfekt-participle-schreiben","type":"recall","word":"geschrieben","translation":"Partizip II від schreiben · писати","category":"PERFEKT · UNREGELMÄSSIG","promptText":"Утвори Partizip II: schreiben","example":"Ich habe eine E-Mail geschrieben.","exampleTranslation":"Я написав / написала електронного листа.","explanation":"Сильне дієслово змінює основу й має закінчення -en: geschrieben.","response":{"mode":"text","scope":"word","accepted":["geschrieben"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-irregular-sprechen","targetId":"perfekt-participle-sprechen","type":"recall","word":"gesprochen","translation":"Partizip II від sprechen · говорити","category":"PERFEKT · UNREGELMÄSSIG","promptText":"Утвори Partizip II: sprechen","example":"Wir haben über den Kurs gesprochen.","exampleTranslation":"Ми говорили про курс.","explanation":"Сильне дієслово змінює основу й має закінчення -en: gesprochen.","response":{"mode":"text","scope":"word","accepted":["gesprochen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-irregular-abfahren","targetId":"perfekt-participle-abfahren","type":"recall","word":"abgefahren","translation":"Partizip II від abfahren · від'їжджати","category":"PERFEKT · TRENNBAR + STARK","promptText":"Утвори Partizip II: abfahren","example":"Der Zug ist pünktlich abgefahren.","exampleTranslation":"Потяг відправився вчасно.","explanation":"Відокремлюваний префікс зберігається перед ge: ab + ge + fahren.","response":{"mode":"text","scope":"word","accepted":["abgefahren"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-irregular-ankommen","targetId":"perfekt-participle-ankommen","type":"recall","word":"angekommen","translation":"Partizip II від ankommen · прибувати","category":"PERFEKT · TRENNBAR + STARK","promptText":"Утвори Partizip II: ankommen","example":"Meine Freunde sind gestern angekommen.","exampleTranslation":"Мої друзі прибули вчора.","explanation":"Відокремлюваний префікс зберігається перед ge: an + ge + kommen.","response":{"mode":"text","scope":"word","accepted":["angekommen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-irregular-versprechen","targetId":"perfekt-participle-versprechen","type":"recall","word":"versprochen","translation":"Partizip II від versprechen · обіцяти","category":"PERFEKT · UNTRENNBAR","promptText":"Утвори Partizip II: versprechen","example":"Du hast mir deine Hilfe versprochen.","exampleTranslation":"Ти пообіцяв / пообіцяла мені допомогу.","explanation":"Невідокремлюваний префікс ver- блокує ge-; сильна форма — versprochen.","response":{"mode":"text","scope":"word","accepted":["versprochen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-irregular-verbringen","targetId":"perfekt-participle-verbringen","type":"recall","word":"verbracht","translation":"Partizip II від verbringen · проводити (час)","category":"PERFEKT · UNTRENNBAR","promptText":"Утвори Partizip II: verbringen","example":"Wir haben den Sommer am Meer verbracht.","exampleTranslation":"Ми провели літо біля моря.","explanation":"Невідокремлюваний префікс ver- блокує ge-; неправильна форма — verbracht.","response":{"mode":"text","scope":"word","accepted":["verbracht"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-irregular-gefallen","targetId":"perfekt-participle-gefallen","type":"recall","word":"gefallen","translation":"Partizip II від gefallen · подобатися","category":"PERFEKT · BESONDERE FORM","promptText":"Утвори Partizip II: gefallen","example":"Der Film hat mir gut gefallen.","exampleTranslation":"Мені дуже сподобався фільм.","explanation":"Ge- належить до основи дієслова; Partizip II має форму gefallen.","response":{"mode":"text","scope":"word","accepted":["gefallen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"perfekt-irregular-gehoeren","targetId":"perfekt-participle-gehoeren","type":"recall","word":"gehört","translation":"Partizip II від gehören · належати","category":"PERFEKT · BESONDERE FORM","promptText":"Утвори Partizip II: gehören","example":"Das Buch hat meiner Schwester gehört.","exampleTranslation":"Книжка належала моїй сестрі.","explanation":"Ge- належить до основи дієслова; регулярне закінчення дає форму gehört.","response":{"mode":"text","scope":"word","accepted":["gehört"],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Минулий час Perfekt: haben і sein",
  "label": "Минулий час Perfekt: haben і sein",
  "badge": "P2",
  "tip": "Спочатку визначте: це дія, переміщення чи зміна стану? Потім виберіть haben або sein і поставте Partizip II в кінці.",
  "guide": {
    "title": "Perfekt: коли haben, а коли sein?",
    "intro": "Perfekt утворюється з відмінюваного haben або sein та Partizip II. Починайте з простого алгоритму: haben — для більшості дій; sein — переважно для переміщення і зміни стану.",
    "rules": [
      {
        "title": "1. Побудуйте рамку речення",
        "detail": "Допоміжне дієслово стоїть на другому місці, а Partizip II — у кінці.",
        "formula": "Ich habe die Hausaufgaben gemacht.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Ich"
              },
              {
                "role": "verb",
                "text": "habe"
              },
              {
                "role": "middle",
                "text": "die Hausaufgaben"
              },
              {
                "role": "end",
                "text": "gemacht"
              }
            ]
          ]
        }
      },
      {
        "title": "2. Оберіть haben для більшості дій",
        "detail": "Haben уживається з діяльністю, станами, зворотними та більшістю перехідних дієслів.",
        "formula": "Ich habe gearbeitet. · Wir haben uns getroffen.",
        "visual": {
          "auxiliary": {
            "verb": "haben"
          }
        }
      },
      {
        "title": "3. Оберіть sein для переміщення",
        "detail": "Sein уживається, коли підмет сам переміщується або прибуває в інше місце.",
        "formula": "Ich bin nach Hause gegangen. · Der Zug ist angekommen.",
        "visual": {
          "auxiliary": {
            "verb": "sein"
          }
        }
      },
      {
        "title": "4. Оберіть sein для зміни стану",
        "detail": "Sein уживається, коли хтось або щось переходить у новий стан.",
        "formula": "Das Kind ist eingeschlafen. · Er ist krank geworden."
      },
      {
        "title": "5. Запам’ятайте особливі дієслова",
        "detail": "Sein також уживається з sein, werden, bleiben, passieren, geschehen, begegnen та gelingen.",
        "formula": "Sie ist zu Hause geblieben. · Was ist passiert?"
      },
      {
        "title": "6. Перевірте прямий додаток",
        "detail": "Якщо дієслово має прямий додаток в Akkusativ, зазвичай потрібне haben.",
        "formula": "Ich habe ein Buch gelesen. · Sie hat die Tür geöffnet."
      },
      {
        "title": "7. Утворіть Partizip II",
        "detail": "Для правильних дієслів зазвичай додаємо ge-…-t; дієслова на -ieren та з невідокремлюваним префіксом не отримують ge-.",
        "formula": "machen → gemacht · studieren → studiert · erzählen → erzählt"
      },
      {
        "title": "8. Не плутайте стан і зміну стану",
        "detail": "Звичайний стан часто вживається з haben, а початок нового стану — із sein.",
        "formula": "Ich habe geschlafen. · Ich bin eingeschlafen."
      }
    ]
  },
  "id": "perfekt",
  "catalog": {"title":"Минулий час Perfekt: haben і sein","germanTitle":"Das Perfekt: haben und sein","outcome":"Утворювати Perfekt із правильним haben або sein та Partizip II.","className":"Морфологія"},
  cards,
  stages: [
    {
      "id": "perfekt-frame-learn",
      "title": "Вивчіть рамку Perfekt",
      "objective": "Відмінюване haben або sein стоїть на другому місці, а Partizip II — у кінці речення.",
      "mode": "learn",
      "chapter": "Рамка речення",
      "phase": "Вивчення",
      "progressId": "perfekt-frame-learn",
      cards: selectCards(cardsByKey, [
        "perfekt-frame-hausaufgaben",
        "perfekt-frame-abholen",
        "perfekt-frame-schreiben",
        "perfekt-frame-fahren",
        "perfekt-frame-ankommen",
        "perfekt-frame-bleiben"
      ]),
    },
    {
      "id": "perfekt-frame-practice",
      "title": "Побудуйте речення в Perfekt",
      "objective": "Перекладіть українську підказку повним німецьким реченням із правильним допоміжним дієсловом.",
      "mode": "input",
      "chapter": "Рамка речення",
      "phase": "Практика",
      "progressId": "perfekt-frame-practice",
      cards: selectCards(cardsByKey, [
        "perfekt-frame-hausaufgaben",
        "perfekt-frame-abholen",
        "perfekt-frame-schreiben",
        "perfekt-frame-fahren",
        "perfekt-frame-ankommen",
        "perfekt-frame-bleiben"
      ]),
    },
    {
      "id": "perfekt-auxiliary-learn",
      "title": "Вивчіть: haben чи sein",
      "objective": "Порівняйте чотири прості випадки: прямий додаток, звичайна дія, переміщення та зміна стану.",
      "mode": "learn",
      "chapter": "Haben чи sein",
      "phase": "Вивчення",
      "progressId": "perfekt-auxiliary-learn",
      cards: selectCards(cardsByKey, [
        "perfekt-auxiliary-object-brief",
        "perfekt-auxiliary-object-door",
        "perfekt-auxiliary-object-film",
        "perfekt-auxiliary-activity-work",
        "perfekt-auxiliary-activity-speak",
        "perfekt-auxiliary-activity-sleep",
        "perfekt-auxiliary-movement-berlin",
        "perfekt-auxiliary-movement-arrive",
        "perfekt-auxiliary-movement-home",
        "perfekt-auxiliary-state-asleep",
        "perfekt-auxiliary-state-awake",
        "perfekt-auxiliary-state-become"
      ]),
    },
    {
      "id": "perfekt-auxiliary-practice",
      "title": "Оберіть haben або sein",
      "objective": "Вставте правильну форму haben або sein. Коротка підказка допоможе визначити правило.",
      "mode": "input",
      "chapter": "Haben чи sein",
      "phase": "Практика",
      "progressId": "perfekt-auxiliary-practice",
      cards: selectCards(cardsByKey, [
        "perfekt-auxiliary-object-brief",
        "perfekt-auxiliary-object-door",
        "perfekt-auxiliary-object-film",
        "perfekt-auxiliary-activity-work",
        "perfekt-auxiliary-activity-speak",
        "perfekt-auxiliary-activity-sleep",
        "perfekt-auxiliary-movement-berlin",
        "perfekt-auxiliary-movement-arrive",
        "perfekt-auxiliary-movement-home",
        "perfekt-auxiliary-state-asleep",
        "perfekt-auxiliary-state-awake",
        "perfekt-auxiliary-state-become"
      ]),
    },
    {
      "id": "perfekt-regular-learn",
      "title": "Вивчіть правильні Partizip II",
      "objective": "Утворюйте правильні форми за схемою ge-…-t і ставте ge між відокремлюваним префіксом та основою.",
      "mode": "learn",
      "chapter": "Правильні та відокремлювані",
      "phase": "Вивчення",
      "progressId": "perfekt-regular-learn",
      cards: selectCards(cardsByKey, [
        "perfekt-regular-machen",
        "perfekt-regular-spielen",
        "perfekt-regular-malen",
        "perfekt-separable-abholen",
        "perfekt-separable-aufraeumen",
        "perfekt-separable-zumachen"
      ]),
    },
    {
      "id": "perfekt-regular-practice",
      "title": "Потренуйте правильні форми",
      "objective": "Напишіть Partizip II правильних дієслів і дієслів із відокремлюваними префіксами.",
      "mode": "input",
      "chapter": "Правильні та відокремлювані",
      "phase": "Практика",
      "progressId": "perfekt-regular-practice",
      cards: selectCards(cardsByKey, [
        "perfekt-regular-machen",
        "perfekt-regular-spielen",
        "perfekt-regular-malen",
        "perfekt-separable-abholen",
        "perfekt-separable-aufraeumen",
        "perfekt-separable-zumachen"
      ]),
    },
    {
      "id": "perfekt-no-ge-learn",
      "title": "Дізнайтеся, коли зникає ge-",
      "objective": "Дієслова з невідокремлюваними префіксами та дієслова на -ieren утворюють Partizip II без додаткового ge-.",
      "mode": "learn",
      "chapter": "Без ge-",
      "phase": "Вивчення",
      "progressId": "perfekt-no-ge-learn",
      cards: selectCards(cardsByKey, [
        "perfekt-no-ge-erzaehlen",
        "perfekt-no-ge-beantworten",
        "perfekt-no-ge-bearbeiten",
        "perfekt-no-ge-studieren",
        "perfekt-no-ge-reparieren",
        "perfekt-no-ge-telefonieren"
      ]),
    },
    {
      "id": "perfekt-no-ge-practice",
      "title": "Потренуйте форми без ge-",
      "objective": "Напишіть Partizip II дієслів із невідокремлюваними префіксами та дієслів на -ieren.",
      "mode": "input",
      "chapter": "Без ge-",
      "phase": "Практика",
      "progressId": "perfekt-no-ge-practice",
      cards: selectCards(cardsByKey, [
        "perfekt-no-ge-erzaehlen",
        "perfekt-no-ge-beantworten",
        "perfekt-no-ge-bearbeiten",
        "perfekt-no-ge-studieren",
        "perfekt-no-ge-reparieren",
        "perfekt-no-ge-telefonieren"
      ]),
    },
    {
      "id": "perfekt-irregular-learn",
      "title": "Вивчіть неправильні форми",
      "objective": "Запам’ятайте сильні та змішані дієприкметники, зокрема відокремлювані й невідокремлювані форми.",
      "mode": "learn",
      "chapter": "Неправильні форми",
      "phase": "Вивчення",
      "progressId": "perfekt-irregular-learn",
      cards: selectCards(cardsByKey, [
        "perfekt-irregular-schreiben",
        "perfekt-irregular-sprechen",
        "perfekt-irregular-abfahren",
        "perfekt-irregular-ankommen",
        "perfekt-irregular-versprechen",
        "perfekt-irregular-verbringen",
        "perfekt-irregular-gefallen",
        "perfekt-irregular-gehoeren"
      ]),
    },
    {
      "id": "perfekt-irregular-practice",
      "title": "Потренуйте неправильні Partizip II",
      "objective": "Відновіть кожну неправильну форму Partizip II за інфінітивом і контекстом.",
      "mode": "input",
      "chapter": "Неправильні форми",
      "phase": "Практика",
      "progressId": "perfekt-irregular-practice",
      cards: selectCards(cardsByKey, [
        "perfekt-irregular-schreiben",
        "perfekt-irregular-sprechen",
        "perfekt-irregular-abfahren",
        "perfekt-irregular-ankommen",
        "perfekt-irregular-versprechen",
        "perfekt-irregular-verbringen",
        "perfekt-irregular-gefallen",
        "perfekt-irregular-gehoeren"
      ]),
    },
  ],
};
