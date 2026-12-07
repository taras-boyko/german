import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"phrase","accepted":["lesen (liest) · hat gelesen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"id":"past-verbs-a1-lesen-learn","targetId":"past-verb-a1-lesen","type":"recall","word":"lesen (liest) · hat gelesen","translation":"читати","category":"VERB FORMS · A1","promptText":"читати","example":"Ich habe den Brief gelesen.","exampleTranslation":"Я прочитав / прочитала листа.","explanation":"Perfekt: hat gelesen.","response":shared_0,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_2 = {"mode":"text","scope":"phrase","accepted":["mögen (mag) · hat gemocht"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"id":"past-verbs-a1-moegen-learn","targetId":"past-verb-a1-moegen","type":"recall","word":"mögen (mag) · hat gemocht","translation":"любити / подобатися","category":"VERB FORMS · A1","promptText":"любити / подобатися","example":"Als Kind habe ich keinen Spinat gemocht.","exampleTranslation":"У дитинстві я не любив / не любила шпинат.","explanation":"Perfekt: hat gemocht.","response":shared_2,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_4 = {"mode":"text","scope":"phrase","accepted":["müssen (muss) · hat gemusst"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"id":"past-verbs-a1-muessen-learn","targetId":"past-verb-a1-muessen","type":"recall","word":"müssen (muss) · hat gemusst","translation":"мусити","category":"VERB FORMS · A1","promptText":"мусити","example":"Wir haben das nicht gemusst.","exampleTranslation":"Нам не довелося цього робити.","explanation":"Perfekt: hat gemusst.","response":shared_4,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"haben"}};
const shared_6 = {"mode":"text","scope":"phrase","accepted":["nehmen (nimmt) · hat genommen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"id":"past-verbs-a1-nehmen-learn","targetId":"past-verb-a1-nehmen","type":"recall","word":"nehmen (nimmt) · hat genommen","translation":"брати","category":"VERB FORMS · A1","promptText":"брати","example":"Sie hat den Bus genommen.","exampleTranslation":"Вона поїхала автобусом.","explanation":"Perfekt: hat genommen.","response":shared_6,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_8 = {"mode":"text","scope":"phrase","accepted":["rufen (ruft) · hat gerufen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = {"id":"past-verbs-a1-rufen-learn","targetId":"past-verb-a1-rufen","type":"recall","word":"rufen (ruft) · hat gerufen","translation":"кликати","category":"VERB FORMS · A1","promptText":"кликати","example":"Er hat mich gerufen.","exampleTranslation":"Він мене покликав.","explanation":"Perfekt: hat gerufen.","response":shared_8,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_10 = {"mode":"text","scope":"phrase","accepted":["schlafen (schläft) · hat geschlafen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = {"id":"past-verbs-a1-schlafen-learn","targetId":"past-verb-a1-schlafen","type":"recall","word":"schlafen (schläft) · hat geschlafen","translation":"спати","category":"VERB FORMS · A1","promptText":"спати","example":"Das Kind hat gut geschlafen.","exampleTranslation":"Дитина добре спала.","explanation":"Perfekt: hat geschlafen.","response":shared_10,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_12 = {"mode":"text","scope":"phrase","accepted":["schreiben (schreibt) · hat geschrieben"],"caseSensitive":false,"punctuationSensitive":false};
const shared_13 = {"id":"past-verbs-a1-schreiben-learn","targetId":"past-verb-a1-schreiben","type":"recall","word":"schreiben (schreibt) · hat geschrieben","translation":"писати","category":"VERB FORMS · A1","promptText":"писати","example":"Ich habe eine E-Mail geschrieben.","exampleTranslation":"Я написав / написала електронного листа.","explanation":"Perfekt: hat geschrieben.","response":shared_12,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_14 = {"mode":"text","scope":"phrase","accepted":["schwimmen (schwimmt) · hat/ist geschwommen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_15 = {"id":"past-verbs-a1-schwimmen-learn","targetId":"past-verb-a1-schwimmen","type":"recall","word":"schwimmen (schwimmt) · hat/ist geschwommen","translation":"плавати","category":"VERB FORMS · A1","promptText":"плавати","example":"Wir sind ans andere Ufer geschwommen.","exampleTranslation":"Ми перепливли на інший берег.","explanation":"Perfekt: hat/ist geschwommen.","response":shared_14,"practiceVariants":false};
const shared_16 = {"mode":"text","scope":"phrase","accepted":["sehen (sieht) · hat gesehen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_17 = {"id":"past-verbs-a1-sehen-learn","targetId":"past-verb-a1-sehen","type":"recall","word":"sehen (sieht) · hat gesehen","translation":"бачити","category":"VERB FORMS · A1","promptText":"бачити","example":"Ich habe den Film schon gesehen.","exampleTranslation":"Я вже бачив / бачила цей фільм.","explanation":"Perfekt: hat gesehen.","response":shared_16,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_18 = {"mode":"text","scope":"phrase","accepted":["sein (ist) · war · ist gewesen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_19 = {"id":"past-verbs-a1-sein-learn","targetId":"past-verb-a1-sein","type":"recall","word":"sein (ist) · war · ist gewesen","translation":"бути","category":"VERB FORMS · A1","promptText":"бути","example":"Ich bin gestern zu Hause gewesen.","exampleTranslation":"Учора я був / була вдома.","explanation":"Präteritum: war. Perfekt: ist gewesen.","response":shared_18,"practiceVariants":false,"auxiliary":{"verb":"sein","form":"bin"}};
const shared_20 = {"mode":"text","scope":"phrase","accepted":["singen (singt) · hat gesungen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_21 = {"id":"past-verbs-a1-singen-learn","targetId":"past-verb-a1-singen","type":"recall","word":"singen (singt) · hat gesungen","translation":"співати","category":"VERB FORMS · A1","promptText":"співати","example":"Sie haben zusammen gesungen.","exampleTranslation":"Вони співали разом.","explanation":"Perfekt: hat gesungen.","response":shared_20,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"haben"}};
const shared_22 = {"mode":"text","scope":"phrase","accepted":["sollen (soll) · hat gesollt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_23 = {"id":"past-verbs-a1-sollen-learn","targetId":"past-verb-a1-sollen","type":"recall","word":"sollen (soll) · hat gesollt","translation":"мати обов'язок / слід","category":"VERB FORMS · A1","promptText":"мати обов'язок / слід","example":"Ich habe das nicht gesollt.","exampleTranslation":"Мені не слід було цього робити.","explanation":"Perfekt: hat gesollt.","response":shared_22,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_24 = {"mode":"text","scope":"phrase","accepted":["sprechen (spricht) · hat gesprochen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_25 = {"id":"past-verbs-a1-sprechen-learn","targetId":"past-verb-a1-sprechen","type":"recall","word":"sprechen (spricht) · hat gesprochen","translation":"говорити","category":"VERB FORMS · A1","promptText":"говорити","example":"Wir haben über das Problem gesprochen.","exampleTranslation":"Ми поговорили про проблему.","explanation":"Perfekt: hat gesprochen.","response":shared_24,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"haben"}};
const shared_26 = {"mode":"text","scope":"phrase","accepted":["stehen (steht) · hat gestanden"],"caseSensitive":false,"punctuationSensitive":false};
const shared_27 = {"id":"past-verbs-a1-stehen-learn","targetId":"past-verb-a1-stehen","type":"recall","word":"stehen (steht) · hat gestanden","translation":"стояти","category":"VERB FORMS · A1","promptText":"стояти","example":"Das Glas hat auf dem Tisch gestanden.","exampleTranslation":"Склянка стояла на столі.","explanation":"Perfekt: hat gestanden.","response":shared_26,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_28 = {"mode":"text","scope":"phrase","accepted":["treffen (trifft) · hat getroffen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_29 = {"id":"past-verbs-a1-treffen-learn","targetId":"past-verb-a1-treffen","type":"recall","word":"treffen (trifft) · hat getroffen","translation":"зустрічати","category":"VERB FORMS · A1","promptText":"зустрічати","example":"Ich habe meine Freunde getroffen.","exampleTranslation":"Я зустрів / зустріла друзів.","explanation":"Perfekt: hat getroffen.","response":shared_28,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_30 = {"mode":"text","scope":"phrase","accepted":["trinken (trinkt) · hat getrunken"],"caseSensitive":false,"punctuationSensitive":false};
const shared_31 = {"id":"past-verbs-a1-trinken-learn","targetId":"past-verb-a1-trinken","type":"recall","word":"trinken (trinkt) · hat getrunken","translation":"пити","category":"VERB FORMS · A1","promptText":"пити","example":"Er hat einen Kaffee getrunken.","exampleTranslation":"Він випив кави.","explanation":"Perfekt: hat getrunken.","response":shared_30,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_32 = {"mode":"text","scope":"phrase","accepted":["tun (tut) · hat getan"],"caseSensitive":false,"punctuationSensitive":false};
const shared_33 = {"id":"past-verbs-a1-tun-learn","targetId":"past-verb-a1-tun","type":"recall","word":"tun (tut) · hat getan","translation":"робити","category":"VERB FORMS · A1","promptText":"робити","example":"Was hast du getan?","exampleTranslation":"Що ти зробив / зробила?","explanation":"Perfekt: hat getan.","response":shared_32,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hast"}};
const shared_34 = {"mode":"text","scope":"phrase","accepted":["wissen (weiß) · hat gewusst"],"caseSensitive":false,"punctuationSensitive":false};
const shared_35 = {"id":"past-verbs-a1-wissen-learn","targetId":"past-verb-a1-wissen","type":"recall","word":"wissen (weiß) · hat gewusst","translation":"знати","category":"VERB FORMS · A1","promptText":"знати","example":"Ich habe die Antwort nicht gewusst.","exampleTranslation":"Я не знав / не знала відповіді.","explanation":"Perfekt: hat gewusst.","response":shared_34,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_36 = {"mode":"text","scope":"phrase","accepted":["wollen (will) · hat gewollt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_37 = {"id":"past-verbs-a1-wollen-learn","targetId":"past-verb-a1-wollen","type":"recall","word":"wollen (will) · hat gewollt","translation":"хотіти","category":"VERB FORMS · A1","promptText":"хотіти","example":"Sie hat das nicht gewollt.","exampleTranslation":"Вона цього не хотіла.","explanation":"Perfekt: hat gewollt.","response":shared_36,"practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_38 = {"mode":"text","scope":"phrase","accepted":["hat gelesen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_39 = {"id":"past-verbs-a1-lesen-practice","targetId":"past-verb-a1-lesen","type":"cloze","word":"lesen (liest)","translation":"читати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von lesen.","example":"Ich habe den Brief gelesen.","exampleTranslation":"Я прочитав / прочитала листа.","explanation":"Perfekt: hat gelesen.","response":shared_38,"answer":"hat gelesen","answerTranslation":"hat gelesen","practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_40 = {"mode":"text","scope":"phrase","accepted":["hat gemocht"],"caseSensitive":false,"punctuationSensitive":false};
const shared_41 = {"id":"past-verbs-a1-moegen-practice","targetId":"past-verb-a1-moegen","type":"cloze","word":"mögen (mag)","translation":"любити / подобатися","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von mögen.","example":"Als Kind habe ich keinen Spinat gemocht.","exampleTranslation":"У дитинстві я не любив / не любила шпинат.","explanation":"Perfekt: hat gemocht.","response":shared_40,"answer":"hat gemocht","answerTranslation":"hat gemocht","practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_42 = {"mode":"text","scope":"phrase","accepted":["hat gemusst"],"caseSensitive":false,"punctuationSensitive":false};
const shared_43 = {"id":"past-verbs-a1-muessen-practice","targetId":"past-verb-a1-muessen","type":"cloze","word":"müssen (muss)","translation":"мусити","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von müssen.","example":"Wir haben das nicht gemusst.","exampleTranslation":"Нам не довелося цього робити.","explanation":"Perfekt: hat gemusst.","response":shared_42,"answer":"hat gemusst","answerTranslation":"hat gemusst","practiceVariants":false,"auxiliary":{"verb":"haben","form":"haben"}};
const shared_44 = {"mode":"text","scope":"phrase","accepted":["hat genommen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_45 = {"id":"past-verbs-a1-nehmen-practice","targetId":"past-verb-a1-nehmen","type":"cloze","word":"nehmen (nimmt)","translation":"брати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von nehmen.","example":"Sie hat den Bus genommen.","exampleTranslation":"Вона поїхала автобусом.","explanation":"Perfekt: hat genommen.","response":shared_44,"answer":"hat genommen","answerTranslation":"hat genommen","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_46 = {"mode":"text","scope":"phrase","accepted":["hat gerufen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_47 = {"id":"past-verbs-a1-rufen-practice","targetId":"past-verb-a1-rufen","type":"cloze","word":"rufen (ruft)","translation":"кликати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von rufen.","example":"Er hat mich gerufen.","exampleTranslation":"Він мене покликав.","explanation":"Perfekt: hat gerufen.","response":shared_46,"answer":"hat gerufen","answerTranslation":"hat gerufen","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_48 = {"mode":"text","scope":"phrase","accepted":["hat geschlafen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_49 = {"id":"past-verbs-a1-schlafen-practice","targetId":"past-verb-a1-schlafen","type":"cloze","word":"schlafen (schläft)","translation":"спати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von schlafen.","example":"Das Kind hat gut geschlafen.","exampleTranslation":"Дитина добре спала.","explanation":"Perfekt: hat geschlafen.","response":shared_48,"answer":"hat geschlafen","answerTranslation":"hat geschlafen","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_50 = {"mode":"text","scope":"phrase","accepted":["hat geschrieben"],"caseSensitive":false,"punctuationSensitive":false};
const shared_51 = {"id":"past-verbs-a1-schreiben-practice","targetId":"past-verb-a1-schreiben","type":"cloze","word":"schreiben (schreibt)","translation":"писати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von schreiben.","example":"Ich habe eine E-Mail geschrieben.","exampleTranslation":"Я написав / написала електронного листа.","explanation":"Perfekt: hat geschrieben.","response":shared_50,"answer":"hat geschrieben","answerTranslation":"hat geschrieben","practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_52 = {"mode":"text","scope":"phrase","accepted":["hat/ist geschwommen","hat geschwommen","ist geschwommen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_53 = {"id":"past-verbs-a1-schwimmen-practice","targetId":"past-verb-a1-schwimmen","type":"cloze","word":"schwimmen (schwimmt)","translation":"плавати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von schwimmen.","example":"Wir sind ans andere Ufer geschwommen.","exampleTranslation":"Ми перепливли на інший берег.","explanation":"Perfekt: hat/ist geschwommen.","response":shared_52,"answer":"hat/ist geschwommen","answerTranslation":"hat/ist geschwommen","practiceVariants":false};
const shared_54 = {"mode":"text","scope":"phrase","accepted":["hat gesehen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_55 = {"id":"past-verbs-a1-sehen-practice","targetId":"past-verb-a1-sehen","type":"cloze","word":"sehen (sieht)","translation":"бачити","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von sehen.","example":"Ich habe den Film schon gesehen.","exampleTranslation":"Я вже бачив / бачила цей фільм.","explanation":"Perfekt: hat gesehen.","response":shared_54,"answer":"hat gesehen","answerTranslation":"hat gesehen","practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_56 = {"mode":"text","scope":"phrase","accepted":["war / ist gewesen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_57 = {"id":"past-verbs-a1-sein-practice","targetId":"past-verb-a1-sein","type":"cloze","word":"sein (ist)","translation":"бути","category":"PAST VERB FORMS · A1","promptText":"Schreibe Präteritum und Perfekt von sein.","example":"Ich bin gestern zu Hause gewesen.","exampleTranslation":"Учора я був / була вдома.","explanation":"Präteritum: war. Perfekt: ist gewesen.","response":shared_56,"answer":"war / ist gewesen","answerTranslation":"war / ist gewesen","practiceVariants":false,"auxiliary":{"verb":"sein","form":"bin"}};
const shared_58 = {"mode":"text","scope":"phrase","accepted":["hat gesungen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_59 = {"id":"past-verbs-a1-singen-practice","targetId":"past-verb-a1-singen","type":"cloze","word":"singen (singt)","translation":"співати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von singen.","example":"Sie haben zusammen gesungen.","exampleTranslation":"Вони співали разом.","explanation":"Perfekt: hat gesungen.","response":shared_58,"answer":"hat gesungen","answerTranslation":"hat gesungen","practiceVariants":false,"auxiliary":{"verb":"haben","form":"haben"}};
const shared_60 = {"mode":"text","scope":"phrase","accepted":["hat gesollt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_61 = {"id":"past-verbs-a1-sollen-practice","targetId":"past-verb-a1-sollen","type":"cloze","word":"sollen (soll)","translation":"мати обов'язок / слід","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von sollen.","example":"Ich habe das nicht gesollt.","exampleTranslation":"Мені не слід було цього робити.","explanation":"Perfekt: hat gesollt.","response":shared_60,"answer":"hat gesollt","answerTranslation":"hat gesollt","practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_62 = {"mode":"text","scope":"phrase","accepted":["hat gesprochen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_63 = {"id":"past-verbs-a1-sprechen-practice","targetId":"past-verb-a1-sprechen","type":"cloze","word":"sprechen (spricht)","translation":"говорити","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von sprechen.","example":"Wir haben über das Problem gesprochen.","exampleTranslation":"Ми поговорили про проблему.","explanation":"Perfekt: hat gesprochen.","response":shared_62,"answer":"hat gesprochen","answerTranslation":"hat gesprochen","practiceVariants":false,"auxiliary":{"verb":"haben","form":"haben"}};
const shared_64 = {"mode":"text","scope":"phrase","accepted":["hat gestanden"],"caseSensitive":false,"punctuationSensitive":false};
const shared_65 = {"id":"past-verbs-a1-stehen-practice","targetId":"past-verb-a1-stehen","type":"cloze","word":"stehen (steht)","translation":"стояти","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von stehen.","example":"Das Glas hat auf dem Tisch gestanden.","exampleTranslation":"Склянка стояла на столі.","explanation":"Perfekt: hat gestanden.","response":shared_64,"answer":"hat gestanden","answerTranslation":"hat gestanden","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_66 = {"mode":"text","scope":"phrase","accepted":["hat getroffen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_67 = {"id":"past-verbs-a1-treffen-practice","targetId":"past-verb-a1-treffen","type":"cloze","word":"treffen (trifft)","translation":"зустрічати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von treffen.","example":"Ich habe meine Freunde getroffen.","exampleTranslation":"Я зустрів / зустріла друзів.","explanation":"Perfekt: hat getroffen.","response":shared_66,"answer":"hat getroffen","answerTranslation":"hat getroffen","practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_68 = {"mode":"text","scope":"phrase","accepted":["hat getrunken"],"caseSensitive":false,"punctuationSensitive":false};
const shared_69 = {"id":"past-verbs-a1-trinken-practice","targetId":"past-verb-a1-trinken","type":"cloze","word":"trinken (trinkt)","translation":"пити","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von trinken.","example":"Er hat einen Kaffee getrunken.","exampleTranslation":"Він випив кави.","explanation":"Perfekt: hat getrunken.","response":shared_68,"answer":"hat getrunken","answerTranslation":"hat getrunken","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};
const shared_70 = {"mode":"text","scope":"phrase","accepted":["hat getan"],"caseSensitive":false,"punctuationSensitive":false};
const shared_71 = {"id":"past-verbs-a1-tun-practice","targetId":"past-verb-a1-tun","type":"cloze","word":"tun (tut)","translation":"робити","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von tun.","example":"Was hast du getan?","exampleTranslation":"Що ти зробив / зробила?","explanation":"Perfekt: hat getan.","response":shared_70,"answer":"hat getan","answerTranslation":"hat getan","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hast"}};
const shared_72 = {"mode":"text","scope":"phrase","accepted":["hat gewusst"],"caseSensitive":false,"punctuationSensitive":false};
const shared_73 = {"id":"past-verbs-a1-wissen-practice","targetId":"past-verb-a1-wissen","type":"cloze","word":"wissen (weiß)","translation":"знати","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von wissen.","example":"Ich habe die Antwort nicht gewusst.","exampleTranslation":"Я не знав / не знала відповіді.","explanation":"Perfekt: hat gewusst.","response":shared_72,"answer":"hat gewusst","answerTranslation":"hat gewusst","practiceVariants":false,"auxiliary":{"verb":"haben","form":"habe"}};
const shared_74 = {"mode":"text","scope":"phrase","accepted":["hat gewollt"],"caseSensitive":false,"punctuationSensitive":false};
const shared_75 = {"id":"past-verbs-a1-wollen-practice","targetId":"past-verb-a1-wollen","type":"cloze","word":"wollen (will)","translation":"хотіти","category":"PAST VERB FORMS · A1","promptText":"Schreibe Perfekt von wollen.","example":"Sie hat das nicht gewollt.","exampleTranslation":"Вона цього не хотіла.","explanation":"Perfekt: hat gewollt.","response":shared_74,"answer":"hat gewollt","answerTranslation":"hat gewollt","practiceVariants":false,"auxiliary":{"verb":"haben","form":"hat"}};

const cardsByKey = {
  "past-verbs-learn:beginnen-beginnt-hat-begonnen:1b5q3h8:recall:1gi9bpj": {"word":"beginnen (beginnt) · hat begonnen","translation":"починати","category":"VERB FORMS · BEGINNEN","example":"Der Kurs hat um neun Uhr begonnen.","exampleTranslation":"Курс почався о дев'ятій годині.","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-learn:beginnen-beginnt-hat-begonnen:1b5q3h8:recall:1gi9bpj","targetId":"past-verbs-learn:beginnen-beginnt-hat-begonnen:1b5q3h8","type":"recall","promptText":"починати","response":{"mode":"text","scope":"phrase","accepted":["beginnen (beginnt) · hat begonnen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:bleiben-bleibt-ist-geblieben:1kgaabu:recall:ffatp0": {"word":"bleiben (bleibt) · ist geblieben","translation":"залишатися","category":"VERB FORMS · BLEIBEN","example":"Ich bin zu Hause geblieben.","exampleTranslation":"Я залишився вдома.","auxiliary":{"verb":"sein","form":"bin"},"id":"past-verbs-learn:bleiben-bleibt-ist-geblieben:1kgaabu:recall:ffatp0","targetId":"past-verbs-learn:bleiben-bleibt-ist-geblieben:1kgaabu","type":"recall","promptText":"залишатися","response":{"mode":"text","scope":"phrase","accepted":["bleiben (bleibt) · ist geblieben"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:bringen-bringt-hat-gebracht:qqvnsf:recall:cbwsua": {"word":"bringen (bringt) · hat gebracht","translation":"приносити","category":"VERB FORMS · BRINGEN","example":"Sie hat Blumen gebracht.","exampleTranslation":"Вона принесла квіти.","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-learn:bringen-bringt-hat-gebracht:qqvnsf:recall:cbwsua","targetId":"past-verbs-learn:bringen-bringt-hat-gebracht:qqvnsf","type":"recall","promptText":"приносити","response":{"mode":"text","scope":"phrase","accepted":["bringen (bringt) · hat gebracht"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:denken-denkt-hat-gedacht:19lqi7v:recall:1afmvws": {"word":"denken (denkt) · hat gedacht","translation":"думати","category":"VERB FORMS · DENKEN","example":"Ich habe an dich gedacht.","exampleTranslation":"Я думав про тебе.","auxiliary":{"verb":"haben","form":"habe"},"id":"past-verbs-learn:denken-denkt-hat-gedacht:19lqi7v:recall:1afmvws","targetId":"past-verbs-learn:denken-denkt-hat-gedacht:19lqi7v","type":"recall","promptText":"думати","response":{"mode":"text","scope":"phrase","accepted":["denken (denkt) · hat gedacht"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:durfen-darf-hat-gedurft:1ll0vlz:recall:bjahpv": {"word":"dürfen (darf) · hat gedurft","translation":"мати дозвіл","category":"VERB FORMS · DÜRFEN","example":"Wir haben das früher nicht gedurft.","exampleTranslation":"Раніше нам не дозволяли цього.","auxiliary":{"verb":"haben","form":"haben"},"id":"past-verbs-learn:durfen-darf-hat-gedurft:1ll0vlz:recall:bjahpv","targetId":"past-verbs-learn:durfen-darf-hat-gedurft:1ll0vlz","type":"recall","promptText":"мати дозвіл","response":{"mode":"text","scope":"phrase","accepted":["dürfen (darf) · hat gedurft"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:essen-isst-hat-gegessen:1widp7c:recall:x6zf3s": {"word":"essen (isst) · hat gegessen","translation":"їсти","category":"VERB FORMS · ESSEN","example":"Er hat ein Brot gegessen.","exampleTranslation":"Він з'їв хліб.","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-learn:essen-isst-hat-gegessen:1widp7c:recall:x6zf3s","targetId":"past-verbs-learn:essen-isst-hat-gegessen:1widp7c","type":"recall","promptText":"їсти","response":{"mode":"text","scope":"phrase","accepted":["essen (isst) · hat gegessen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:fahren-fahrt-ist-gefahren:9vxdh1:recall:1curfrk": {"word":"fahren (fährt) · ist gefahren","translation":"їхати / керувати","category":"VERB FORMS · FAHREN","example":"Sie ist mit dem Zug gefahren.","exampleTranslation":"Вона їхала потягом.","auxiliary":{"verb":"sein","form":"ist"},"id":"past-verbs-learn:fahren-fahrt-ist-gefahren:9vxdh1:recall:1curfrk","targetId":"past-verbs-learn:fahren-fahrt-ist-gefahren:9vxdh1","type":"recall","promptText":"їхати / керувати","response":{"mode":"text","scope":"phrase","accepted":["fahren (fährt) · ist gefahren"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:fangen-fangt-hat-gefangen:4xh0sk:recall:7pmmfd": {"word":"fangen (fängt) · hat gefangen","translation":"ловити","category":"VERB FORMS · FANGEN","example":"Das Kind hat den Ball gefangen.","exampleTranslation":"Дитина зловила м'яч.","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-learn:fangen-fangt-hat-gefangen:4xh0sk:recall:7pmmfd","targetId":"past-verbs-learn:fangen-fangt-hat-gefangen:4xh0sk","type":"recall","promptText":"ловити","response":{"mode":"text","scope":"phrase","accepted":["fangen (fängt) · hat gefangen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:finden-findet-hat-gefunden:bce7mg:recall:1dplfpn": {"word":"finden (findet) · hat gefunden","translation":"знаходити","category":"VERB FORMS · FINDEN","example":"Ich habe meinen Schlüssel gefunden.","exampleTranslation":"Я знайшов свій ключ.","auxiliary":{"verb":"haben","form":"habe"},"id":"past-verbs-learn:finden-findet-hat-gefunden:bce7mg:recall:1dplfpn","targetId":"past-verbs-learn:finden-findet-hat-gefunden:bce7mg","type":"recall","promptText":"знаходити","response":{"mode":"text","scope":"phrase","accepted":["finden (findet) · hat gefunden"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:fliegen-fliegt-ist-geflogen:ktty61:recall:oz6see": {"word":"fliegen (fliegt) · ist geflogen","translation":"літати","category":"VERB FORMS · FLIEGEN","example":"Wir sind nach Berlin geflogen.","exampleTranslation":"Ми полетіли до Берліна.","auxiliary":{"verb":"sein","form":"sind"},"id":"past-verbs-learn:fliegen-fliegt-ist-geflogen:ktty61:recall:oz6see","targetId":"past-verbs-learn:fliegen-fliegt-ist-geflogen:ktty61","type":"recall","promptText":"літати","response":{"mode":"text","scope":"phrase","accepted":["fliegen (fliegt) · ist geflogen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:geben-gibt-hat-gegeben:1r2h62r:recall:1s0aci9": {"word":"geben (gibt) · hat gegeben","translation":"давати","category":"VERB FORMS · GEBEN","example":"Er hat mir ein Buch gegeben.","exampleTranslation":"Він дав мені книжку.","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-learn:geben-gibt-hat-gegeben:1r2h62r:recall:1s0aci9","targetId":"past-verbs-learn:geben-gibt-hat-gegeben:1r2h62r","type":"recall","promptText":"давати","response":{"mode":"text","scope":"phrase","accepted":["geben (gibt) · hat gegeben"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:gehen-geht-ist-gegangen:2f8342:recall:1euepiz": {"word":"gehen (geht) · ist gegangen","translation":"йти","category":"VERB FORMS · GEHEN","example":"Sie ist nach Hause gegangen.","exampleTranslation":"Вона пішла додому.","auxiliary":{"verb":"sein","form":"ist"},"id":"past-verbs-learn:gehen-geht-ist-gegangen:2f8342:recall:1euepiz","targetId":"past-verbs-learn:gehen-geht-ist-gegangen:2f8342","type":"recall","promptText":"йти","response":{"mode":"text","scope":"phrase","accepted":["gehen (geht) · ist gegangen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:haben-hat-hatte-hat-gehabt:1c9my2e:recall:ur3juo": {"word":"haben (hat) · hatte · hat gehabt","translation":"мати","category":"VERB FORMS · HABEN","example":"Wir haben viel Zeit gehabt.","exampleTranslation":"У нас було багато часу.","auxiliary":{"verb":"haben","form":"haben"},"id":"past-verbs-learn:haben-hat-hatte-hat-gehabt:1c9my2e:recall:ur3juo","targetId":"past-verbs-learn:haben-hat-hatte-hat-gehabt:1c9my2e","type":"recall","promptText":"мати","response":{"mode":"text","scope":"phrase","accepted":["haben (hat) · hatte · hat gehabt"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:hei-en-hei-t-hat-gehei-en:197ttxg:recall:pbslo6": {"word":"heißen (heißt) · hat geheißen","translation":"називатися","category":"VERB FORMS · HEISSEN","example":"Die Straße hat früher anders geheißen.","exampleTranslation":"Раніше вулиця називалася інакше.","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-learn:hei-en-hei-t-hat-gehei-en:197ttxg:recall:pbslo6","targetId":"past-verbs-learn:hei-en-hei-t-hat-gehei-en:197ttxg","type":"recall","promptText":"називатися","response":{"mode":"text","scope":"phrase","accepted":["heißen (heißt) · hat geheißen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:helfen-hilft-hat-geholfen:biyjp5:recall:1m07iu7": {"word":"helfen (hilft) · hat geholfen","translation":"допомагати","category":"VERB FORMS · HELFEN","example":"Meine Freundin hat mir geholfen.","exampleTranslation":"Моя подруга допомогла мені.","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-learn:helfen-hilft-hat-geholfen:biyjp5:recall:1m07iu7","targetId":"past-verbs-learn:helfen-hilft-hat-geholfen:biyjp5","type":"recall","promptText":"допомагати","response":{"mode":"text","scope":"phrase","accepted":["helfen (hilft) · hat geholfen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:kennen-kennt-hat-gekannt:7vc0hb:recall:1mvag5p": {"word":"kennen (kennt) · hat gekannt","translation":"знати / бути знайомим","category":"VERB FORMS · KENNEN","example":"Ich habe ihn lange gekannt.","exampleTranslation":"Я давно його знав.","auxiliary":{"verb":"haben","form":"habe"},"id":"past-verbs-learn:kennen-kennt-hat-gekannt:7vc0hb:recall:1mvag5p","targetId":"past-verbs-learn:kennen-kennt-hat-gekannt:7vc0hb","type":"recall","promptText":"знати / бути знайомим","response":{"mode":"text","scope":"phrase","accepted":["kennen (kennt) · hat gekannt"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:kommen-kommt-ist-gekommen:3i7hmi:recall:1kj1w40": {"word":"kommen (kommt) · ist gekommen","translation":"приходити / прибувати","category":"VERB FORMS · KOMMEN","example":"Der Bus ist spät gekommen.","exampleTranslation":"Автобус прибув пізно.","auxiliary":{"verb":"sein","form":"ist"},"id":"past-verbs-learn:kommen-kommt-ist-gekommen:3i7hmi:recall:1kj1w40","targetId":"past-verbs-learn:kommen-kommt-ist-gekommen:3i7hmi","type":"recall","promptText":"приходити / прибувати","response":{"mode":"text","scope":"phrase","accepted":["kommen (kommt) · ist gekommen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-learn:konnen-kann-hat-gekonnt:t7oium:recall:1900y9m": {"word":"können (kann) · hat gekonnt","translation":"могти / вміти","category":"VERB FORMS · KÖNNEN","example":"Als Kind habe ich das noch nicht gekonnt.","exampleTranslation":"У дитинстві я ще не вмів / не вміла цього.","auxiliary":{"verb":"haben","form":"habe"},"id":"past-verbs-learn:konnen-kann-hat-gekonnt:t7oium:recall:1900y9m","targetId":"past-verbs-learn:konnen-kann-hat-gekonnt:t7oium","type":"recall","promptText":"могти / вміти","response":{"mode":"text","scope":"phrase","accepted":["können (kann) · hat gekonnt"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-a1-lesen-learn": shared_1,
  "past-verbs-a1-moegen-learn": shared_3,
  "past-verbs-a1-muessen-learn": shared_5,
  "past-verbs-a1-nehmen-learn": shared_7,
  "past-verbs-a1-rufen-learn": shared_9,
  "past-verbs-a1-schlafen-learn": shared_11,
  "past-verbs-a1-schreiben-learn": shared_13,
  "past-verbs-a1-schwimmen-learn": shared_15,
  "past-verbs-a1-sehen-learn": shared_17,
  "past-verbs-a1-sein-learn": shared_19,
  "past-verbs-a1-singen-learn": shared_21,
  "past-verbs-a1-sollen-learn": shared_23,
  "past-verbs-a1-sprechen-learn": shared_25,
  "past-verbs-a1-stehen-learn": shared_27,
  "past-verbs-a1-treffen-learn": shared_29,
  "past-verbs-a1-trinken-learn": shared_31,
  "past-verbs-a1-tun-learn": shared_33,
  "past-verbs-a1-wissen-learn": shared_35,
  "past-verbs-a1-wollen-learn": shared_37,
  "past-verbs-practice:hat-begonnen:12pi2pc:cloze:1e23vng": {"word":"beginnen (beginnt)","translation":"починати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von beginnen.","example":"Der Kurs hat um neun Uhr begonnen.","exampleTranslation":"Курс почався о дев'ятій годині.","answer":"hat begonnen","answerTranslation":"hat begonnen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-practice:hat-begonnen:12pi2pc:cloze:1e23vng","targetId":"past-verbs-practice:hat-begonnen:12pi2pc","type":"cloze","explanation":"Beginnen утворює Perfekt з haben. Partizip II begonnen не має ge-, бо префікс be- ненаголошений; голосна i → o і закінчення -en.","promptText":"Schreibe Perfekt von beginnen.","response":{"mode":"text","scope":"word","accepted":["hat begonnen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:ist-geblieben:1igr0h6:cloze:1sztrrc": {"word":"bleiben (bleibt)","translation":"залишатися","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von bleiben.","example":"Ich bin zu Hause geblieben.","exampleTranslation":"Я залишився вдома.","answer":"ist geblieben","answerTranslation":"ist geblieben","practiceType":"cloze","auxiliary":{"verb":"sein","form":"bin"},"id":"past-verbs-practice:ist-geblieben:1igr0h6:cloze:1sztrrc","targetId":"past-verbs-practice:ist-geblieben:1igr0h6","type":"cloze","explanation":"Bleiben утворює Perfekt із sein, хоча не означає руху: ist geblieben. Partizip II: ge- + blieb- + -en, ei → ie.","promptText":"Schreibe Perfekt von bleiben.","response":{"mode":"text","scope":"word","accepted":["ist geblieben"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gebracht:1u73irf:cloze:i6b0nm": {"word":"bringen (bringt)","translation":"приносити","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von bringen.","example":"Sie hat Blumen gebracht.","exampleTranslation":"Вона принесла квіти.","answer":"hat gebracht","answerTranslation":"hat gebracht","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-practice:hat-gebracht:1u73irf:cloze:i6b0nm","targetId":"past-verbs-practice:hat-gebracht:1u73irf","type":"cloze","explanation":"Bringen — змішане дієслово: основа змінюється на brach- і отримує ge-…-t, gebracht, а не gebringt. Perfekt — з haben.","promptText":"Schreibe Perfekt von bringen.","response":{"mode":"text","scope":"word","accepted":["hat gebracht"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gedacht:7igiat:cloze:ariiny": {"word":"denken (denkt)","translation":"думати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von denken.","example":"Ich habe an dich gedacht.","exampleTranslation":"Я думав про тебе.","answer":"hat gedacht","answerTranslation":"hat gedacht","practiceType":"cloze","auxiliary":{"verb":"haben","form":"habe"},"id":"past-verbs-practice:hat-gedacht:7igiat:cloze:ariiny","targetId":"past-verbs-practice:hat-gedacht:7igiat","type":"cloze","explanation":"Denken — змішане дієслово: основа змінюється на dach- і отримує ge-…-t, gedacht, а не gedenkt. Perfekt — з haben.","promptText":"Schreibe Perfekt von denken.","response":{"mode":"text","scope":"word","accepted":["hat gedacht"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gedurft:po2srh:cloze:1cm2898": {"word":"dürfen (darf)","translation":"мати дозвіл","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von dürfen.","example":"Wir haben das früher nicht gedurft.","exampleTranslation":"Раніше нам не дозволяли цього.","answer":"hat gedurft","answerTranslation":"hat gedurft","practiceType":"cloze","auxiliary":{"verb":"haben","form":"haben"},"id":"past-verbs-practice:hat-gedurft:po2srh:cloze:1cm2898","targetId":"past-verbs-practice:hat-gedurft:po2srh","type":"cloze","explanation":"Модальне dürfen як самостійне дієслово має Partizip II gedurft: ge- + -t, без Umlaut ü. Perfekt — з haben.","promptText":"Schreibe Perfekt von dürfen.","response":{"mode":"text","scope":"word","accepted":["hat gedurft"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gegessen:ty0r1c:cloze:1qdjjmg": {"word":"essen (isst)","translation":"їсти","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von essen.","example":"Er hat ein Brot gegessen.","exampleTranslation":"Він з'їв хліб.","answer":"hat gegessen","answerTranslation":"hat gegessen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-practice:hat-gegessen:ty0r1c:cloze:1qdjjmg","targetId":"past-verbs-practice:hat-gegessen:ty0r1c","type":"cloze","explanation":"Essen утворює Perfekt з haben. Partizip II нерегулярний, з додатковим -g-: gegessen, а не geesst.","promptText":"Schreibe Perfekt von essen.","response":{"mode":"text","scope":"word","accepted":["hat gegessen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:ist-gefahren:4beqjh:cloze:xyj4ku": {"word":"fahren (fährt)","translation":"їхати / керувати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von fahren.","example":"Sie ist mit dem Zug gefahren.","exampleTranslation":"Вона їхала потягом.","answer":"ist gefahren","answerTranslation":"ist gefahren","practiceType":"cloze","auxiliary":{"verb":"sein","form":"ist"},"id":"past-verbs-practice:ist-gefahren:4beqjh:cloze:xyj4ku","targetId":"past-verbs-practice:ist-gefahren:4beqjh","type":"cloze","explanation":"Fahren означає рух, тому Perfekt із sein: ist gefahren. Partizip II: ge- + fahr- + -en, без Umlaut.","promptText":"Schreibe Perfekt von fahren.","response":{"mode":"text","scope":"word","accepted":["ist gefahren"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gefangen:1b7bfcw:cloze:imqzfg": {"word":"fangen (fängt)","translation":"ловити","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von fangen.","example":"Das Kind hat den Ball gefangen.","exampleTranslation":"Дитина зловила м'яч.","answer":"hat gefangen","answerTranslation":"hat gefangen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-practice:hat-gefangen:1b7bfcw:cloze:imqzfg","targetId":"past-verbs-practice:hat-gefangen:1b7bfcw","type":"cloze","explanation":"Fangen не означає руху, тому Perfekt з haben. Partizip II gefangen: ge- + -en, голосна a не змінюється.","promptText":"Schreibe Perfekt von fangen.","response":{"mode":"text","scope":"word","accepted":["hat gefangen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gefunden:1ggt7re:cloze:6fvoqw": {"word":"finden (findet)","translation":"знаходити","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von finden.","example":"Ich habe meinen Schlüssel gefunden.","exampleTranslation":"Я знайшов свій ключ.","answer":"hat gefunden","answerTranslation":"hat gefunden","practiceType":"cloze","auxiliary":{"verb":"haben","form":"habe"},"id":"past-verbs-practice:hat-gefunden:1ggt7re:cloze:6fvoqw","targetId":"past-verbs-practice:hat-gefunden:1ggt7re","type":"cloze","explanation":"Finden утворює Perfekt з haben. Partizip II сильного дієслова: голосна i → u і закінчення -en, gefunden.","promptText":"Schreibe Perfekt von finden.","response":{"mode":"text","scope":"word","accepted":["hat gefunden"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:ist-geflogen:m3e0m0:cloze:49bvh9": {"word":"fliegen (fliegt)","translation":"літати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von fliegen.","example":"Wir sind nach Berlin geflogen.","exampleTranslation":"Ми полетіли до Берліна.","answer":"ist geflogen","answerTranslation":"ist geflogen","practiceType":"cloze","auxiliary":{"verb":"sein","form":"sind"},"id":"past-verbs-practice:ist-geflogen:m3e0m0:cloze:49bvh9","targetId":"past-verbs-practice:ist-geflogen:m3e0m0","type":"cloze","explanation":"Fliegen означає рух, тому Perfekt із sein: ist geflogen. Partizip II: голосна ie → o і закінчення -en.","promptText":"Schreibe Perfekt von fliegen.","response":{"mode":"text","scope":"word","accepted":["ist geflogen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gegeben:1hhyk1b:cloze:9xjjjq": {"word":"geben (gibt)","translation":"давати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von geben.","example":"Er hat mir ein Buch gegeben.","exampleTranslation":"Він дав мені книжку.","answer":"hat gegeben","answerTranslation":"hat gegeben","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-practice:hat-gegeben:1hhyk1b:cloze:9xjjjq","targetId":"past-verbs-practice:hat-gegeben:1hhyk1b","type":"cloze","explanation":"Geben утворює Perfekt з haben. Partizip II: ge- + geb- + -en = gegeben, голосна не змінюється, а не gegebt.","promptText":"Schreibe Perfekt von geben.","response":{"mode":"text","scope":"word","accepted":["hat gegeben"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:ist-gegangen:xdsi7s:cloze:rhux9a": {"word":"gehen (geht)","translation":"йти","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von gehen.","example":"Sie ist nach Hause gegangen.","exampleTranslation":"Вона пішла додому.","answer":"ist gegangen","answerTranslation":"ist gegangen","practiceType":"cloze","auxiliary":{"verb":"sein","form":"ist"},"id":"past-verbs-practice:ist-gegangen:xdsi7s:cloze:rhux9a","targetId":"past-verbs-practice:ist-gegangen:xdsi7s","type":"cloze","explanation":"Gehen означає рух, тому Perfekt із sein: ist gegangen. Partizip II нерегулярний: основа gang- + -en, а не gegeht.","promptText":"Schreibe Perfekt von gehen.","response":{"mode":"text","scope":"word","accepted":["ist gegangen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hatte-hat-gehabt:365jka:cloze:19mkq14": {"word":"haben (hat)","translation":"мати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Präteritum und Perfekt von haben.","example":"Wir haben viel Zeit gehabt.","exampleTranslation":"У нас було багато часу.","answer":"hatte / hat gehabt","answerTranslation":"hatte / hat gehabt","practiceType":"cloze","auxiliary":{"verb":"haben","form":"haben"},"id":"past-verbs-practice:hatte-hat-gehabt:365jka:cloze:19mkq14","targetId":"past-verbs-practice:hatte-hat-gehabt:365jka","type":"cloze","explanation":"Präteritum від haben — hatte (ha- + -tte, не habte). Perfekt — hat gehabt: haben як допоміжне дієслово і Partizip II ge-hab-t.","promptText":"Schreibe Präteritum und Perfekt von haben.","response":{"mode":"text","scope":"word","accepted":["hatte / hat gehabt"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gehei-en:1vjfptf:cloze:1iqvlev": {"word":"heißen (heißt)","translation":"називатися","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von heißen.","example":"Die Straße hat früher anders geheißen.","exampleTranslation":"Раніше вулиця називалася інакше.","answer":"hat geheißen","answerTranslation":"hat geheißen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-practice:hat-gehei-en:1vjfptf:cloze:1iqvlev","targetId":"past-verbs-practice:hat-gehei-en:1vjfptf","type":"cloze","explanation":"Heißen утворює Perfekt з haben. Partizip II сильного дієслова: ge- + heiß- + -en = geheißen, а не geheißt.","promptText":"Schreibe Perfekt von heißen.","response":{"mode":"text","scope":"word","accepted":["hat geheißen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-geholfen:dt1cq1:cloze:1ktdz4c": {"word":"helfen (hilft)","translation":"допомагати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von helfen.","example":"Meine Freundin hat mir geholfen.","exampleTranslation":"Моя подруга допомогла мені.","answer":"hat geholfen","answerTranslation":"hat geholfen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"},"id":"past-verbs-practice:hat-geholfen:dt1cq1:cloze:1ktdz4c","targetId":"past-verbs-practice:hat-geholfen:dt1cq1","type":"cloze","explanation":"Helfen утворює Perfekt з haben. Partizip II сильного дієслова: голосна e → o і закінчення -en, geholfen, а не geholft.","promptText":"Schreibe Perfekt von helfen.","response":{"mode":"text","scope":"word","accepted":["hat geholfen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gekannt:16qhew0:cloze:3l97cj": {"word":"kennen (kennt)","translation":"знати / бути знайомим","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von kennen.","example":"Ich habe ihn lange gekannt.","exampleTranslation":"Я давно його знав.","answer":"hat gekannt","answerTranslation":"hat gekannt","practiceType":"cloze","auxiliary":{"verb":"haben","form":"habe"},"id":"past-verbs-practice:hat-gekannt:16qhew0:cloze:3l97cj","targetId":"past-verbs-practice:hat-gekannt:16qhew0","type":"cloze","explanation":"Kennen — змішане дієслово: голосна e → a і ge-…-t, gekannt, а не gekennt. Perfekt — з haben.","promptText":"Schreibe Perfekt von kennen.","response":{"mode":"text","scope":"word","accepted":["hat gekannt"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:ist-gekommen:1eb72l0:cloze:4hza9k": {"word":"kommen (kommt)","translation":"приходити / прибувати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von kommen.","example":"Der Bus ist spät gekommen.","exampleTranslation":"Автобус прибув пізно.","answer":"ist gekommen","answerTranslation":"ist gekommen","practiceType":"cloze","auxiliary":{"verb":"sein","form":"ist"},"id":"past-verbs-practice:ist-gekommen:1eb72l0:cloze:4hza9k","targetId":"past-verbs-practice:ist-gekommen:1eb72l0","type":"cloze","explanation":"Kommen означає рух, тому Perfekt із sein: ist gekommen. Partizip II: ge- + komm- + -en, а не gekommt.","promptText":"Schreibe Perfekt von kommen.","response":{"mode":"text","scope":"word","accepted":["ist gekommen"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-practice:hat-gekonnt:1uj3jzb:cloze:1pk9d3x": {"word":"können (kann)","translation":"могти / вміти","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von können.","example":"Als Kind habe ich das noch nicht gekonnt.","exampleTranslation":"У дитинстві я ще не вмів / не вміла цього.","answer":"hat gekonnt","answerTranslation":"hat gekonnt","practiceType":"cloze","auxiliary":{"verb":"haben","form":"habe"},"id":"past-verbs-practice:hat-gekonnt:1uj3jzb:cloze:1pk9d3x","targetId":"past-verbs-practice:hat-gekonnt:1uj3jzb","type":"cloze","explanation":"Модальне können як самостійне дієслово має Partizip II gekonnt: ge- + -t, без Umlaut ö. Perfekt — з haben.","promptText":"Schreibe Perfekt von können.","response":{"mode":"text","scope":"word","accepted":["hat gekonnt"],"caseSensitive":false,"punctuationSensitive":false}},
  "past-verbs-a1-lesen-practice": shared_39,
  "past-verbs-a1-moegen-practice": shared_41,
  "past-verbs-a1-muessen-practice": shared_43,
  "past-verbs-a1-nehmen-practice": shared_45,
  "past-verbs-a1-rufen-practice": shared_47,
  "past-verbs-a1-schlafen-practice": shared_49,
  "past-verbs-a1-schreiben-practice": shared_51,
  "past-verbs-a1-schwimmen-practice": shared_53,
  "past-verbs-a1-sehen-practice": shared_55,
  "past-verbs-a1-sein-practice": shared_57,
  "past-verbs-a1-singen-practice": shared_59,
  "past-verbs-a1-sollen-practice": shared_61,
  "past-verbs-a1-sprechen-practice": shared_63,
  "past-verbs-a1-stehen-practice": shared_65,
  "past-verbs-a1-treffen-practice": shared_67,
  "past-verbs-a1-trinken-practice": shared_69,
  "past-verbs-a1-tun-practice": shared_71,
  "past-verbs-a1-wissen-practice": shared_73,
  "past-verbs-a1-wollen-practice": shared_75,
};

const cards = [
  {"word":"beginnen (beginnt) · hat begonnen","translation":"починати","category":"VERB FORMS · BEGINNEN","example":"Der Kurs hat um neun Uhr begonnen.","exampleTranslation":"Курс почався о дев'ятій годині.","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"bleiben (bleibt) · ist geblieben","translation":"залишатися","category":"VERB FORMS · BLEIBEN","example":"Ich bin zu Hause geblieben.","exampleTranslation":"Я залишився вдома.","auxiliary":{"verb":"sein","form":"bin"}},
  {"word":"bringen (bringt) · hat gebracht","translation":"приносити","category":"VERB FORMS · BRINGEN","example":"Sie hat Blumen gebracht.","exampleTranslation":"Вона принесла квіти.","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"denken (denkt) · hat gedacht","translation":"думати","category":"VERB FORMS · DENKEN","example":"Ich habe an dich gedacht.","exampleTranslation":"Я думав про тебе.","auxiliary":{"verb":"haben","form":"habe"}},
  {"word":"dürfen (darf) · hat gedurft","translation":"мати дозвіл","category":"VERB FORMS · DÜRFEN","example":"Wir haben das früher nicht gedurft.","exampleTranslation":"Раніше нам не дозволяли цього.","auxiliary":{"verb":"haben","form":"haben"}},
  {"word":"essen (isst) · hat gegessen","translation":"їсти","category":"VERB FORMS · ESSEN","example":"Er hat ein Brot gegessen.","exampleTranslation":"Він з'їв хліб.","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"fahren (fährt) · ist gefahren","translation":"їхати / керувати","category":"VERB FORMS · FAHREN","example":"Sie ist mit dem Zug gefahren.","exampleTranslation":"Вона їхала потягом.","auxiliary":{"verb":"sein","form":"ist"}},
  {"word":"fangen (fängt) · hat gefangen","translation":"ловити","category":"VERB FORMS · FANGEN","example":"Das Kind hat den Ball gefangen.","exampleTranslation":"Дитина зловила м'яч.","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"finden (findet) · hat gefunden","translation":"знаходити","category":"VERB FORMS · FINDEN","example":"Ich habe meinen Schlüssel gefunden.","exampleTranslation":"Я знайшов свій ключ.","auxiliary":{"verb":"haben","form":"habe"}},
  {"word":"fliegen (fliegt) · ist geflogen","translation":"літати","category":"VERB FORMS · FLIEGEN","example":"Wir sind nach Berlin geflogen.","exampleTranslation":"Ми полетіли до Берліна.","auxiliary":{"verb":"sein","form":"sind"}},
  {"word":"geben (gibt) · hat gegeben","translation":"давати","category":"VERB FORMS · GEBEN","example":"Er hat mir ein Buch gegeben.","exampleTranslation":"Він дав мені книжку.","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"gehen (geht) · ist gegangen","translation":"йти","category":"VERB FORMS · GEHEN","example":"Sie ist nach Hause gegangen.","exampleTranslation":"Вона пішла додому.","auxiliary":{"verb":"sein","form":"ist"}},
  {"word":"haben (hat) · hatte · hat gehabt","translation":"мати","category":"VERB FORMS · HABEN","example":"Wir haben viel Zeit gehabt.","exampleTranslation":"У нас було багато часу.","auxiliary":{"verb":"haben","form":"haben"}},
  {"word":"heißen (heißt) · hat geheißen","translation":"називатися","category":"VERB FORMS · HEISSEN","example":"Die Straße hat früher anders geheißen.","exampleTranslation":"Раніше вулиця називалася інакше.","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"helfen (hilft) · hat geholfen","translation":"допомагати","category":"VERB FORMS · HELFEN","example":"Meine Freundin hat mir geholfen.","exampleTranslation":"Моя подруга допомогла мені.","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"kennen (kennt) · hat gekannt","translation":"знати / бути знайомим","category":"VERB FORMS · KENNEN","example":"Ich habe ihn lange gekannt.","exampleTranslation":"Я давно його знав.","auxiliary":{"verb":"haben","form":"habe"}},
  {"word":"kommen (kommt) · ist gekommen","translation":"приходити / прибувати","category":"VERB FORMS · KOMMEN","example":"Der Bus ist spät gekommen.","exampleTranslation":"Автобус прибув пізно.","auxiliary":{"verb":"sein","form":"ist"}},
  {"word":"können (kann) · hat gekonnt","translation":"могти / вміти","category":"VERB FORMS · KÖNNEN","example":"Als Kind habe ich das noch nicht gekonnt.","exampleTranslation":"У дитинстві я ще не вмів / не вміла цього.","auxiliary":{"verb":"haben","form":"habe"}},
  shared_1,
  shared_3,
  shared_5,
  shared_7,
  shared_9,
  shared_11,
  shared_13,
  shared_15,
  shared_17,
  shared_19,
  shared_21,
  shared_23,
  shared_25,
  shared_27,
  shared_29,
  shared_31,
  shared_33,
  shared_35,
  shared_37,
  {"word":"beginnen (beginnt)","translation":"починати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von beginnen.","example":"Der Kurs hat um neun Uhr begonnen.","exampleTranslation":"Курс почався о дев'ятій годині.","answer":"hat begonnen","answerTranslation":"hat begonnen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"bleiben (bleibt)","translation":"залишатися","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von bleiben.","example":"Ich bin zu Hause geblieben.","exampleTranslation":"Я залишився вдома.","answer":"ist geblieben","answerTranslation":"ist geblieben","practiceType":"cloze","auxiliary":{"verb":"sein","form":"bin"}},
  {"word":"bringen (bringt)","translation":"приносити","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von bringen.","example":"Sie hat Blumen gebracht.","exampleTranslation":"Вона принесла квіти.","answer":"hat gebracht","answerTranslation":"hat gebracht","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"denken (denkt)","translation":"думати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von denken.","example":"Ich habe an dich gedacht.","exampleTranslation":"Я думав про тебе.","answer":"hat gedacht","answerTranslation":"hat gedacht","practiceType":"cloze","auxiliary":{"verb":"haben","form":"habe"}},
  {"word":"dürfen (darf)","translation":"мати дозвіл","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von dürfen.","example":"Wir haben das früher nicht gedurft.","exampleTranslation":"Раніше нам не дозволяли цього.","answer":"hat gedurft","answerTranslation":"hat gedurft","practiceType":"cloze","auxiliary":{"verb":"haben","form":"haben"}},
  {"word":"essen (isst)","translation":"їсти","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von essen.","example":"Er hat ein Brot gegessen.","exampleTranslation":"Він з'їв хліб.","answer":"hat gegessen","answerTranslation":"hat gegessen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"fahren (fährt)","translation":"їхати / керувати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von fahren.","example":"Sie ist mit dem Zug gefahren.","exampleTranslation":"Вона їхала потягом.","answer":"ist gefahren","answerTranslation":"ist gefahren","practiceType":"cloze","auxiliary":{"verb":"sein","form":"ist"}},
  {"word":"fangen (fängt)","translation":"ловити","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von fangen.","example":"Das Kind hat den Ball gefangen.","exampleTranslation":"Дитина зловила м'яч.","answer":"hat gefangen","answerTranslation":"hat gefangen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"finden (findet)","translation":"знаходити","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von finden.","example":"Ich habe meinen Schlüssel gefunden.","exampleTranslation":"Я знайшов свій ключ.","answer":"hat gefunden","answerTranslation":"hat gefunden","practiceType":"cloze","auxiliary":{"verb":"haben","form":"habe"}},
  {"word":"fliegen (fliegt)","translation":"літати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von fliegen.","example":"Wir sind nach Berlin geflogen.","exampleTranslation":"Ми полетіли до Берліна.","answer":"ist geflogen","answerTranslation":"ist geflogen","practiceType":"cloze","auxiliary":{"verb":"sein","form":"sind"}},
  {"word":"geben (gibt)","translation":"давати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von geben.","example":"Er hat mir ein Buch gegeben.","exampleTranslation":"Він дав мені книжку.","answer":"hat gegeben","answerTranslation":"hat gegeben","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"gehen (geht)","translation":"йти","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von gehen.","example":"Sie ist nach Hause gegangen.","exampleTranslation":"Вона пішла додому.","answer":"ist gegangen","answerTranslation":"ist gegangen","practiceType":"cloze","auxiliary":{"verb":"sein","form":"ist"}},
  {"word":"haben (hat)","translation":"мати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Präteritum und Perfekt von haben.","example":"Wir haben viel Zeit gehabt.","exampleTranslation":"У нас було багато часу.","answer":"hatte / hat gehabt","answerTranslation":"hatte / hat gehabt","practiceType":"cloze","auxiliary":{"verb":"haben","form":"haben"}},
  {"word":"heißen (heißt)","translation":"називатися","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von heißen.","example":"Die Straße hat früher anders geheißen.","exampleTranslation":"Раніше вулиця називалася інакше.","answer":"hat geheißen","answerTranslation":"hat geheißen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"helfen (hilft)","translation":"допомагати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von helfen.","example":"Meine Freundin hat mir geholfen.","exampleTranslation":"Моя подруга допомогла мені.","answer":"hat geholfen","answerTranslation":"hat geholfen","practiceType":"cloze","auxiliary":{"verb":"haben","form":"hat"}},
  {"word":"kennen (kennt)","translation":"знати / бути знайомим","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von kennen.","example":"Ich habe ihn lange gekannt.","exampleTranslation":"Я давно його знав.","answer":"hat gekannt","answerTranslation":"hat gekannt","practiceType":"cloze","auxiliary":{"verb":"haben","form":"habe"}},
  {"word":"kommen (kommt)","translation":"приходити / прибувати","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von kommen.","example":"Der Bus ist spät gekommen.","exampleTranslation":"Автобус прибув пізно.","answer":"ist gekommen","answerTranslation":"ist gekommen","practiceType":"cloze","auxiliary":{"verb":"sein","form":"ist"}},
  {"word":"können (kann)","translation":"могти / вміти","category":"PAST VERB FORMS · RECALL","prompt":"Schreibe Perfekt von können.","example":"Als Kind habe ich das noch nicht gekonnt.","exampleTranslation":"У дитинстві я ще не вмів / не вміла цього.","answer":"hat gekonnt","answerTranslation":"hat gekonnt","practiceType":"cloze","auxiliary":{"verb":"haben","form":"habe"}},
  shared_39,
  shared_41,
  shared_43,
  shared_45,
  shared_47,
  shared_49,
  shared_51,
  shared_53,
  shared_55,
  shared_57,
  shared_59,
  shared_61,
  shared_63,
  shared_65,
  shared_67,
  shared_69,
  shared_71,
  shared_73,
  shared_75
];

export default {
  "title": "Минулий час · A1",
  "label": "Минулий час · A1",
  "badge": "A1",
  "tip": "Use Perfekt for everyday A1 past events; learn Präteritum only for sein and haben.",
  "guide": {
    "title": "Минулий час A1: Perfekt",
    "intro": "На A1 основним минулим часом для розмови є Perfekt. Präteritum потрібен лише для високочастотних haben і sein.",
    "rules": [
      {
        "title": "Perfekt — головна форма A1",
        "detail": "Perfekt складається з haben або sein та Partizip II.",
        "formula": "hat gefunden · ist gegangen"
      },
      {
        "title": "Haben або sein",
        "detail": "Дієслова руху та зміни стану часто утворюють Perfekt із sein; більшість інших дієслів — із haben.",
        "formula": "ist gefahren · hat gearbeitet",
        "visual": {
          "auxiliary": {}
        }
      },
      {
        "title": "Präteritum: лише sein і haben",
        "detail": "Ці дві дуже часті форми вивчайте для розуміння й коротких повідомлень.",
        "formula": "sein → war · haben → hatte"
      }
    ]
  },
  "id": "past-verbs",
  "catalog": {"title":"Минулий час · A1","germanTitle":"Vergangenheit · A1","outcome":"Уживати Perfekt у повсякденному спілкуванні та впізнавати Präteritum дієслів sein і haben.","className":"Морфологія","level":"A1"},
  cards,
  stages: [
    {
      "id": "past-verbs-learn",
      "title": "Вивчення минулого часу · A1",
      "objective": "Вивчіть повсякденний Perfekt. Präteritum потрібен лише для sein і haben.",
      "mode": "learn",
      "chapter": "Минулий час · A1",
      "phase": "Вивчення",
      "progressId": "past-verbs-learn",
      cards: selectCards(cardsByKey, [
        "past-verbs-learn:beginnen-beginnt-hat-begonnen:1b5q3h8:recall:1gi9bpj",
        "past-verbs-learn:bleiben-bleibt-ist-geblieben:1kgaabu:recall:ffatp0",
        "past-verbs-learn:bringen-bringt-hat-gebracht:qqvnsf:recall:cbwsua",
        "past-verbs-learn:denken-denkt-hat-gedacht:19lqi7v:recall:1afmvws",
        "past-verbs-learn:durfen-darf-hat-gedurft:1ll0vlz:recall:bjahpv",
        "past-verbs-learn:essen-isst-hat-gegessen:1widp7c:recall:x6zf3s",
        "past-verbs-learn:fahren-fahrt-ist-gefahren:9vxdh1:recall:1curfrk",
        "past-verbs-learn:fangen-fangt-hat-gefangen:4xh0sk:recall:7pmmfd",
        "past-verbs-learn:finden-findet-hat-gefunden:bce7mg:recall:1dplfpn",
        "past-verbs-learn:fliegen-fliegt-ist-geflogen:ktty61:recall:oz6see",
        "past-verbs-learn:geben-gibt-hat-gegeben:1r2h62r:recall:1s0aci9",
        "past-verbs-learn:gehen-geht-ist-gegangen:2f8342:recall:1euepiz",
        "past-verbs-learn:haben-hat-hatte-hat-gehabt:1c9my2e:recall:ur3juo",
        "past-verbs-learn:hei-en-hei-t-hat-gehei-en:197ttxg:recall:pbslo6",
        "past-verbs-learn:helfen-hilft-hat-geholfen:biyjp5:recall:1m07iu7",
        "past-verbs-learn:kennen-kennt-hat-gekannt:7vc0hb:recall:1mvag5p",
        "past-verbs-learn:kommen-kommt-ist-gekommen:3i7hmi:recall:1kj1w40",
        "past-verbs-learn:konnen-kann-hat-gekonnt:t7oium:recall:1900y9m",
        "past-verbs-a1-lesen-learn",
        "past-verbs-a1-moegen-learn",
        "past-verbs-a1-muessen-learn",
        "past-verbs-a1-nehmen-learn",
        "past-verbs-a1-rufen-learn",
        "past-verbs-a1-schlafen-learn",
        "past-verbs-a1-schreiben-learn",
        "past-verbs-a1-schwimmen-learn",
        "past-verbs-a1-sehen-learn",
        "past-verbs-a1-sein-learn",
        "past-verbs-a1-singen-learn",
        "past-verbs-a1-sollen-learn",
        "past-verbs-a1-sprechen-learn",
        "past-verbs-a1-stehen-learn",
        "past-verbs-a1-treffen-learn",
        "past-verbs-a1-trinken-learn",
        "past-verbs-a1-tun-learn",
        "past-verbs-a1-wissen-learn",
        "past-verbs-a1-wollen-learn"
      ]),
    },
    {
      "id": "past-verbs-practice",
      "title": "Практика минулого часу · A1",
      "objective": "Введіть Perfekt; для sein і haben введіть Präteritum і Perfekt.",
      "mode": "input",
      "chapter": "Минулий час · A1",
      "phase": "Практика",
      "progressId": "past-verbs-practice",
      cards: selectCards(cardsByKey, [
        "past-verbs-practice:hat-begonnen:12pi2pc:cloze:1e23vng",
        "past-verbs-practice:ist-geblieben:1igr0h6:cloze:1sztrrc",
        "past-verbs-practice:hat-gebracht:1u73irf:cloze:i6b0nm",
        "past-verbs-practice:hat-gedacht:7igiat:cloze:ariiny",
        "past-verbs-practice:hat-gedurft:po2srh:cloze:1cm2898",
        "past-verbs-practice:hat-gegessen:ty0r1c:cloze:1qdjjmg",
        "past-verbs-practice:ist-gefahren:4beqjh:cloze:xyj4ku",
        "past-verbs-practice:hat-gefangen:1b7bfcw:cloze:imqzfg",
        "past-verbs-practice:hat-gefunden:1ggt7re:cloze:6fvoqw",
        "past-verbs-practice:ist-geflogen:m3e0m0:cloze:49bvh9",
        "past-verbs-practice:hat-gegeben:1hhyk1b:cloze:9xjjjq",
        "past-verbs-practice:ist-gegangen:xdsi7s:cloze:rhux9a",
        "past-verbs-practice:hatte-hat-gehabt:365jka:cloze:19mkq14",
        "past-verbs-practice:hat-gehei-en:1vjfptf:cloze:1iqvlev",
        "past-verbs-practice:hat-geholfen:dt1cq1:cloze:1ktdz4c",
        "past-verbs-practice:hat-gekannt:16qhew0:cloze:3l97cj",
        "past-verbs-practice:ist-gekommen:1eb72l0:cloze:4hza9k",
        "past-verbs-practice:hat-gekonnt:1uj3jzb:cloze:1pk9d3x",
        "past-verbs-a1-lesen-practice",
        "past-verbs-a1-moegen-practice",
        "past-verbs-a1-muessen-practice",
        "past-verbs-a1-nehmen-practice",
        "past-verbs-a1-rufen-practice",
        "past-verbs-a1-schlafen-practice",
        "past-verbs-a1-schreiben-practice",
        "past-verbs-a1-schwimmen-practice",
        "past-verbs-a1-sehen-practice",
        "past-verbs-a1-sein-practice",
        "past-verbs-a1-singen-practice",
        "past-verbs-a1-sollen-practice",
        "past-verbs-a1-sprechen-practice",
        "past-verbs-a1-stehen-practice",
        "past-verbs-a1-treffen-practice",
        "past-verbs-a1-trinken-practice",
        "past-verbs-a1-tun-practice",
        "past-verbs-a1-wissen-practice",
        "past-verbs-a1-wollen-practice"
      ]),
    },
  ],
};
