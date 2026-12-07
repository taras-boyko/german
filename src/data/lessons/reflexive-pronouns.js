import { selectCards } from "../shared.js";

const shared_0 = [{"label":"Nom.","title":"Nominativ"},{"label":"Akk.","title":"Akkusativ"},{"label":"Dat.","title":"Dativ"}];
const shared_1 = {"label":"ich","title":"ich (я)","cells":[{"stem":"ich","ending":""},{"stem":"mich","ending":""},{"stem":"mir","ending":""}]};
const shared_2 = {"label":"du","title":"du (ти)","cells":[{"stem":"du","ending":""},{"stem":"dich","ending":""},{"stem":"dir","ending":""}]};
const shared_3 = {"label":"er","title":"er (він)","cells":[{"stem":"er","ending":""},{"stem":"sich","ending":""},{"stem":"sich","ending":""}]};
const shared_4 = {"label":"sie","title":"sie (вона)","cells":[{"stem":"sie","ending":""},{"stem":"sich","ending":""},{"stem":"sich","ending":""}]};
const shared_5 = {"label":"es","title":"es (воно)","cells":[{"stem":"es","ending":""},{"stem":"sich","ending":""},{"stem":"sich","ending":""}]};
const shared_6 = {"label":"wir","title":"wir (ми)","cells":[{"stem":"wir","ending":""},{"stem":"uns","ending":""},{"stem":"uns","ending":""}]};
const shared_7 = {"label":"ihr","title":"ihr (ви)","cells":[{"stem":"ihr","ending":""},{"stem":"euch","ending":""},{"stem":"euch","ending":""}]};
const shared_8 = {"label":"sie","title":"sie (вони)","cells":[{"stem":"sie","ending":""},{"stem":"sich","ending":""},{"stem":"sich","ending":""}]};
const shared_9 = {"label":"Sie","title":"Sie (Ви)","cells":[{"stem":"Sie","ending":""},{"stem":"sich","ending":""},{"stem":"sich","ending":""}]};
const shared_10 = [shared_1,shared_2,shared_3,shared_4,shared_5,shared_6,shared_7,shared_8,shared_9];
const shared_11 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":0,"column":1}};
const shared_12 = {"mode":"text","scope":"word","accepted":["mich"],"caseSensitive":false,"punctuationSensitive":false};
const shared_13 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":1,"column":1}};
const shared_14 = {"mode":"text","scope":"word","accepted":["dich"],"caseSensitive":false,"punctuationSensitive":false};
const shared_15 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":2,"column":1}};
const shared_16 = {"mode":"text","scope":"word","accepted":["sich"],"caseSensitive":false,"punctuationSensitive":false};
const shared_17 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":3,"column":1}};
const shared_18 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":4,"column":1}};
const shared_19 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":5,"column":1}};
const shared_20 = {"mode":"text","scope":"word","accepted":["uns"],"caseSensitive":false,"punctuationSensitive":false};
const shared_21 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":6,"column":1}};
const shared_22 = {"mode":"text","scope":"word","accepted":["euch"],"caseSensitive":false,"punctuationSensitive":false};
const shared_23 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":8,"column":1}};
const shared_24 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":7,"column":1}};
const shared_25 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":0,"column":2}};
const shared_26 = {"mode":"text","scope":"word","accepted":["mir"],"caseSensitive":false,"punctuationSensitive":false};
const shared_27 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":1,"column":2}};
const shared_28 = {"mode":"text","scope":"word","accepted":["dir"],"caseSensitive":false,"punctuationSensitive":false};
const shared_29 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":2,"column":2}};
const shared_30 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":3,"column":2}};
const shared_31 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":4,"column":2}};
const shared_32 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":5,"column":2}};
const shared_33 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":6,"column":2}};
const shared_34 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":8,"column":2}};
const shared_35 = {"title":"Reflexivpronomen","forms":true,"columns":shared_0,"rows":shared_10,"active":{"row":7,"column":2}};
const shared_36 = ["reflexive-accusative-ich-freuen","reflexive-accusative-ich-interessieren","reflexive-accusative-ich-anmelden","reflexive-accusative-du-freuen","reflexive-accusative-du-interessieren","reflexive-accusative-du-kummern","reflexive-accusative-er-argern","reflexive-accusative-er-erinnern","reflexive-accusative-er-fuhlen","reflexive-accusative-she-interessieren","reflexive-accusative-she-verabschieden","reflexive-accusative-she-waschen","reflexive-accusative-es-setzen","reflexive-accusative-es-freuen","reflexive-accusative-es-erholen","reflexive-accusative-wir-treffen","reflexive-accusative-wir-beeilen","reflexive-accusative-wir-interessieren","reflexive-accusative-ihr-interessieren","reflexive-accusative-ihr-freuen","reflexive-accusative-ihr-setzen","reflexive-accusative-formal-interessieren","reflexive-accusative-formal-setzen","reflexive-accusative-formal-entschuldigen","reflexive-accusative-they-freuen","reflexive-accusative-they-interessieren","reflexive-accusative-they-verabschieden"];
const shared_37 = ["reflexive-dative-ich-waschen","reflexive-dative-ich-putzen","reflexive-dative-ich-kaufen","reflexive-dative-du-waschen","reflexive-dative-du-putzen","reflexive-dative-du-kaufen","reflexive-dative-er-waschen","reflexive-dative-er-putzen","reflexive-dative-er-kaufen","reflexive-dative-she-waschen","reflexive-dative-she-putzen","reflexive-dative-she-kaufen","reflexive-dative-es-waschen","reflexive-dative-es-putzen","reflexive-dative-es-kaufen","reflexive-dative-wir-waschen","reflexive-dative-wir-putzen","reflexive-dative-wir-kaufen","reflexive-dative-ihr-waschen","reflexive-dative-ihr-putzen","reflexive-dative-ihr-kaufen","reflexive-dative-formal-waschen","reflexive-dative-formal-putzen","reflexive-dative-formal-kaufen","reflexive-dative-they-waschen","reflexive-dative-they-putzen","reflexive-dative-they-kaufen"];
const shared_38 = ["reflexive-accusative-ich-freuen","reflexive-accusative-ich-interessieren","reflexive-accusative-ich-anmelden","reflexive-accusative-du-freuen","reflexive-accusative-du-interessieren","reflexive-accusative-du-kummern","reflexive-accusative-er-argern","reflexive-accusative-er-erinnern","reflexive-accusative-er-fuhlen","reflexive-accusative-she-interessieren","reflexive-accusative-she-verabschieden","reflexive-accusative-she-waschen","reflexive-accusative-es-setzen","reflexive-accusative-es-freuen","reflexive-accusative-es-erholen","reflexive-accusative-wir-treffen","reflexive-accusative-wir-beeilen","reflexive-accusative-wir-interessieren","reflexive-accusative-ihr-interessieren","reflexive-accusative-ihr-freuen","reflexive-accusative-ihr-setzen","reflexive-accusative-formal-interessieren","reflexive-accusative-formal-setzen","reflexive-accusative-formal-entschuldigen","reflexive-accusative-they-freuen","reflexive-accusative-they-interessieren","reflexive-accusative-they-verabschieden","reflexive-dative-ich-waschen","reflexive-dative-ich-putzen","reflexive-dative-ich-kaufen","reflexive-dative-du-waschen","reflexive-dative-du-putzen","reflexive-dative-du-kaufen","reflexive-dative-er-waschen","reflexive-dative-er-putzen","reflexive-dative-er-kaufen","reflexive-dative-she-waschen","reflexive-dative-she-putzen","reflexive-dative-she-kaufen","reflexive-dative-es-waschen","reflexive-dative-es-putzen","reflexive-dative-es-kaufen","reflexive-dative-wir-waschen","reflexive-dative-wir-putzen","reflexive-dative-wir-kaufen","reflexive-dative-ihr-waschen","reflexive-dative-ihr-putzen","reflexive-dative-ihr-kaufen","reflexive-dative-formal-waschen","reflexive-dative-formal-putzen","reflexive-dative-formal-kaufen","reflexive-dative-they-waschen","reflexive-dative-they-putzen","reflexive-dative-they-kaufen"];

const cards = [
  {"id":"reflexive-accusative-ich-freuen","targetId":"reflexive-accusative-ich","person":"ich","type":"cloze","word":"mich","example":"Ich freue mich auf den Urlaub.","translation":"Я з нетерпінням чекаю на відпустку.","studyTranslation":"ich → mich · мене","promptText":"Ich freue ___ auf den Urlaub.","support":"Підмет: ich (я).","explanation":"sich freuen auf вимагає Akkusativ: ich → mich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"mich","ending":""},"paradigm":shared_11,"response":shared_12},
  {"id":"reflexive-accusative-ich-interessieren","targetId":"reflexive-accusative-ich","person":"ich","type":"cloze","word":"mich","example":"Ich interessiere mich für Musik.","translation":"Я цікавлюся музикою.","studyTranslation":"ich → mich · мене","promptText":"Ich interessiere ___ für Musik.","support":"Підмет: ich (я).","explanation":"sich interessieren für вимагає Akkusativ: ich → mich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"mich","ending":""},"paradigm":shared_11,"response":shared_12},
  {"id":"reflexive-accusative-ich-anmelden","targetId":"reflexive-accusative-ich","person":"ich","type":"cloze","word":"mich","example":"Ich melde mich für den Kurs an.","translation":"Я записуюся на курс.","studyTranslation":"ich → mich · мене","promptText":"Ich melde ___ für den Kurs an.","support":"Підмет: ich (я).","explanation":"sich anmelden für вимагає Akkusativ: ich → mich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"mich","ending":""},"paradigm":shared_11,"response":shared_12},
  {"id":"reflexive-accusative-du-freuen","targetId":"reflexive-accusative-du","person":"du","type":"cloze","word":"dich","example":"Du freust dich auf die Ferien.","translation":"Ти радієш канікулам.","studyTranslation":"du → dich · тебе","promptText":"Du freust ___ auf die Ferien.","support":"Підмет: du (ти).","explanation":"sich freuen auf вимагає Akkusativ: du → dich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"dich","ending":""},"paradigm":shared_13,"response":shared_14},
  {"id":"reflexive-accusative-du-interessieren","targetId":"reflexive-accusative-du","person":"du","type":"cloze","word":"dich","example":"Interessierst du dich für Sport?","translation":"Тебе цікавить спорт?","studyTranslation":"du → dich · тебе","promptText":"Interessierst du ___ für Sport?","support":"Підмет: du (ти).","explanation":"sich interessieren für вимагає Akkusativ: du → dich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"dich","ending":""},"paradigm":shared_13,"response":shared_14},
  {"id":"reflexive-accusative-du-kummern","targetId":"reflexive-accusative-du","person":"du","type":"cloze","word":"dich","example":"Kümmerst du dich um die Kinder?","translation":"Ти піклуєшся про дітей?","studyTranslation":"du → dich · тебе","promptText":"Kümmerst du ___ um die Kinder?","support":"Підмет: du (ти).","explanation":"sich kümmern um вимагає Akkusativ: du → dich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"dich","ending":""},"paradigm":shared_13,"response":shared_14},
  {"id":"reflexive-accusative-er-argern","targetId":"reflexive-accusative-er","person":"er","type":"cloze","word":"sich","example":"Der Vater ärgert sich über den Lärm.","translation":"Батько сердиться через шум.","studyTranslation":"er → sich · себе","promptText":"Der Vater ärgert ___ über den Lärm.","support":"Підмет: er (він).","explanation":"sich ärgern über вимагає Akkusativ: er → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_15,"response":shared_16},
  {"id":"reflexive-accusative-er-erinnern","targetId":"reflexive-accusative-er","person":"er","type":"cloze","word":"sich","example":"Er erinnert sich an den Termin.","translation":"Він згадує про зустріч.","studyTranslation":"er → sich · себе","promptText":"Er erinnert ___ an den Termin.","support":"Підмет: er (він).","explanation":"sich erinnern an вимагає Akkusativ: er → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_15,"response":shared_16},
  {"id":"reflexive-accusative-er-fuhlen","targetId":"reflexive-accusative-er","person":"er","type":"cloze","word":"sich","example":"Er fühlt sich heute gut.","translation":"Сьогодні він почувається добре.","studyTranslation":"er → sich · себе","promptText":"Er fühlt ___ heute gut.","support":"Підмет: er (він).","explanation":"sich fühlen вимагає Akkusativ: er → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_15,"response":shared_16},
  {"id":"reflexive-accusative-she-interessieren","targetId":"reflexive-accusative-she","person":"she","type":"cloze","word":"sich","example":"Anna interessiert sich für Kunst.","translation":"Анну цікавить мистецтво.","studyTranslation":"sie → sich · себе","promptText":"Anna interessiert ___ für Kunst.","support":"Підмет: sie (вона).","explanation":"sich interessieren für вимагає Akkusativ: sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_17,"response":shared_16},
  {"id":"reflexive-accusative-she-verabschieden","targetId":"reflexive-accusative-she","person":"she","type":"cloze","word":"sich","example":"Anna verabschiedet sich von ihrer Freundin.","translation":"Анна прощається з подругою.","studyTranslation":"sie → sich · себе","promptText":"Anna verabschiedet ___ von ihrer Freundin.","support":"Підмет: sie (вона).","explanation":"sich verabschieden von вимагає Akkusativ: sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_17,"response":shared_16},
  {"id":"reflexive-accusative-she-waschen","targetId":"reflexive-accusative-she","person":"she","type":"cloze","word":"sich","example":"Anna wäscht sich nach dem Sport.","translation":"Анна миється після спорту.","studyTranslation":"sie → sich · себе","promptText":"Anna wäscht ___ nach dem Sport.","support":"Підмет: sie (вона).","explanation":"sich waschen вимагає Akkusativ: sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_17,"response":shared_16},
  {"id":"reflexive-accusative-es-setzen","targetId":"reflexive-accusative-es","person":"es","type":"cloze","word":"sich","example":"Das Kind setzt sich auf den Stuhl.","translation":"Дитина сідає на стілець.","studyTranslation":"es → sich · себе","promptText":"Das Kind setzt ___ auf den Stuhl.","support":"Підмет: es (воно).","explanation":"sich setzen auf вимагає Akkusativ: es → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_18,"response":shared_16},
  {"id":"reflexive-accusative-es-freuen","targetId":"reflexive-accusative-es","person":"es","type":"cloze","word":"sich","example":"Das Kind freut sich über das Geschenk.","translation":"Дитина радіє подарунку.","studyTranslation":"es → sich · себе","promptText":"Das Kind freut ___ über das Geschenk.","support":"Підмет: es (воно).","explanation":"sich freuen über вимагає Akkusativ: es → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_18,"response":shared_16},
  {"id":"reflexive-accusative-es-erholen","targetId":"reflexive-accusative-es","person":"es","type":"cloze","word":"sich","example":"Das Baby erholt sich im Bett.","translation":"Немовля відпочиває в ліжку.","studyTranslation":"es → sich · себе","promptText":"Das Baby erholt ___ im Bett.","support":"Підмет: es (воно).","explanation":"sich erholen вимагає Akkusativ: es → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_18,"response":shared_16},
  {"id":"reflexive-accusative-wir-treffen","targetId":"reflexive-accusative-wir","person":"wir","type":"cloze","word":"uns","example":"Wir treffen uns um acht.","translation":"Ми зустрічаємося о восьмій.","studyTranslation":"wir → uns · нас","promptText":"Wir treffen ___ um acht.","support":"Підмет: wir (ми).","explanation":"sich treffen вимагає Akkusativ: wir → uns.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"uns","ending":""},"paradigm":shared_19,"response":shared_20},
  {"id":"reflexive-accusative-wir-beeilen","targetId":"reflexive-accusative-wir","person":"wir","type":"cloze","word":"uns","example":"Wir beeilen uns sehr.","translation":"Ми дуже поспішаємо.","studyTranslation":"wir → uns · нас","promptText":"Wir beeilen ___ sehr.","support":"Підмет: wir (ми).","explanation":"sich beeilen вимагає Akkusativ: wir → uns.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"uns","ending":""},"paradigm":shared_19,"response":shared_20},
  {"id":"reflexive-accusative-wir-interessieren","targetId":"reflexive-accusative-wir","person":"wir","type":"cloze","word":"uns","example":"Wir interessieren uns für Musik.","translation":"Нас цікавить музика.","studyTranslation":"wir → uns · нас","promptText":"Wir interessieren ___ für Musik.","support":"Підмет: wir (ми).","explanation":"sich interessieren für вимагає Akkusativ: wir → uns.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"uns","ending":""},"paradigm":shared_19,"response":shared_20},
  {"id":"reflexive-accusative-ihr-interessieren","targetId":"reflexive-accusative-ihr","person":"ihr","type":"cloze","word":"euch","example":"Ihr interessiert euch für Filme.","translation":"Вас цікавлять фільми.","studyTranslation":"ihr → euch · вас","promptText":"Ihr interessiert ___ für Filme.","support":"Підмет: ihr (ви).","explanation":"sich interessieren für вимагає Akkusativ: ihr → euch.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"euch","ending":""},"paradigm":shared_21,"response":shared_22},
  {"id":"reflexive-accusative-ihr-freuen","targetId":"reflexive-accusative-ihr","person":"ihr","type":"cloze","word":"euch","example":"Ihr freut euch auf das Wochenende.","translation":"Ви радієте вихідним.","studyTranslation":"ihr → euch · вас","promptText":"Ihr freut ___ auf das Wochenende.","support":"Підмет: ihr (ви).","explanation":"sich freuen auf вимагає Akkusativ: ihr → euch.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"euch","ending":""},"paradigm":shared_21,"response":shared_22},
  {"id":"reflexive-accusative-ihr-setzen","targetId":"reflexive-accusative-ihr","person":"ihr","type":"cloze","word":"euch","example":"Setzt euch bitte!","translation":"Сідайте, будь ласка!","studyTranslation":"ihr → euch · вас","promptText":"Setzt ___ bitte!","support":"Підмет: ihr (ви).","explanation":"sich setzen вимагає Akkusativ: ihr → euch.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"euch","ending":""},"paradigm":shared_21,"response":shared_22},
  {"id":"reflexive-accusative-formal-interessieren","targetId":"reflexive-accusative-formal","person":"formal","type":"cloze","word":"sich","example":"Interessieren Sie sich für Musik?","translation":"Вас цікавить музика?","studyTranslation":"Sie → sich · себе","promptText":"Interessieren Sie ___ für Musik?","support":"Підмет: Sie (Ви).","explanation":"sich interessieren für вимагає Akkusativ: Sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_23,"response":shared_16},
  {"id":"reflexive-accusative-formal-setzen","targetId":"reflexive-accusative-formal","person":"formal","type":"cloze","word":"sich","example":"Setzen Sie sich bitte hier hin.","translation":"Сідайте сюди, будь ласка.","studyTranslation":"Sie → sich · себе","promptText":"Setzen Sie ___ bitte hier hin.","support":"Підмет: Sie (Ви).","explanation":"sich setzen вимагає Akkusativ: Sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_23,"response":shared_16},
  {"id":"reflexive-accusative-formal-entschuldigen","targetId":"reflexive-accusative-formal","person":"formal","type":"cloze","word":"sich","example":"Entschuldigen Sie sich bitte.","translation":"Вибачте, будь ласка.","studyTranslation":"Sie → sich · себе","promptText":"Entschuldigen Sie ___ bitte.","support":"Підмет: Sie (Ви).","explanation":"sich entschuldigen вимагає Akkusativ: Sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_23,"response":shared_16},
  {"id":"reflexive-accusative-they-freuen","targetId":"reflexive-accusative-they","person":"they","type":"cloze","word":"sich","example":"Die Gäste freuen sich auf den Abend.","translation":"Гості з нетерпінням чекають на вечір.","studyTranslation":"sie → sich · себе","promptText":"Die Gäste freuen ___ auf den Abend.","support":"Підмет: sie (вони).","explanation":"sich freuen auf вимагає Akkusativ: sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_24,"response":shared_16},
  {"id":"reflexive-accusative-they-interessieren","targetId":"reflexive-accusative-they","person":"they","type":"cloze","word":"sich","example":"Die Kinder interessieren sich für Tiere.","translation":"Дітей цікавлять тварини.","studyTranslation":"sie → sich · себе","promptText":"Die Kinder interessieren ___ für Tiere.","support":"Підмет: sie (вони).","explanation":"sich interessieren für вимагає Akkusativ: sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_24,"response":shared_16},
  {"id":"reflexive-accusative-they-verabschieden","targetId":"reflexive-accusative-they","person":"they","type":"cloze","word":"sich","example":"Die Freunde verabschieden sich am Bahnhof.","translation":"Друзі прощаються на вокзалі.","studyTranslation":"sie → sich · себе","promptText":"Die Freunde verabschieden ___ am Bahnhof.","support":"Підмет: sie (вони).","explanation":"sich verabschieden вимагає Akkusativ: sie → sich.","category":"REFLEXIVPRONOMEN · AKKUSATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_24,"response":shared_16},
  {"id":"reflexive-dative-ich-waschen","targetId":"reflexive-dative-ich","person":"ich","type":"cloze","word":"mir","example":"Ich wasche mir die Hände.","translation":"Я мию руки.","studyTranslation":"ich → mir · мені","promptText":"Ich wasche ___ die Hände.","support":"Підмет: ich (я).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: ich → mir.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"mir","ending":""},"paradigm":shared_25,"response":shared_26},
  {"id":"reflexive-dative-ich-putzen","targetId":"reflexive-dative-ich","person":"ich","type":"cloze","word":"mir","example":"Ich putze mir die Zähne.","translation":"Я чищу зуби.","studyTranslation":"ich → mir · мені","promptText":"Ich putze ___ die Zähne.","support":"Підмет: ich (я).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: ich → mir.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"mir","ending":""},"paradigm":shared_25,"response":shared_26},
  {"id":"reflexive-dative-ich-kaufen","targetId":"reflexive-dative-ich","person":"ich","type":"cloze","word":"mir","example":"Ich kaufe mir ein neues Buch.","translation":"Я купую собі нову книжку.","studyTranslation":"ich → mir · мені","promptText":"Ich kaufe ___ ein neues Buch.","support":"Підмет: ich (я).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: ich → mir.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"mir","ending":""},"paradigm":shared_25,"response":shared_26},
  {"id":"reflexive-dative-du-waschen","targetId":"reflexive-dative-du","person":"du","type":"cloze","word":"dir","example":"Wäschst du dir die Hände vor dem Essen?","translation":"Ти миєш руки перед їжею?","studyTranslation":"du → dir · тобі","promptText":"Wäschst du ___ die Hände vor dem Essen?","support":"Підмет: du (ти).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: du → dir.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"dir","ending":""},"paradigm":shared_27,"response":shared_28},
  {"id":"reflexive-dative-du-putzen","targetId":"reflexive-dative-du","person":"du","type":"cloze","word":"dir","example":"Du putzt dir die Zähne.","translation":"Ти чистиш зуби.","studyTranslation":"du → dir · тобі","promptText":"Du putzt ___ die Zähne.","support":"Підмет: du (ти).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: du → dir.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"dir","ending":""},"paradigm":shared_27,"response":shared_28},
  {"id":"reflexive-dative-du-kaufen","targetId":"reflexive-dative-du","person":"du","type":"cloze","word":"dir","example":"Du kaufst dir ein neues Handy.","translation":"Ти купуєш собі новий телефон.","studyTranslation":"du → dir · тобі","promptText":"Du kaufst ___ ein neues Handy.","support":"Підмет: du (ти).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: du → dir.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"dir","ending":""},"paradigm":shared_27,"response":shared_28},
  {"id":"reflexive-dative-er-waschen","targetId":"reflexive-dative-er","person":"er","type":"cloze","word":"sich","example":"Er wäscht sich die Hände.","translation":"Він миє руки.","studyTranslation":"er → sich · собі","promptText":"Er wäscht ___ die Hände.","support":"Підмет: er (він).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: er → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_29,"response":shared_16},
  {"id":"reflexive-dative-er-putzen","targetId":"reflexive-dative-er","person":"er","type":"cloze","word":"sich","example":"Er putzt sich die Zähne.","translation":"Він чистить зуби.","studyTranslation":"er → sich · собі","promptText":"Er putzt ___ die Zähne.","support":"Підмет: er (він).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: er → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_29,"response":shared_16},
  {"id":"reflexive-dative-er-kaufen","targetId":"reflexive-dative-er","person":"er","type":"cloze","word":"sich","example":"Er kauft sich ein neues Auto.","translation":"Він купує собі нове авто.","studyTranslation":"er → sich · собі","promptText":"Er kauft ___ ein neues Auto.","support":"Підмет: er (він).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: er → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_29,"response":shared_16},
  {"id":"reflexive-dative-she-waschen","targetId":"reflexive-dative-she","person":"she","type":"cloze","word":"sich","example":"Anna wäscht sich die Hände.","translation":"Анна миє руки.","studyTranslation":"sie → sich · собі","promptText":"Anna wäscht ___ die Hände.","support":"Підмет: sie (вона).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_30,"response":shared_16},
  {"id":"reflexive-dative-she-putzen","targetId":"reflexive-dative-she","person":"she","type":"cloze","word":"sich","example":"Anna putzt sich die Zähne.","translation":"Анна чистить зуби.","studyTranslation":"sie → sich · собі","promptText":"Anna putzt ___ die Zähne.","support":"Підмет: sie (вона).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_30,"response":shared_16},
  {"id":"reflexive-dative-she-kaufen","targetId":"reflexive-dative-she","person":"she","type":"cloze","word":"sich","example":"Anna kauft sich ein neues Kleid.","translation":"Анна купує собі нову сукню.","studyTranslation":"sie → sich · собі","promptText":"Anna kauft ___ ein neues Kleid.","support":"Підмет: sie (вона).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_30,"response":shared_16},
  {"id":"reflexive-dative-es-waschen","targetId":"reflexive-dative-es","person":"es","type":"cloze","word":"sich","example":"Das Kind wäscht sich die Hände.","translation":"Дитина миє руки.","studyTranslation":"es → sich · собі","promptText":"Das Kind wäscht ___ die Hände.","support":"Підмет: es (воно).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: es → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_31,"response":shared_16},
  {"id":"reflexive-dative-es-putzen","targetId":"reflexive-dative-es","person":"es","type":"cloze","word":"sich","example":"Das Kind putzt sich die Zähne.","translation":"Дитина чистить зуби.","studyTranslation":"es → sich · собі","promptText":"Das Kind putzt ___ die Zähne.","support":"Підмет: es (воно).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: es → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_31,"response":shared_16},
  {"id":"reflexive-dative-es-kaufen","targetId":"reflexive-dative-es","person":"es","type":"cloze","word":"sich","example":"Das Kind kauft sich ein Eis.","translation":"Дитина купує собі морозиво.","studyTranslation":"es → sich · собі","promptText":"Das Kind kauft ___ ein Eis.","support":"Підмет: es (воно).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: es → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_31,"response":shared_16},
  {"id":"reflexive-dative-wir-waschen","targetId":"reflexive-dative-wir","person":"wir","type":"cloze","word":"uns","example":"Wir waschen uns vor dem Essen die Hände.","translation":"Ми миємо руки перед їжею.","studyTranslation":"wir → uns · нам","promptText":"Wir waschen ___ vor dem Essen die Hände.","support":"Підмет: wir (ми).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: wir → uns.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"uns","ending":""},"paradigm":shared_32,"response":shared_20},
  {"id":"reflexive-dative-wir-putzen","targetId":"reflexive-dative-wir","person":"wir","type":"cloze","word":"uns","example":"Wir putzen uns die Zähne.","translation":"Ми чистимо зуби.","studyTranslation":"wir → uns · нам","promptText":"Wir putzen ___ die Zähne.","support":"Підмет: wir (ми).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: wir → uns.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"uns","ending":""},"paradigm":shared_32,"response":shared_20},
  {"id":"reflexive-dative-wir-kaufen","targetId":"reflexive-dative-wir","person":"wir","type":"cloze","word":"uns","example":"Wir kaufen uns ein Haus.","translation":"Ми купуємо собі будинок.","studyTranslation":"wir → uns · нам","promptText":"Wir kaufen ___ ein Haus.","support":"Підмет: wir (ми).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: wir → uns.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"uns","ending":""},"paradigm":shared_32,"response":shared_20},
  {"id":"reflexive-dative-ihr-waschen","targetId":"reflexive-dative-ihr","person":"ihr","type":"cloze","word":"euch","example":"Ihr wascht euch die Hände.","translation":"Ви миєте руки.","studyTranslation":"ihr → euch · вам","promptText":"Ihr wascht ___ die Hände.","support":"Підмет: ihr (ви).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: ihr → euch.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"euch","ending":""},"paradigm":shared_33,"response":shared_22},
  {"id":"reflexive-dative-ihr-putzen","targetId":"reflexive-dative-ihr","person":"ihr","type":"cloze","word":"euch","example":"Ihr putzt euch die Zähne.","translation":"Ви чистите зуби.","studyTranslation":"ihr → euch · вам","promptText":"Ihr putzt ___ die Zähne.","support":"Підмет: ihr (ви).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: ihr → euch.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"euch","ending":""},"paradigm":shared_33,"response":shared_22},
  {"id":"reflexive-dative-ihr-kaufen","targetId":"reflexive-dative-ihr","person":"ihr","type":"cloze","word":"euch","example":"Ihr kauft euch ein Geschenk.","translation":"Ви купуєте собі подарунок.","studyTranslation":"ihr → euch · вам","promptText":"Ihr kauft ___ ein Geschenk.","support":"Підмет: ihr (ви).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: ihr → euch.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"euch","ending":""},"paradigm":shared_33,"response":shared_22},
  {"id":"reflexive-dative-formal-waschen","targetId":"reflexive-dative-formal","person":"formal","type":"cloze","word":"sich","example":"Waschen Sie sich die Hände?","translation":"Ви миєте руки?","studyTranslation":"Sie → sich · собі","promptText":"Waschen Sie ___ die Hände?","support":"Підмет: Sie (Ви).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: Sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_34,"response":shared_16},
  {"id":"reflexive-dative-formal-putzen","targetId":"reflexive-dative-formal","person":"formal","type":"cloze","word":"sich","example":"Putzen Sie sich jeden Tag die Zähne?","translation":"Ви чистите зуби щодня?","studyTranslation":"Sie → sich · собі","promptText":"Putzen Sie ___ jeden Tag die Zähne?","support":"Підмет: Sie (Ви).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: Sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_34,"response":shared_16},
  {"id":"reflexive-dative-formal-kaufen","targetId":"reflexive-dative-formal","person":"formal","type":"cloze","word":"sich","example":"Kaufen Sie sich eine Fahrkarte?","translation":"Ви купуєте собі квиток?","studyTranslation":"Sie → sich · собі","promptText":"Kaufen Sie ___ eine Fahrkarte?","support":"Підмет: Sie (Ви).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: Sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_34,"response":shared_16},
  {"id":"reflexive-dative-they-waschen","targetId":"reflexive-dative-they","person":"they","type":"cloze","word":"sich","example":"Die Kinder waschen sich die Hände.","translation":"Діти миють руки.","studyTranslation":"sie → sich · собі","promptText":"Die Kinder waschen ___ die Hände.","support":"Підмет: sie (вони).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_35,"response":shared_16},
  {"id":"reflexive-dative-they-putzen","targetId":"reflexive-dative-they","person":"they","type":"cloze","word":"sich","example":"Die Kinder putzen sich die Zähne.","translation":"Діти чистять зуби.","studyTranslation":"sie → sich · собі","promptText":"Die Kinder putzen ___ die Zähne.","support":"Підмет: sie (вони).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_35,"response":shared_16},
  {"id":"reflexive-dative-they-kaufen","targetId":"reflexive-dative-they","person":"they","type":"cloze","word":"sich","example":"Die Freunde kaufen sich ein Buch.","translation":"Друзі купують собі книжку.","studyTranslation":"sie → sich · собі","promptText":"Die Freunde kaufen ___ ein Buch.","support":"Підмет: sie (вони).","explanation":"Поруч є прямий додаток в Akkusativ, тому займенник стоїть у Dativ: sie → sich.","category":"REFLEXIVPRONOMEN · DATIV","practiceVariants":false,"answerParts":{"stem":"sich","ending":""},"paradigm":shared_35,"response":shared_16}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Зворотні займенники: sich і схожі форми",
  "label": "Зворотні займенники: sich і схожі форми",
  "badge": "sich",
  "tip": "Спочатку визнач відмінок: якщо після дієслова вже є прямий додаток, займенник стоїть у Dativ.",
  "guide": {
    "title": "Зворотні займенники: sich і схожі форми",
    "intro": "Повторіть особові займенники в Akkusativ і Dativ (урок «Особові займенники: Akkusativ і Dativ»). Зворотний займенник ставимо, коли підмет і додаток — одна й та сама особа.",
    "rules": [
      {
        "title": "Sich — та сама особа",
        "detail": "Зворотний займенник показує, що дію виконує й отримує та сама особа: Ich freue mich. Для кожної особи є власна форма: mich, dich, sich, uns, euch."
      },
      {
        "title": "Akkusativ після дієслів із sich",
        "detail": "Більшість дієслів із sich вимагають Akkusativ: sich freuen auf, sich interessieren für, sich ärgern über, sich erinnern an. Прийменник після дієслова не змінює відмінка займенника."
      },
      {
        "title": "Dativ, коли є прямий додаток",
        "detail": "Якщо після дієслова вже стоїть прямий додаток в Akkusativ (die Hände, die Zähne, ein Buch), займенник стоїть у Dativ: Ich wasche mir die Hände. Ich kaufe mir ein Buch."
      },
      {
        "title": "Sich для er, sie, es і Sie",
        "detail": "Для er, sie, es, sie (мн.) і Sie форма sich однакова в обох відмінках. Ввічливе Sie пишемо з великої літери, а sich — завжди з малої."
      },
      {
        "title": "Наказовий спосіб",
        "detail": "У наказах займенник стоїть після дієслова: Setzt euch bitte! Setzen Sie sich bitte!"
      },
      {
        "title": "Порівняй відмінки",
        "detail": "Змінюються лише mich → mir і dich → dir. Решта форм, як-от sich, uns і euch, в Akkusativ і Dativ однакові.",
        "table": {
          "columns": shared_0,
          "rows": [
            {
              "label": "ich",
              "title": "ich (я)",
              "cells": [
                "ich",
                "mich",
                "mir"
              ]
            },
            {
              "label": "du",
              "title": "du (ти)",
              "cells": [
                "du",
                "dich",
                "dir"
              ]
            },
            {
              "label": "er",
              "title": "er (він)",
              "cells": [
                "er",
                "sich",
                "sich"
              ]
            },
            {
              "label": "sie",
              "title": "sie (вона)",
              "cells": [
                "sie",
                "sich",
                "sich"
              ]
            },
            {
              "label": "es",
              "title": "es (воно)",
              "cells": [
                "es",
                "sich",
                "sich"
              ]
            },
            {
              "label": "wir",
              "title": "wir (ми)",
              "cells": [
                "wir",
                "uns",
                "uns"
              ]
            },
            {
              "label": "ihr",
              "title": "ihr (ви)",
              "cells": [
                "ihr",
                "euch",
                "euch"
              ]
            },
            {
              "label": "sie (мн.)",
              "title": "sie (вони)",
              "cells": [
                "sie",
                "sich",
                "sich"
              ]
            },
            {
              "label": "Sie",
              "title": "Sie (Ви)",
              "cells": [
                "Sie",
                "sich",
                "sich"
              ]
            }
          ],
          "highlights": [
            {
              "row": 2,
              "column": 1
            },
            {
              "row": 2,
              "column": 2
            },
            {
              "row": 3,
              "column": 1
            },
            {
              "row": 3,
              "column": 2
            },
            {
              "row": 4,
              "column": 1
            },
            {
              "row": 4,
              "column": 2
            },
            {
              "row": 5,
              "column": 1
            },
            {
              "row": 5,
              "column": 2
            },
            {
              "row": 6,
              "column": 1
            },
            {
              "row": 6,
              "column": 2
            },
            {
              "row": 7,
              "column": 1
            },
            {
              "row": 7,
              "column": 2
            },
            {
              "row": 8,
              "column": 1
            },
            {
              "row": 8,
              "column": 2
            }
          ],
          "note": "Виділено рядки, де Akkusativ і Dativ мають однакову форму: sich для er, sie, es, sie (мн.) і Sie, uns для wir та euch для ihr."
        }
      }
    ]
  },
  "id": "reflexive-pronouns",
  "catalog": {"title":"Зворотні займенники: sich і схожі форми","germanTitle":"Reflexivpronomen: Akkusativ und Dativ","outcome":"Добирати mich, dich, sich, uns, euch і mir, dir за відмінком і пояснювати, коли дієслово вимагає зворотного займенника.","className":"Морфологія","level":"A1"},
  cards,
  stages: [
    {
      "id": "reflexive-cases-accusative-learn",
      "title": "Вивчення зворотних займенників в Akkusativ",
      "objective": "Вивчіть форми всіх дев’яти займенників в Akkusativ. Дієслова sich freuen auf, sich interessieren für і sich ärgern über вимагають sich в Akkusativ.",
      "mode": "learn",
      "chapter": "Знахідний відмінок · Akkusativ",
      "phase": "Вивчення",
      "progressId": "reflexive-cases-accusative-learn",
      cards: selectCards(cardsByKey, [
        "reflexive-accusative-ich-freuen",
        "reflexive-accusative-ich-interessieren",
        "reflexive-accusative-ich-anmelden",
        "reflexive-accusative-du-freuen",
        "reflexive-accusative-du-interessieren",
        "reflexive-accusative-du-kummern",
        "reflexive-accusative-er-argern",
        "reflexive-accusative-er-erinnern",
        "reflexive-accusative-er-fuhlen",
        "reflexive-accusative-she-interessieren",
        "reflexive-accusative-she-verabschieden",
        "reflexive-accusative-she-waschen",
        "reflexive-accusative-es-setzen",
        "reflexive-accusative-es-freuen",
        "reflexive-accusative-es-erholen",
        "reflexive-accusative-wir-treffen",
        "reflexive-accusative-wir-beeilen",
        "reflexive-accusative-wir-interessieren",
        "reflexive-accusative-ihr-interessieren",
        "reflexive-accusative-ihr-freuen",
        "reflexive-accusative-ihr-setzen",
        "reflexive-accusative-formal-interessieren",
        "reflexive-accusative-formal-setzen",
        "reflexive-accusative-formal-entschuldigen",
        "reflexive-accusative-they-freuen",
        "reflexive-accusative-they-interessieren",
        "reflexive-accusative-they-verabschieden"
      ]),
    },
    {
      "id": "reflexive-cases-accusative-practice",
      "title": "Практика зворотних займенників в Akkusativ",
      "objective": "Введіть займенник в Akkusativ за підметом речення. Після перевірки звірте форму з таблицею.",
      "mode": "input",
      "chapter": "Знахідний відмінок · Akkusativ",
      "phase": "Практика",
      "progressId": "reflexive-cases-accusative-practice",
      cards: selectCards(cardsByKey, [
        "reflexive-accusative-ich-freuen",
        "reflexive-accusative-ich-interessieren",
        "reflexive-accusative-ich-anmelden",
        "reflexive-accusative-du-freuen",
        "reflexive-accusative-du-interessieren",
        "reflexive-accusative-du-kummern",
        "reflexive-accusative-er-argern",
        "reflexive-accusative-er-erinnern",
        "reflexive-accusative-er-fuhlen",
        "reflexive-accusative-she-interessieren",
        "reflexive-accusative-she-verabschieden",
        "reflexive-accusative-she-waschen",
        "reflexive-accusative-es-setzen",
        "reflexive-accusative-es-freuen",
        "reflexive-accusative-es-erholen",
        "reflexive-accusative-wir-treffen",
        "reflexive-accusative-wir-beeilen",
        "reflexive-accusative-wir-interessieren",
        "reflexive-accusative-ihr-interessieren",
        "reflexive-accusative-ihr-freuen",
        "reflexive-accusative-ihr-setzen",
        "reflexive-accusative-formal-interessieren",
        "reflexive-accusative-formal-setzen",
        "reflexive-accusative-formal-entschuldigen",
        "reflexive-accusative-they-freuen",
        "reflexive-accusative-they-interessieren",
        "reflexive-accusative-they-verabschieden"
      ]),
    },
    {
      "id": "reflexive-cases-dative-learn",
      "title": "Вивчення зворотних займенників у Dativ",
      "objective": "Вивчіть форми в Dativ. Вони з’являються, коли після дієслова вже є прямий додаток: Ich wasche mir die Hände.",
      "mode": "learn",
      "chapter": "Давальний відмінок · Dativ",
      "phase": "Вивчення",
      "progressId": "reflexive-cases-dative-learn",
      cards: selectCards(cardsByKey, [
        "reflexive-dative-ich-waschen",
        "reflexive-dative-ich-putzen",
        "reflexive-dative-ich-kaufen",
        "reflexive-dative-du-waschen",
        "reflexive-dative-du-putzen",
        "reflexive-dative-du-kaufen",
        "reflexive-dative-er-waschen",
        "reflexive-dative-er-putzen",
        "reflexive-dative-er-kaufen",
        "reflexive-dative-she-waschen",
        "reflexive-dative-she-putzen",
        "reflexive-dative-she-kaufen",
        "reflexive-dative-es-waschen",
        "reflexive-dative-es-putzen",
        "reflexive-dative-es-kaufen",
        "reflexive-dative-wir-waschen",
        "reflexive-dative-wir-putzen",
        "reflexive-dative-wir-kaufen",
        "reflexive-dative-ihr-waschen",
        "reflexive-dative-ihr-putzen",
        "reflexive-dative-ihr-kaufen",
        "reflexive-dative-formal-waschen",
        "reflexive-dative-formal-putzen",
        "reflexive-dative-formal-kaufen",
        "reflexive-dative-they-waschen",
        "reflexive-dative-they-putzen",
        "reflexive-dative-they-kaufen"
      ]),
    },
    {
      "id": "reflexive-cases-dative-practice",
      "title": "Практика зворотних займенників у Dativ",
      "objective": "Введіть займенник у Dativ за підметом. Перш ніж відповідати, знайдіть у реченні прямий додаток.",
      "mode": "input",
      "chapter": "Давальний відмінок · Dativ",
      "phase": "Практика",
      "progressId": "reflexive-cases-dative-practice",
      cards: selectCards(cardsByKey, [
        "reflexive-dative-ich-waschen",
        "reflexive-dative-ich-putzen",
        "reflexive-dative-ich-kaufen",
        "reflexive-dative-du-waschen",
        "reflexive-dative-du-putzen",
        "reflexive-dative-du-kaufen",
        "reflexive-dative-er-waschen",
        "reflexive-dative-er-putzen",
        "reflexive-dative-er-kaufen",
        "reflexive-dative-she-waschen",
        "reflexive-dative-she-putzen",
        "reflexive-dative-she-kaufen",
        "reflexive-dative-es-waschen",
        "reflexive-dative-es-putzen",
        "reflexive-dative-es-kaufen",
        "reflexive-dative-wir-waschen",
        "reflexive-dative-wir-putzen",
        "reflexive-dative-wir-kaufen",
        "reflexive-dative-ihr-waschen",
        "reflexive-dative-ihr-putzen",
        "reflexive-dative-ihr-kaufen",
        "reflexive-dative-formal-waschen",
        "reflexive-dative-formal-putzen",
        "reflexive-dative-formal-kaufen",
        "reflexive-dative-they-waschen",
        "reflexive-dative-they-putzen",
        "reflexive-dative-they-kaufen"
      ]),
    },
    {
      "id": "reflexive-cases-mixed-learn",
      "title": "Порівняння Akkusativ і Dativ",
      "objective": "Порівняйте форми в контексті. Відмінок визначає дієслово або наявність прямого додатка, а не український переклад.",
      "mode": "learn",
      "chapter": "Akkusativ чи Dativ?",
      "phase": "Вивчення",
      "progressId": "reflexive-cases-mixed-learn",
      cards: selectCards(cardsByKey, [
        "reflexive-accusative-ich-freuen",
        "reflexive-accusative-ich-interessieren",
        "reflexive-accusative-ich-anmelden",
        "reflexive-accusative-du-freuen",
        "reflexive-accusative-du-interessieren",
        "reflexive-accusative-du-kummern",
        "reflexive-accusative-er-argern",
        "reflexive-accusative-er-erinnern",
        "reflexive-accusative-er-fuhlen",
        "reflexive-accusative-she-interessieren",
        "reflexive-accusative-she-verabschieden",
        "reflexive-accusative-she-waschen",
        "reflexive-accusative-es-setzen",
        "reflexive-accusative-es-freuen",
        "reflexive-accusative-es-erholen",
        "reflexive-accusative-wir-treffen",
        "reflexive-accusative-wir-beeilen",
        "reflexive-accusative-wir-interessieren",
        "reflexive-accusative-ihr-interessieren",
        "reflexive-accusative-ihr-freuen",
        "reflexive-accusative-ihr-setzen",
        "reflexive-accusative-formal-interessieren",
        "reflexive-accusative-formal-setzen",
        "reflexive-accusative-formal-entschuldigen",
        "reflexive-accusative-they-freuen",
        "reflexive-accusative-they-interessieren",
        "reflexive-accusative-they-verabschieden",
        "reflexive-dative-ich-waschen",
        "reflexive-dative-ich-putzen",
        "reflexive-dative-ich-kaufen",
        "reflexive-dative-du-waschen",
        "reflexive-dative-du-putzen",
        "reflexive-dative-du-kaufen",
        "reflexive-dative-er-waschen",
        "reflexive-dative-er-putzen",
        "reflexive-dative-er-kaufen",
        "reflexive-dative-she-waschen",
        "reflexive-dative-she-putzen",
        "reflexive-dative-she-kaufen",
        "reflexive-dative-es-waschen",
        "reflexive-dative-es-putzen",
        "reflexive-dative-es-kaufen",
        "reflexive-dative-wir-waschen",
        "reflexive-dative-wir-putzen",
        "reflexive-dative-wir-kaufen",
        "reflexive-dative-ihr-waschen",
        "reflexive-dative-ihr-putzen",
        "reflexive-dative-ihr-kaufen",
        "reflexive-dative-formal-waschen",
        "reflexive-dative-formal-putzen",
        "reflexive-dative-formal-kaufen",
        "reflexive-dative-they-waschen",
        "reflexive-dative-they-putzen",
        "reflexive-dative-they-kaufen"
      ]),
    },
    {
      "id": "reflexive-cases-mixed-practice",
      "title": "Практика обох відмінків",
      "objective": "Спочатку визначте відмінок за дієсловом або прямим додатком, потім введіть займенник. Працюйте з усіма особами й ввічливим Sie.",
      "mode": "input",
      "chapter": "Akkusativ чи Dativ?",
      "phase": "Практика",
      "progressId": "reflexive-cases-mixed-practice",
      "categoryBeforeCheck": "REFLEXIVPRONOMEN",
      cards: selectCards(cardsByKey, [
        "reflexive-accusative-ich-freuen",
        "reflexive-accusative-ich-interessieren",
        "reflexive-accusative-ich-anmelden",
        "reflexive-accusative-du-freuen",
        "reflexive-accusative-du-interessieren",
        "reflexive-accusative-du-kummern",
        "reflexive-accusative-er-argern",
        "reflexive-accusative-er-erinnern",
        "reflexive-accusative-er-fuhlen",
        "reflexive-accusative-she-interessieren",
        "reflexive-accusative-she-verabschieden",
        "reflexive-accusative-she-waschen",
        "reflexive-accusative-es-setzen",
        "reflexive-accusative-es-freuen",
        "reflexive-accusative-es-erholen",
        "reflexive-accusative-wir-treffen",
        "reflexive-accusative-wir-beeilen",
        "reflexive-accusative-wir-interessieren",
        "reflexive-accusative-ihr-interessieren",
        "reflexive-accusative-ihr-freuen",
        "reflexive-accusative-ihr-setzen",
        "reflexive-accusative-formal-interessieren",
        "reflexive-accusative-formal-setzen",
        "reflexive-accusative-formal-entschuldigen",
        "reflexive-accusative-they-freuen",
        "reflexive-accusative-they-interessieren",
        "reflexive-accusative-they-verabschieden",
        "reflexive-dative-ich-waschen",
        "reflexive-dative-ich-putzen",
        "reflexive-dative-ich-kaufen",
        "reflexive-dative-du-waschen",
        "reflexive-dative-du-putzen",
        "reflexive-dative-du-kaufen",
        "reflexive-dative-er-waschen",
        "reflexive-dative-er-putzen",
        "reflexive-dative-er-kaufen",
        "reflexive-dative-she-waschen",
        "reflexive-dative-she-putzen",
        "reflexive-dative-she-kaufen",
        "reflexive-dative-es-waschen",
        "reflexive-dative-es-putzen",
        "reflexive-dative-es-kaufen",
        "reflexive-dative-wir-waschen",
        "reflexive-dative-wir-putzen",
        "reflexive-dative-wir-kaufen",
        "reflexive-dative-ihr-waschen",
        "reflexive-dative-ihr-putzen",
        "reflexive-dative-ihr-kaufen",
        "reflexive-dative-formal-waschen",
        "reflexive-dative-formal-putzen",
        "reflexive-dative-formal-kaufen",
        "reflexive-dative-they-waschen",
        "reflexive-dative-they-putzen",
        "reflexive-dative-they-kaufen"
      ]),
    },
  ],
};
