import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"word","accepted":["schneller"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"word","accepted":["älter"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"word","accepted":["jünger"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"word","accepted":["größer"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = {"mode":"text","scope":"word","accepted":["kälter"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"mode":"text","scope":"word","accepted":["teurer"],"caseSensitive":false,"punctuationSensitive":false};
const shared_6 = {"mode":"text","scope":"word","accepted":["dunkler"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"mode":"text","scope":"phrase","accepted":["am schnellsten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_8 = {"mode":"text","scope":"phrase","accepted":["am schönsten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = {"mode":"text","scope":"phrase","accepted":["am ältesten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"mode":"text","scope":"phrase","accepted":["am kältesten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = {"mode":"text","scope":"phrase","accepted":["am süßesten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_12 = {"mode":"text","scope":"phrase","accepted":["am wildesten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_13 = {"mode":"text","scope":"phrase","accepted":["am größten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_14 = {"mode":"text","scope":"word","accepted":["besser"],"caseSensitive":false,"punctuationSensitive":false};
const shared_15 = {"mode":"text","scope":"phrase","accepted":["am besten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_16 = {"mode":"text","scope":"word","accepted":["mehr"],"caseSensitive":false,"punctuationSensitive":false};
const shared_17 = {"mode":"text","scope":"phrase","accepted":["am meisten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_18 = {"mode":"text","scope":"word","accepted":["lieber"],"caseSensitive":false,"punctuationSensitive":false};
const shared_19 = {"mode":"text","scope":"phrase","accepted":["am liebsten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_20 = {"mode":"text","scope":"word","accepted":["höher"],"caseSensitive":false,"punctuationSensitive":false};
const shared_21 = {"mode":"text","scope":"phrase","accepted":["am höchsten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_22 = {"mode":"text","scope":"word","accepted":["näher"],"caseSensitive":false,"punctuationSensitive":false};
const shared_23 = {"mode":"text","scope":"phrase","accepted":["am nächsten"],"caseSensitive":false,"punctuationSensitive":false};
const shared_24 = {"mode":"text","scope":"word","accepted":["wie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_25 = {"mode":"text","scope":"word","accepted":["als"],"caseSensitive":false,"punctuationSensitive":false};
const shared_26 = {"mode":"text","scope":"word","accepted":["beste"],"caseSensitive":false,"punctuationSensitive":false};
const shared_27 = {"mode":"text","scope":"word","accepted":["billigste"],"caseSensitive":false,"punctuationSensitive":false};
const shared_28 = {"mode":"text","scope":"word","accepted":["bessere"],"caseSensitive":false,"punctuationSensitive":false};
const shared_29 = {"mode":"text","scope":"word","accepted":["Ältere"],"caseSensitive":false,"punctuationSensitive":false};
const shared_30 = ["komparation-komp-schnell-auto","komparation-komp-schnell-elsa","komparation-komp-schnell-antwort","komparation-komp-alt-bruder","komparation-komp-alt-haus","komparation-komp-alt-stadt","komparation-komp-jung-bruder","komparation-komp-jung-anna","komparation-komp-jung-kollege","komparation-komp-gross-haus","komparation-komp-gross-wohnung","komparation-komp-gross-stadt","komparation-komp-kalt-februar","komparation-komp-kalt-winter","komparation-komp-kalt-heute","komparation-komp-teuer-handy","komparation-komp-teuer-hotel","komparation-komp-teuer-kaffee","komparation-komp-dunkel-zimmer","komparation-komp-dunkel-abend","komparation-komp-dunkel-keller"];
const shared_31 = ["komparation-sup-schnell-gertrud","komparation-sup-schnell-klasse","komparation-sup-schnell-zug","komparation-sup-schoen-herbst","komparation-sup-schoen-blume","komparation-sup-schoen-strand","komparation-sup-alt-max","komparation-sup-alt-kirche","komparation-sup-alt-baum","komparation-sup-kalt-winter","komparation-sup-kalt-januar","komparation-sup-kalt-berge","komparation-sup-suess-birnen","komparation-sup-suess-erdbeeren","komparation-sup-suess-kuchen","komparation-sup-wild-fluss","komparation-sup-wild-hund","komparation-sup-wild-meer","komparation-sup-gross-wohnung","komparation-sup-gross-zimmer","komparation-sup-gross-hund"];
const shared_32 = ["komparation-ausn-besser-film","komparation-ausn-besser-deutsch","komparation-ausn-besser-kuchen","komparation-ausn-besten-restaurant","komparation-ausn-besten-schlafen","komparation-ausn-besten-idee","komparation-ausn-mehr-geld","komparation-ausn-mehr-wissen","komparation-ausn-mehr-zeit","komparation-ausn-meisten-schwester","komparation-ausn-meisten-regen","komparation-ausn-meisten-lesen","komparation-ausn-lieber-theater","komparation-ausn-lieber-kaffee","komparation-ausn-lieber-rad","komparation-ausn-liebsten-kino","komparation-ausn-liebsten-meer","komparation-ausn-liebsten-obst","komparation-ausn-hoeher-gebaeude","komparation-ausn-hoeher-berg","komparation-ausn-hoeher-turm","komparation-ausn-hoechsten-stadt","komparation-ausn-hoechsten-zugspitze","komparation-ausn-hoechsten-preise","komparation-ausn-naeher-bahnhof","komparation-ausn-naeher-markt","komparation-ausn-naeher-buero","komparation-ausn-naechsten-haltestelle","komparation-ausn-naechsten-park","komparation-ausn-naechsten-apotheke"];
const shared_33 = ["komparation-wie-gut","komparation-wie-freundlich","komparation-wie-warm","komparation-als-schneller","komparation-als-freundlicher","komparation-als-staerker","komparation-attr-beste-moeglichkeit","komparation-attr-beste-idee","komparation-attr-beste-loesung","komparation-attr-billigste-gemuese","komparation-attr-billigste-ticket","komparation-attr-billigste-obst","komparation-attr-bessere-heizung","komparation-attr-bessere-loesung","komparation-attr-bessere-bremse","komparation-attr-aeltere-autos","komparation-attr-aeltere-geraete","komparation-attr-aeltere-haeuser"];
const shared_34 = ["komparation-sent-auto","komparation-sent-bruder","komparation-sent-kaffee","komparation-sent-park","komparation-sent-winter","komparation-sent-sommer-spanien","komparation-sent-kuchen","komparation-sent-kaffee-tee","komparation-sent-auto-motorrad","komparation-sent-haltestelle","komparation-sent-gebaeude","komparation-sent-tage","komparation-sent-wie-gut","komparation-sent-wie-schnell","komparation-sent-wie-teuer","komparation-sent-elsa-gertrud","komparation-sent-anna-maria","komparation-sent-juli-august"];

const cards = [
  {"id":"komparation-komp-schnell-auto","targetId":"komparation-komp-schnell","type":"cloze","word":"schneller","translation":"Моє авто швидше, ніж твоє авто.","promptText":"Mein Auto ist ___ als dein Auto.","support":"Початкова форма: schnell · утвори Komparativ.","example":"Mein Auto ist schneller als dein Auto.","exampleTranslation":"Моє авто швидше, ніж твоє авто.","explanation":"Регулярний Komparativ: до основи schnell додаємо закінчення -er → schneller.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_0},
  {"id":"komparation-komp-schnell-elsa","targetId":"komparation-komp-schnell","type":"cloze","word":"schneller","translation":"Ельза бігає швидше, ніж Руді.","promptText":"Elsa läuft ___ als Rudi.","support":"Початкова форма: schnell · утвори Komparativ.","example":"Elsa läuft schneller als Rudi.","exampleTranslation":"Ельза бігає швидше, ніж Руді.","explanation":"Регулярний Komparativ: до основи schnell додаємо закінчення -er → schneller.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_0},
  {"id":"komparation-komp-schnell-antwort","targetId":"komparation-komp-schnell","type":"cloze","word":"schneller","translation":"Твоя відповідь була швидшою, ніж моя.","promptText":"Deine Antwort war ___ als meine.","support":"Початкова форма: schnell · утвори Komparativ.","example":"Deine Antwort war schneller als meine.","exampleTranslation":"Твоя відповідь була швидшою, ніж моя.","explanation":"Регулярний Komparativ: до основи schnell додаємо закінчення -er → schneller.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_0},
  {"id":"komparation-komp-alt-bruder","targetId":"komparation-komp-alt","type":"cloze","word":"älter","translation":"Мій брат старший за мене.","promptText":"Mein Bruder ist ___ als ich.","support":"Початкова форма: alt · утвори Komparativ.","example":"Mein Bruder ist älter als ich.","exampleTranslation":"Мій брат старший за мене.","explanation":"Односкладовий прикметник alt отримує умлаут a → ä і закінчення -er → älter.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_1},
  {"id":"komparation-komp-alt-haus","targetId":"komparation-komp-alt","type":"cloze","word":"älter","translation":"Цей будинок старіший, ніж готель.","promptText":"Dieses Haus ist ___ als das Hotel.","support":"Початкова форма: alt · утвори Komparativ.","example":"Dieses Haus ist älter als das Hotel.","exampleTranslation":"Цей будинок старіший, ніж готель.","explanation":"Односкладовий прикметник alt отримує умлаут a → ä і закінчення -er → älter.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_1},
  {"id":"komparation-komp-alt-stadt","targetId":"komparation-komp-alt","type":"cloze","word":"älter","translation":"Старе місто старіше, ніж новий район.","promptText":"Die Altstadt ist ___ als das neue Viertel.","support":"Початкова форма: alt · утвори Komparativ.","example":"Die Altstadt ist älter als das neue Viertel.","exampleTranslation":"Старе місто старіше, ніж новий район.","explanation":"Односкладовий прикметник alt отримує умлаут a → ä і закінчення -er → älter.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_1},
  {"id":"komparation-komp-jung-bruder","targetId":"komparation-komp-jung","type":"cloze","word":"jünger","translation":"Мій брат молодший за мене.","promptText":"Mein Bruder ist ___ als ich.","support":"Початкова форма: jung · утвори Komparativ.","example":"Mein Bruder ist jünger als ich.","exampleTranslation":"Мій брат молодший за мене.","explanation":"Односкладовий прикметник jung отримує умлаут u → ü і закінчення -er → jünger.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_2},
  {"id":"komparation-komp-jung-anna","targetId":"komparation-komp-jung","type":"cloze","word":"jünger","translation":"Анна молодша за свою сестру.","promptText":"Anna ist ___ als ihre Schwester.","support":"Початкова форма: jung · утвори Komparativ.","example":"Anna ist jünger als ihre Schwester.","exampleTranslation":"Анна молодша за свою сестру.","explanation":"Односкладовий прикметник jung отримує умлаут u → ü і закінчення -er → jünger.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_2},
  {"id":"komparation-komp-jung-kollege","targetId":"komparation-komp-jung","type":"cloze","word":"jünger","translation":"Новий колега молодший за нашого керівника.","promptText":"Der neue Kollege ist ___ als unser Chef.","support":"Початкова форма: jung · утвори Komparativ.","example":"Der neue Kollege ist jünger als unser Chef.","exampleTranslation":"Новий колега молодший за нашого керівника.","explanation":"Односкладовий прикметник jung отримує умлаут u → ü і закінчення -er → jünger.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_2},
  {"id":"komparation-komp-gross-haus","targetId":"komparation-komp-gross","type":"cloze","word":"größer","translation":"Мій будинок більший, ніж твій будинок.","promptText":"Mein Haus ist ___ als dein Haus.","support":"Початкова форма: groß · утвори Komparativ.","example":"Mein Haus ist größer als dein Haus.","exampleTranslation":"Мій будинок більший, ніж твій будинок.","explanation":"Односкладовий прикметник groß отримує умлаут o → ö і закінчення -er → größer.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_3},
  {"id":"komparation-komp-gross-wohnung","targetId":"komparation-komp-gross","type":"cloze","word":"größer","translation":"Моя квартира більша, ніж твоя.","promptText":"Meine Wohnung ist ___ als deine.","support":"Початкова форма: groß · утвори Komparativ.","example":"Meine Wohnung ist größer als deine.","exampleTranslation":"Моя квартира більша, ніж твоя.","explanation":"Односкладовий прикметник groß отримує умлаут o → ö і закінчення -er → größer.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_3},
  {"id":"komparation-komp-gross-stadt","targetId":"komparation-komp-gross","type":"cloze","word":"größer","translation":"Берлін більший, ніж Мюнхен.","promptText":"Berlin ist ___ als München.","support":"Початкова форма: groß · утвори Komparativ.","example":"Berlin ist größer als München.","exampleTranslation":"Берлін більший, ніж Мюнхен.","explanation":"Односкладовий прикметник groß отримує умлаут o → ö і закінчення -er → größer.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_3},
  {"id":"komparation-komp-kalt-februar","targetId":"komparation-komp-kalt","type":"cloze","word":"kälter","translation":"Лютий холодніший, ніж січень.","promptText":"Der Februar ist ___ als der Januar.","support":"Початкова форма: kalt · утвори Komparativ.","example":"Der Februar ist kälter als der Januar.","exampleTranslation":"Лютий холодніший, ніж січень.","explanation":"Односкладовий прикметник kalt отримує умлаут a → ä і закінчення -er → kälter.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_4},
  {"id":"komparation-komp-kalt-winter","targetId":"komparation-komp-kalt","type":"cloze","word":"kälter","translation":"Зима холодніша, ніж осінь.","promptText":"Der Winter ist ___ als der Herbst.","support":"Початкова форма: kalt · утвори Komparativ.","example":"Der Winter ist kälter als der Herbst.","exampleTranslation":"Зима холодніша, ніж осінь.","explanation":"Односкладовий прикметник kalt отримує умлаут a → ä і закінчення -er → kälter.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_4},
  {"id":"komparation-komp-kalt-heute","targetId":"komparation-komp-kalt","type":"cloze","word":"kälter","translation":"Сьогодні холодніше, ніж учора.","promptText":"Heute ist es ___ als gestern.","support":"Початкова форма: kalt · утвори Komparativ.","example":"Heute ist es kälter als gestern.","exampleTranslation":"Сьогодні холодніше, ніж учора.","explanation":"Односкладовий прикметник kalt отримує умлаут a → ä і закінчення -er → kälter.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_4},
  {"id":"komparation-komp-teuer-handy","targetId":"komparation-komp-teuer","type":"cloze","word":"teurer","translation":"Новий телефон дорожчий, ніж старий.","promptText":"Das neue Handy ist ___ als das alte.","support":"Початкова форма: teuer · утвори Komparativ.","example":"Das neue Handy ist teurer als das alte.","exampleTranslation":"Новий телефон дорожчий, ніж старий.","explanation":"Прикметник teuer закінчується на -er, тому в Komparativ випадає -e → teurer.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_5},
  {"id":"komparation-komp-teuer-hotel","targetId":"komparation-komp-teuer","type":"cloze","word":"teurer","translation":"Люксовий готель дорожчий, ніж пансіон.","promptText":"Das Luxushotel ist ___ als die Pension.","support":"Початкова форма: teuer · утвори Komparativ.","example":"Das Luxushotel ist teurer als die Pension.","exampleTranslation":"Люксовий готель дорожчий, ніж пансіон.","explanation":"Прикметник teuer закінчується на -er, тому в Komparativ випадає -e → teurer.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_5},
  {"id":"komparation-komp-teuer-kaffee","targetId":"komparation-komp-teuer","type":"cloze","word":"teurer","translation":"Кава в кав’ярні дорожча, ніж удома.","promptText":"Der Kaffee im Café ist ___ als zu Hause.","support":"Початкова форма: teuer · утвори Komparativ.","example":"Der Kaffee im Café ist teurer als zu Hause.","exampleTranslation":"Кава в кав’ярні дорожча, ніж удома.","explanation":"Прикметник teuer закінчується на -er, тому в Komparativ випадає -e → teurer.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_5},
  {"id":"komparation-komp-dunkel-zimmer","targetId":"komparation-komp-dunkel","type":"cloze","word":"dunkler","translation":"У моїй кімнаті темніше, ніж у твоїй.","promptText":"In meinem Zimmer ist es ___ als in deinem.","support":"Початкова форма: dunkel · утвори Komparativ.","example":"In meinem Zimmer ist es dunkler als in deinem.","exampleTranslation":"У моїй кімнаті темніше, ніж у твоїй.","explanation":"Прикметник dunkel закінчується на -el, тому в Komparativ випадає -e → dunkler.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_6},
  {"id":"komparation-komp-dunkel-abend","targetId":"komparation-komp-dunkel","type":"cloze","word":"dunkler","translation":"Узимку стає темніше, ніж улітку.","promptText":"Im Winter wird es ___ als im Sommer.","support":"Початкова форма: dunkel · утвори Komparativ.","example":"Im Winter wird es dunkler als im Sommer.","exampleTranslation":"Узимку стає темніше, ніж улітку.","explanation":"Прикметник dunkel закінчується на -el, тому в Komparativ випадає -e → dunkler.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_6},
  {"id":"komparation-komp-dunkel-keller","targetId":"komparation-komp-dunkel","type":"cloze","word":"dunkler","translation":"У підвалі темніше, ніж у коридорі.","promptText":"Im Keller ist es ___ als im Flur.","support":"Початкова форма: dunkel · утвори Komparativ.","example":"Im Keller ist es dunkler als im Flur.","exampleTranslation":"У підвалі темніше, ніж у коридорі.","explanation":"Прикметник dunkel закінчується на -el, тому в Komparativ випадає -e → dunkler.","category":"KOMPARATION · KOMPARATIV","practiceVariants":false,"response":shared_6},
  {"id":"komparation-sup-schnell-gertrud","targetId":"komparation-sup-schnell","type":"cloze","word":"am schnellsten","translation":"Ельза бігає швидко, але Гертруд бігає найшвидше.","promptText":"Elsa läuft schnell, aber Gertrud läuft ___.","support":"Початкова форма: schnell · утвори Superlativ із am.","example":"Elsa läuft schnell, aber Gertrud läuft am schnellsten.","exampleTranslation":"Ельза бігає швидко, але Гертруд бігає найшвидше.","explanation":"Регулярний Superlativ із am: am + основа schnell + -sten → am schnellsten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_7},
  {"id":"komparation-sup-schnell-klasse","targetId":"komparation-sup-schnell","type":"cloze","word":"am schnellsten","translation":"Хто бігає найшвидше у твоєму класі?","promptText":"Wer läuft ___ in deiner Klasse?","support":"Початкова форма: schnell · утвори Superlativ із am.","example":"Wer läuft am schnellsten in deiner Klasse?","exampleTranslation":"Хто бігає найшвидше у твоєму класі?","explanation":"Регулярний Superlativ із am: am + основа schnell + -sten → am schnellsten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_7},
  {"id":"komparation-sup-schnell-zug","targetId":"komparation-sup-schnell","type":"cloze","word":"am schnellsten","translation":"Потягом прибуваєш найшвидше.","promptText":"Mit dem Zug kommt man ___ an.","support":"Початкова форма: schnell · утвори Superlativ із am.","example":"Mit dem Zug kommt man am schnellsten an.","exampleTranslation":"Потягом прибуваєш найшвидше.","explanation":"Регулярний Superlativ із am: am + основа schnell + -sten → am schnellsten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_7},
  {"id":"komparation-sup-schoen-herbst","targetId":"komparation-sup-schoen","type":"cloze","word":"am schönsten","translation":"Восени в нас найкрасивіше.","promptText":"Im Herbst ist es bei uns ___.","support":"Початкова форма: schön · утвори Superlativ із am.","example":"Im Herbst ist es bei uns am schönsten.","exampleTranslation":"Восени в нас найкрасивіше.","explanation":"Регулярний Superlativ із am: am + основа schön + -sten → am schönsten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_8},
  {"id":"komparation-sup-schoen-blume","targetId":"komparation-sup-schoen","type":"cloze","word":"am schönsten","translation":"Ця квітка найкрасивіша в усьому саду.","promptText":"Diese Blume ist ___ im ganzen Garten.","support":"Початкова форма: schön · утвори Superlativ із am.","example":"Diese Blume ist am schönsten im ganzen Garten.","exampleTranslation":"Ця квітка найкрасивіша в усьому саду.","explanation":"Регулярний Superlativ із am: am + основа schön + -sten → am schönsten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_8},
  {"id":"komparation-sup-schoen-strand","targetId":"komparation-sup-schoen","type":"cloze","word":"am schönsten","translation":"На морі захід сонця найкрасивіший.","promptText":"Am Meer ist der Sonnenuntergang ___.","support":"Початкова форма: schön · утвори Superlativ із am.","example":"Am Meer ist der Sonnenuntergang am schönsten.","exampleTranslation":"На морі захід сонця найкрасивіший.","explanation":"Регулярний Superlativ із am: am + основа schön + -sten → am schönsten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_8},
  {"id":"komparation-sup-alt-max","targetId":"komparation-sup-alt","type":"cloze","word":"am ältesten","translation":"Макс найстарший у класі.","promptText":"Max ist ___ in der Klasse.","support":"Початкова форма: alt · утвори Superlativ із am.","example":"Max ist am ältesten in der Klasse.","exampleTranslation":"Макс найстарший у класі.","explanation":"Alt отримує умлаут a → ä, а після -t додається -e- перед -sten → am ältesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_9},
  {"id":"komparation-sup-alt-kirche","targetId":"komparation-sup-alt","type":"cloze","word":"am ältesten","translation":"Ця церква найстаріша в нашому місті.","promptText":"Diese Kirche ist ___ in unserer Stadt.","support":"Початкова форма: alt · утвори Superlativ із am.","example":"Diese Kirche ist am ältesten in unserer Stadt.","exampleTranslation":"Ця церква найстаріша в нашому місті.","explanation":"Alt отримує умлаут a → ä, а після -t додається -e- перед -sten → am ältesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_9},
  {"id":"komparation-sup-alt-baum","targetId":"komparation-sup-alt","type":"cloze","word":"am ältesten","translation":"Дуб у парку найстаріший.","promptText":"Die Eiche im Park ist ___.","support":"Початкова форма: alt · утвори Superlativ із am.","example":"Die Eiche im Park ist am ältesten.","exampleTranslation":"Дуб у парку найстаріший.","explanation":"Alt отримує умлаут a → ä, а після -t додається -e- перед -sten → am ältesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_9},
  {"id":"komparation-sup-kalt-winter","targetId":"komparation-sup-kalt","type":"cloze","word":"am kältesten","translation":"Узимку найхолодніше.","promptText":"Im Winter ist es ___.","support":"Початкова форма: kalt · утвори Superlativ із am.","example":"Im Winter ist es am kältesten.","exampleTranslation":"Узимку найхолодніше.","explanation":"Kalt отримує умлаут a → ä, а після -t додається -e- перед -sten → am kältesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_10},
  {"id":"komparation-sup-kalt-januar","targetId":"komparation-sup-kalt","type":"cloze","word":"am kältesten","translation":"Цього року в січні було найхолодніше.","promptText":"In diesem Jahr war es im Januar ___.","support":"Початкова форма: kalt · утвори Superlativ із am.","example":"In diesem Jahr war es im Januar am kältesten.","exampleTranslation":"Цього року в січні було найхолодніше.","explanation":"Kalt отримує умлаут a → ä, а після -t додається -e- перед -sten → am kältesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_10},
  {"id":"komparation-sup-kalt-berge","targetId":"komparation-sup-kalt","type":"cloze","word":"am kältesten","translation":"Угорі в горах найхолодніше.","promptText":"Oben in den Bergen ist es ___.","support":"Початкова форма: kalt · утвори Superlativ із am.","example":"Oben in den Bergen ist es am kältesten.","exampleTranslation":"Угорі в горах найхолодніше.","explanation":"Kalt отримує умлаут a → ä, а після -t додається -e- перед -sten → am kältesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_10},
  {"id":"komparation-sup-suess-birnen","targetId":"komparation-sup-suess","type":"cloze","word":"am süßesten","translation":"Червоні яблука солодкі, але груші найсолодші.","promptText":"Die roten Äpfel sind süß, aber die Birnen sind ___.","support":"Початкова форма: süß · утвори Superlativ із am.","example":"Die roten Äpfel sind süß, aber die Birnen sind am süßesten.","exampleTranslation":"Червоні яблука солодкі, але груші найсолодші.","explanation":"Основа süß закінчується на -ß, тому в Superlativ додається -e- → am süßesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_11},
  {"id":"komparation-sup-suess-erdbeeren","targetId":"komparation-sup-suess","type":"cloze","word":"am süßesten","translation":"У червні полуниця найсолодша.","promptText":"Im Juni sind die Erdbeeren ___.","support":"Початкова форма: süß · утвори Superlativ із am.","example":"Im Juni sind die Erdbeeren am süßesten.","exampleTranslation":"У червні полуниця найсолодша.","explanation":"Основа süß закінчується на -ß, тому в Superlativ додається -e- → am süßesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_11},
  {"id":"komparation-sup-suess-kuchen","targetId":"komparation-sup-suess","type":"cloze","word":"am süßesten","translation":"Шоколадний пиріг смакує найсолодше.","promptText":"Der Schokoladenkuchen schmeckt ___.","support":"Початкова форма: süß · утвори Superlativ із am.","example":"Der Schokoladenkuchen schmeckt am süßesten.","exampleTranslation":"Шоколадний пиріг смакує найсолодше.","explanation":"Основа süß закінчується на -ß, тому в Superlativ додається -e- → am süßesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_11},
  {"id":"komparation-sup-wild-fluss","targetId":"komparation-sup-wild","type":"cloze","word":"am wildesten","translation":"Навесні ця річка найбурхливіша.","promptText":"Im Frühling ist dieser Fluss ___.","support":"Початкова форма: wild · утвори Superlativ із am.","example":"Im Frühling ist dieser Fluss am wildesten.","exampleTranslation":"Навесні ця річка найбурхливіша.","explanation":"Основа wild закінчується на -d, тому в Superlativ додається -e- → am wildesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_12},
  {"id":"komparation-sup-wild-hund","targetId":"komparation-sup-wild","type":"cloze","word":"am wildesten","translation":"З усіх цуценят маленьке найжвавіше.","promptText":"Von allen Welpen ist der kleine Hund ___.","support":"Початкова форма: wild · утвори Superlativ із am.","example":"Von allen Welpen ist der kleine Hund am wildesten.","exampleTranslation":"З усіх цуценят маленьке найжвавіше.","explanation":"Основа wild закінчується на -d, тому в Superlativ додається -e- → am wildesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_12},
  {"id":"komparation-sup-wild-meer","targetId":"komparation-sup-wild","type":"cloze","word":"am wildesten","translation":"Під час шторму море найбурхливіше.","promptText":"Bei Sturm ist das Meer ___.","support":"Початкова форма: wild · утвори Superlativ із am.","example":"Bei Sturm ist das Meer am wildesten.","exampleTranslation":"Під час шторму море найбурхливіше.","explanation":"Основа wild закінчується на -d, тому в Superlativ додається -e- → am wildesten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_12},
  {"id":"komparation-sup-gross-wohnung","targetId":"komparation-sup-gross","type":"cloze","word":"am größten","translation":"Наша нова квартира найбільша.","promptText":"Unsere neue Wohnung ist ___.","support":"Початкова форма: groß · утвори Superlativ із am.","example":"Unsere neue Wohnung ist am größten.","exampleTranslation":"Наша нова квартира найбільша.","explanation":"Виняток: попри -ß наприкінці основи, groß не додає -e- у Superlativ → am größten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_13},
  {"id":"komparation-sup-gross-zimmer","targetId":"komparation-sup-gross","type":"cloze","word":"am größten","translation":"Вітальня найбільша в цьому будинку.","promptText":"Das Wohnzimmer ist ___ in diesem Haus.","support":"Початкова форма: groß · утвори Superlativ із am.","example":"Das Wohnzimmer ist am größten in diesem Haus.","exampleTranslation":"Вітальня найбільша в цьому будинку.","explanation":"Виняток: попри -ß наприкінці основи, groß не додає -e- у Superlativ → am größten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_13},
  {"id":"komparation-sup-gross-hund","targetId":"komparation-sup-gross","type":"cloze","word":"am größten","translation":"Із трьох собак вівчарка найбільша.","promptText":"Von den drei Hunden ist der Schäferhund ___.","support":"Початкова форма: groß · утвори Superlativ із am.","example":"Von den drei Hunden ist der Schäferhund am größten.","exampleTranslation":"Із трьох собак вівчарка найбільша.","explanation":"Виняток: попри -ß наприкінці основи, groß не додає -e- у Superlativ → am größten.","category":"KOMPARATION · SUPERLATIV","practiceVariants":false,"response":shared_13},
  {"id":"komparation-ausn-besser-film","targetId":"komparation-ausn-besser","type":"cloze","word":"besser","translation":"Фільм був кращим, ніж попередній.","promptText":"Der Film war ___ als der letzte.","support":"Початкова форма: gut · утвори Komparativ.","example":"Der Film war besser als der letzte.","exampleTranslation":"Фільм був кращим, ніж попередній.","explanation":"Виняток: Komparativ від gut — besser.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_14},
  {"id":"komparation-ausn-besser-deutsch","targetId":"komparation-ausn-besser","type":"cloze","word":"besser","translation":"Тепер я говорю німецькою краще, ніж моя сестра.","promptText":"Jetzt spreche ich Deutsch ___ als meine Schwester.","support":"Початкова форма: gut · утвори Komparativ.","example":"Jetzt spreche ich Deutsch besser als meine Schwester.","exampleTranslation":"Тепер я говорю німецькою краще, ніж моя сестра.","explanation":"Виняток: Komparativ від gut — besser.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_14},
  {"id":"komparation-ausn-besser-kuchen","targetId":"komparation-ausn-besser","type":"cloze","word":"besser","translation":"Бабусин пиріг смакує краще, ніж мамин пиріг.","promptText":"Omas Kuchen schmeckt ___ als Mamas Kuchen.","support":"Початкова форма: gut · утвори Komparativ.","example":"Omas Kuchen schmeckt besser als Mamas Kuchen.","exampleTranslation":"Бабусин пиріг смакує краще, ніж мамин пиріг.","explanation":"Виняток: Komparativ від gut — besser.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_14},
  {"id":"komparation-ausn-besten-restaurant","targetId":"komparation-ausn-am-besten","type":"cloze","word":"am besten","translation":"Цей ресторан найкращий у місті.","promptText":"Dieses Restaurant ist ___ in der Stadt.","support":"Початкова форма: gut · утвори Superlativ із am.","example":"Dieses Restaurant ist am besten in der Stadt.","exampleTranslation":"Цей ресторан найкращий у місті.","explanation":"Виняток: Superlativ від gut — am besten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_15},
  {"id":"komparation-ausn-besten-schlafen","targetId":"komparation-ausn-am-besten","type":"cloze","word":"am besten","translation":"Улітку я найкраще сплю з відчиненим вікном.","promptText":"Im Sommer schlafe ich ___ bei offenem Fenster.","support":"Початкова форма: gut · утвори Superlativ із am.","example":"Im Sommer schlafe ich am besten bei offenem Fenster.","exampleTranslation":"Улітку я найкраще сплю з відчиненим вікном.","explanation":"Виняток: Superlativ від gut — am besten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_15},
  {"id":"komparation-ausn-besten-idee","targetId":"komparation-ausn-am-besten","type":"cloze","word":"am besten","translation":"Твоя ідея подобається мені найбільше.","promptText":"Deine Idee gefällt mir ___.","support":"Початкова форма: gut · утвори Superlativ із am.","example":"Deine Idee gefällt mir am besten.","exampleTranslation":"Твоя ідея подобається мені найбільше.","explanation":"Виняток: Superlativ від gut — am besten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_15},
  {"id":"komparation-ausn-mehr-geld","targetId":"komparation-ausn-mehr","type":"cloze","word":"mehr","translation":"Мама дала мені більше грошей, ніж тобі.","promptText":"Mutti hat mir ___ Geld als dir gegeben.","support":"Початкова форма: viel · утвори Komparativ.","example":"Mutti hat mir mehr Geld als dir gegeben.","exampleTranslation":"Мама дала мені більше грошей, ніж тобі.","explanation":"Виняток: Komparativ від viel — mehr.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_16},
  {"id":"komparation-ausn-mehr-wissen","targetId":"komparation-ausn-mehr","type":"cloze","word":"mehr","translation":"Мій брат знає більше, ніж я.","promptText":"Mein Bruder weiß ___ als ich.","support":"Початкова форма: viel · утвори Komparativ.","example":"Mein Bruder weiß mehr als ich.","exampleTranslation":"Мій брат знає більше, ніж я.","explanation":"Виняток: Komparativ від viel — mehr.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_16},
  {"id":"komparation-ausn-mehr-zeit","targetId":"komparation-ausn-mehr","type":"cloze","word":"mehr","translation":"У тебе більше часу, ніж у мене.","promptText":"Du hast ___ Zeit als ich.","support":"Початкова форма: viel · утвори Komparativ.","example":"Du hast mehr Zeit als ich.","exampleTranslation":"У тебе більше часу, ніж у мене.","explanation":"Виняток: Komparativ від viel — mehr.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_16},
  {"id":"komparation-ausn-meisten-schwester","targetId":"komparation-ausn-am-meisten","type":"cloze","word":"am meisten","translation":"Мій брат знає багато, але моя сестра знає найбільше.","promptText":"Mein Bruder weiß viel, aber meine Schwester weiß ___.","support":"Початкова форма: viel · утвори Superlativ із am.","example":"Mein Bruder weiß viel, aber meine Schwester weiß am meisten.","exampleTranslation":"Мій брат знає багато, але моя сестра знає найбільше.","explanation":"Виняток: Superlativ від viel — am meisten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_17},
  {"id":"komparation-ausn-meisten-regen","targetId":"komparation-ausn-am-meisten","type":"cloze","word":"am meisten","translation":"У липні тут дощить найбільше.","promptText":"Im Juli regnet es hier ___.","support":"Початкова форма: viel · утвори Superlativ із am.","example":"Im Juli regnet es hier am meisten.","exampleTranslation":"У липні тут дощить найбільше.","explanation":"Виняток: Superlativ від viel — am meisten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_17},
  {"id":"komparation-ausn-meisten-lesen","targetId":"komparation-ausn-am-meisten","type":"cloze","word":"am meisten","translation":"Анна читає найбільше в нашій групі.","promptText":"Anna liest ___ in unserer Gruppe.","support":"Початкова форма: viel · утвори Superlativ із am.","example":"Anna liest am meisten in unserer Gruppe.","exampleTranslation":"Анна читає найбільше в нашій групі.","explanation":"Виняток: Superlativ від viel — am meisten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_17},
  {"id":"komparation-ausn-lieber-theater","targetId":"komparation-ausn-lieber","type":"cloze","word":"lieber","translation":"До театру ми ходимо охочіше, ніж в оперу.","promptText":"Ins Theater gehen wir ___ als in die Oper.","support":"Початкова форма: gern · утвори Komparativ.","example":"Ins Theater gehen wir lieber als in die Oper.","exampleTranslation":"До театру ми ходимо охочіше, ніж в оперу.","explanation":"Виняток: Komparativ від gern — lieber.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_18},
  {"id":"komparation-ausn-lieber-kaffee","targetId":"komparation-ausn-lieber","type":"cloze","word":"lieber","translation":"Я більше люблю пити каву, ніж чай.","promptText":"Ich trinke ___ Kaffee als Tee.","support":"Початкова форма: gern · утвори Komparativ.","example":"Ich trinke lieber Kaffee als Tee.","exampleTranslation":"Я більше люблю пити каву, ніж чай.","explanation":"Виняток: Komparativ від gern — lieber.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_18},
  {"id":"komparation-ausn-lieber-rad","targetId":"komparation-ausn-lieber","type":"cloze","word":"lieber","translation":"На вихідних я охочіше їжджу велосипедом, ніж авто.","promptText":"Am Wochenende fahre ich ___ Rad als Auto.","support":"Початкова форма: gern · утвори Komparativ.","example":"Am Wochenende fahre ich lieber Rad als Auto.","exampleTranslation":"На вихідних я охочіше їжджу велосипедом, ніж авто.","explanation":"Виняток: Komparativ від gern — lieber.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_18},
  {"id":"komparation-ausn-liebsten-kino","targetId":"komparation-ausn-am-liebsten","type":"cloze","word":"am liebsten","translation":"У кіно ми ходимо найохочіше.","promptText":"Ins Kino gehen wir ___.","support":"Початкова форма: gern · утвори Superlativ із am.","example":"Ins Kino gehen wir am liebsten.","exampleTranslation":"У кіно ми ходимо найохочіше.","explanation":"Виняток: Superlativ від gern — am liebsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_19},
  {"id":"komparation-ausn-liebsten-meer","targetId":"komparation-ausn-am-liebsten","type":"cloze","word":"am liebsten","translation":"У відпустці я найбільше люблю плавати в морі.","promptText":"Im Urlaub schwimme ich ___ im Meer.","support":"Початкова форма: gern · утвори Superlativ із am.","example":"Im Urlaub schwimme ich am liebsten im Meer.","exampleTranslation":"У відпустці я найбільше люблю плавати в морі.","explanation":"Виняток: Superlativ від gern — am liebsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_19},
  {"id":"komparation-ausn-liebsten-obst","targetId":"komparation-ausn-am-liebsten","type":"cloze","word":"am liebsten","translation":"На сніданок я найбільше люблю їсти фрукти.","promptText":"Zum Frühstück esse ich ___ Obst.","support":"Початкова форма: gern · утвори Superlativ із am.","example":"Zum Frühstück esse ich am liebsten Obst.","exampleTranslation":"На сніданок я найбільше люблю їсти фрукти.","explanation":"Виняток: Superlativ від gern — am liebsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_19},
  {"id":"komparation-ausn-hoeher-gebaeude","targetId":"komparation-ausn-hoeher","type":"cloze","word":"höher","translation":"Ця будівля вища, ніж та.","promptText":"Dieses Gebäude ist ___ als jenes.","support":"Початкова форма: hoch · утвори Komparativ.","example":"Dieses Gebäude ist höher als jenes.","exampleTranslation":"Ця будівля вища, ніж та.","explanation":"Виняток: у Komparativ від hoch випадає c і з’являється умлаут → höher.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_20},
  {"id":"komparation-ausn-hoeher-berg","targetId":"komparation-ausn-hoeher","type":"cloze","word":"höher","translation":"Інша гора вища, ніж ця гора.","promptText":"Der andere Berg ist ___ als dieser Berg.","support":"Початкова форма: hoch · утвори Komparativ.","example":"Der andere Berg ist höher als dieser Berg.","exampleTranslation":"Інша гора вища, ніж ця гора.","explanation":"Виняток: у Komparativ від hoch випадає c і з’являється умлаут → höher.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_20},
  {"id":"komparation-ausn-hoeher-turm","targetId":"komparation-ausn-hoeher","type":"cloze","word":"höher","translation":"Вежа вища, ніж ратуша.","promptText":"Der Turm ist ___ als das Rathaus.","support":"Початкова форма: hoch · утвори Komparativ.","example":"Der Turm ist höher als das Rathaus.","exampleTranslation":"Вежа вища, ніж ратуша.","explanation":"Виняток: у Komparativ від hoch випадає c і з’являється умлаут → höher.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_20},
  {"id":"komparation-ausn-hoechsten-stadt","targetId":"komparation-ausn-am-hoechsten","type":"cloze","word":"am höchsten","translation":"Ця будівля найвища в нашому місті.","promptText":"Dieses Gebäude ist ___ in unserer Stadt.","support":"Початкова форма: hoch · утвори Superlativ із am.","example":"Dieses Gebäude ist am höchsten in unserer Stadt.","exampleTranslation":"Ця будівля найвища в нашому місті.","explanation":"Виняток: у Superlativ від hoch повертається ch і додається умлаут → am höchsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_21},
  {"id":"komparation-ausn-hoechsten-zugspitze","targetId":"komparation-ausn-am-hoechsten","type":"cloze","word":"am höchsten","translation":"Цугшпітце найвища в Німеччині.","promptText":"Die Zugspitze ist ___ in Deutschland.","support":"Початкова форма: hoch · утвори Superlativ із am.","example":"Die Zugspitze ist am höchsten in Deutschland.","exampleTranslation":"Цугшпітце найвища в Німеччині.","explanation":"Виняток: у Superlativ від hoch повертається ch і додається умлаут → am höchsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_21},
  {"id":"komparation-ausn-hoechsten-preise","targetId":"komparation-ausn-am-hoechsten","type":"cloze","word":"am höchsten","translation":"Ціни в центрі найвищі.","promptText":"Die Preise sind im Zentrum ___.","support":"Початкова форма: hoch · утвори Superlativ із am.","example":"Die Preise sind im Zentrum am höchsten.","exampleTranslation":"Ціни в центрі найвищі.","explanation":"Виняток: у Superlativ від hoch повертається ch і додається умлаут → am höchsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_21},
  {"id":"komparation-ausn-naeher-bahnhof","targetId":"komparation-ausn-naeher","type":"cloze","word":"näher","translation":"Вокзал ближче, ніж аеропорт.","promptText":"Der Bahnhof ist ___ als der Flughafen.","support":"Початкова форма: nah · утвори Komparativ.","example":"Der Bahnhof ist näher als der Flughafen.","exampleTranslation":"Вокзал ближче, ніж аеропорт.","explanation":"Виняток: Komparativ від nah має умлаут a → ä → näher.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_22},
  {"id":"komparation-ausn-naeher-markt","targetId":"komparation-ausn-naeher","type":"cloze","word":"näher","translation":"Супермаркет розташований ближче, ніж пекарня.","promptText":"Der Supermarkt liegt ___ als die Bäckerei.","support":"Початкова форма: nah · утвори Komparativ.","example":"Der Supermarkt liegt näher als die Bäckerei.","exampleTranslation":"Супермаркет розташований ближче, ніж пекарня.","explanation":"Виняток: Komparativ від nah має умлаут a → ä → näher.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_22},
  {"id":"komparation-ausn-naeher-buero","targetId":"komparation-ausn-naeher","type":"cloze","word":"näher","translation":"Мій офіс тепер ближче, ніж раніше.","promptText":"Mein Büro ist jetzt ___ als früher.","support":"Початкова форма: nah · утвори Komparativ.","example":"Mein Büro ist jetzt näher als früher.","exampleTranslation":"Мій офіс тепер ближче, ніж раніше.","explanation":"Виняток: Komparativ від nah має умлаут a → ä → näher.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_22},
  {"id":"komparation-ausn-naechsten-haltestelle","targetId":"komparation-ausn-am-naechsten","type":"cloze","word":"am nächsten","translation":"Ця зупинка найближча.","promptText":"Diese Haltestelle ist ___.","support":"Початкова форма: nah · утвори Superlativ із am.","example":"Diese Haltestelle ist am nächsten.","exampleTranslation":"Ця зупинка найближча.","explanation":"Виняток: у Superlativ від nah з’являється ch і умлаут → am nächsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_23},
  {"id":"komparation-ausn-naechsten-park","targetId":"komparation-ausn-am-naechsten","type":"cloze","word":"am nächsten","translation":"Малий парк розташований найближче до нашого дому.","promptText":"Der kleine Park liegt ___ zu unserem Haus.","support":"Початкова форма: nah · утвори Superlativ із am.","example":"Der kleine Park liegt am nächsten zu unserem Haus.","exampleTranslation":"Малий парк розташований найближче до нашого дому.","explanation":"Виняток: у Superlativ від nah з’являється ch і умлаут → am nächsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_23},
  {"id":"komparation-ausn-naechsten-apotheke","targetId":"komparation-ausn-am-naechsten","type":"cloze","word":"am nächsten","translation":"Аптека на розі найближча.","promptText":"Die Apotheke an der Ecke ist ___.","support":"Початкова форма: nah · утвори Superlativ із am.","example":"Die Apotheke an der Ecke ist am nächsten.","exampleTranslation":"Аптека на розі найближча.","explanation":"Виняток: у Superlativ від nah з’являється ch і умлаут → am nächsten.","category":"KOMPARATION · AUSNAHMEN","practiceVariants":false,"response":shared_23},
  {"id":"komparation-wie-gut","targetId":"komparation-wie","type":"cloze","word":"wie","translation":"Він такий самий добрий, як і ти.","promptText":"Er ist genauso gut ___ du.","support":"Встав сполучник порівняння для однакової ознаки (Positiv).","example":"Er ist genauso gut wie du.","exampleTranslation":"Він такий самий добрий, як і ти.","explanation":"З прикметником у Positiv (so / genauso …) вживаємо сполучник wie.","category":"KOMPARATION · WIE ODER ALS","practiceVariants":false,"response":shared_24},
  {"id":"komparation-wie-freundlich","targetId":"komparation-wie","type":"cloze","word":"wie","translation":"Мартін не такий привітний, як Франц.","promptText":"Martin ist nicht so freundlich ___ Franz.","support":"Встав сполучник порівняння для однакової ознаки (Positiv).","example":"Martin ist nicht so freundlich wie Franz.","exampleTranslation":"Мартін не такий привітний, як Франц.","explanation":"З прикметником у Positiv (so / genauso …) вживаємо сполучник wie.","category":"KOMPARATION · WIE ODER ALS","practiceVariants":false,"response":shared_24},
  {"id":"komparation-wie-warm","targetId":"komparation-wie","type":"cloze","word":"wie","translation":"Сьогодні так само тепло, як і вчора.","promptText":"Heute ist es genauso warm ___ gestern.","support":"Встав сполучник порівняння для однакової ознаки (Positiv).","example":"Heute ist es genauso warm wie gestern.","exampleTranslation":"Сьогодні так само тепло, як і вчора.","explanation":"З прикметником у Positiv (so / genauso …) вживаємо сполучник wie.","category":"KOMPARATION · WIE ODER ALS","practiceVariants":false,"response":shared_24},
  {"id":"komparation-als-schneller","targetId":"komparation-als","type":"cloze","word":"als","translation":"Він бігає швидше, ніж ти.","promptText":"Er läuft schneller ___ du.","support":"Встав сполучник порівняння для різної ознаки (Komparativ).","example":"Er läuft schneller als du.","exampleTranslation":"Він бігає швидше, ніж ти.","explanation":"З прикметником у Komparativ (-er / besser / mehr) вживаємо сполучник als.","category":"KOMPARATION · WIE ODER ALS","practiceVariants":false,"response":shared_25},
  {"id":"komparation-als-freundlicher","targetId":"komparation-als","type":"cloze","word":"als","translation":"Юлія привітніша, ніж Франц.","promptText":"Julia ist freundlicher ___ Franz.","support":"Встав сполучник порівняння для різної ознаки (Komparativ).","example":"Julia ist freundlicher als Franz.","exampleTranslation":"Юлія привітніша, ніж Франц.","explanation":"З прикметником у Komparativ (-er / besser / mehr) вживаємо сполучник als.","category":"KOMPARATION · WIE ODER ALS","practiceVariants":false,"response":shared_25},
  {"id":"komparation-als-staerker","targetId":"komparation-als","type":"cloze","word":"als","translation":"Кава в кав’ярні міцніша, ніж кава вдома.","promptText":"Der Kaffee im Café ist stärker ___ der Kaffee zu Hause.","support":"Встав сполучник порівняння для різної ознаки (Komparativ).","example":"Der Kaffee im Café ist stärker als der Kaffee zu Hause.","exampleTranslation":"Кава в кав’ярні міцніша, ніж кава вдома.","explanation":"З прикметником у Komparativ (-er / besser / mehr) вживаємо сполучник als.","category":"KOMPARATION · WIE ODER ALS","practiceVariants":false,"response":shared_25},
  {"id":"komparation-attr-beste-moeglichkeit","targetId":"komparation-attr-beste","type":"cloze","word":"beste","translation":"Найкраща можливість — відмовитися від пакування.","promptText":"Die ___ Möglichkeit ist, auf Verpackungen zu verzichten.","support":"Початкова форма: gut · Superlativ перед іменником (die …).","example":"Die beste Möglichkeit ist, auf Verpackungen zu verzichten.","exampleTranslation":"Найкраща можливість — відмовитися від пакування.","explanation":"Атрибутивний Superlativ від gut після die у Nominativ отримує закінчення -e → beste.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_26},
  {"id":"komparation-attr-beste-idee","targetId":"komparation-attr-beste","type":"cloze","word":"beste","translation":"Це найкраща ідея для нашого проєкту.","promptText":"Das ist die ___ Idee für unser Projekt.","support":"Початкова форма: gut · Superlativ перед іменником (die …).","example":"Das ist die beste Idee für unser Projekt.","exampleTranslation":"Це найкраща ідея для нашого проєкту.","explanation":"Атрибутивний Superlativ від gut після die у Nominativ отримує закінчення -e → beste.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_26},
  {"id":"komparation-attr-beste-loesung","targetId":"komparation-attr-beste","type":"cloze","word":"beste","translation":"Найкраще рішення часто зовсім просте.","promptText":"Die ___ Lösung ist oft ganz einfach.","support":"Початкова форма: gut · Superlativ перед іменником (die …).","example":"Die beste Lösung ist oft ganz einfach.","exampleTranslation":"Найкраще рішення часто зовсім просте.","explanation":"Атрибутивний Superlativ від gut після die у Nominativ отримує закінчення -e → beste.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_26},
  {"id":"komparation-attr-billigste-gemuese","targetId":"komparation-attr-billigste","type":"cloze","word":"billigste","translation":"Найдешевші овочі походять із регіону.","promptText":"Das ___ Gemüse kommt aus der Region.","support":"Початкова форма: billig · Superlativ перед іменником (das …).","example":"Das billigste Gemüse kommt aus der Region.","exampleTranslation":"Найдешевші овочі походять із регіону.","explanation":"Атрибутивний Superlativ після das отримує -st- і закінчення -e → billigste.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_27},
  {"id":"komparation-attr-billigste-ticket","targetId":"komparation-attr-billigste","type":"cloze","word":"billigste","translation":"Найдешевший квиток купують завчасно онлайн.","promptText":"Das ___ Ticket kauft man früh online.","support":"Початкова форма: billig · Superlativ перед іменником (das …).","example":"Das billigste Ticket kauft man früh online.","exampleTranslation":"Найдешевший квиток купують завчасно онлайн.","explanation":"Атрибутивний Superlativ після das отримує -st- і закінчення -e → billigste.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_27},
  {"id":"komparation-attr-billigste-obst","targetId":"komparation-attr-billigste","type":"cloze","word":"billigste","translation":"У цьому магазині найдешевші фрукти в районі.","promptText":"Dieses Geschäft hat das ___ Obst im Viertel.","support":"Початкова форма: billig · Superlativ перед іменником (das …).","example":"Dieses Geschäft hat das billigste Obst im Viertel.","exampleTranslation":"У цьому магазині найдешевші фрукти в районі.","explanation":"Атрибутивний Superlativ після das отримує -st- і закінчення -e → billigste.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_27},
  {"id":"komparation-attr-bessere-heizung","targetId":"komparation-attr-bessere","type":"cloze","word":"bessere","translation":"Сучасні квартири мають краще опалення, ніж старі.","promptText":"Moderne Wohnungen haben eine ___ Heizung als alte Wohnungen.","support":"Початкова форма: gut · Komparativ перед іменником (eine …).","example":"Moderne Wohnungen haben eine bessere Heizung als alte Wohnungen.","exampleTranslation":"Сучасні квартири мають краще опалення, ніж старі.","explanation":"Атрибутивний Komparativ від gut (besser) після eine в Akkusativ отримує -e → bessere.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_28},
  {"id":"komparation-attr-bessere-loesung","targetId":"komparation-attr-bessere","type":"cloze","word":"bessere","translation":"Ми шукаємо краще рішення для цієї проблеми.","promptText":"Wir suchen eine ___ Lösung für das Problem.","support":"Початкова форма: gut · Komparativ перед іменником (eine …).","example":"Wir suchen eine bessere Lösung für das Problem.","exampleTranslation":"Ми шукаємо краще рішення для цієї проблеми.","explanation":"Атрибутивний Komparativ від gut (besser) після eine в Akkusativ отримує -e → bessere.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_28},
  {"id":"komparation-attr-bessere-bremse","targetId":"komparation-attr-bessere","type":"cloze","word":"bessere","translation":"Цей велосипед має кращі гальма, ніж мій старий.","promptText":"Dieses Fahrrad hat eine ___ Bremse als mein altes.","support":"Початкова форма: gut · Komparativ перед іменником (eine …).","example":"Dieses Fahrrad hat eine bessere Bremse als mein altes.","exampleTranslation":"Цей велосипед має кращі гальма, ніж мій старий.","explanation":"Атрибутивний Komparativ від gut (besser) після eine в Akkusativ отримує -e → bessere.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_28},
  {"id":"komparation-attr-aeltere-autos","targetId":"komparation-attr-aeltere","type":"cloze","word":"Ältere","translation":"Старіші авто виробляють більше викидів.","promptText":"___ Autos produzieren mehr Emissionen.","support":"Початкова форма: alt · Komparativ у множині без артикля.","example":"Ältere Autos produzieren mehr Emissionen.","exampleTranslation":"Старіші авто виробляють більше викидів.","explanation":"Атрибутивний Komparativ від alt (älter) у множині без артикля в Nominativ отримує -e → ältere.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_29},
  {"id":"komparation-attr-aeltere-geraete","targetId":"komparation-attr-aeltere","type":"cloze","word":"Ältere","translation":"Старіші прилади часто споживають більше електроенергії.","promptText":"___ Geräte verbrauchen oft mehr Strom.","support":"Початкова форма: alt · Komparativ у множині без артикля.","example":"Ältere Geräte verbrauchen oft mehr Strom.","exampleTranslation":"Старіші прилади часто споживають більше електроенергії.","explanation":"Атрибутивний Komparativ від alt (älter) у множині без артикля в Nominativ отримує -e → ältere.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_29},
  {"id":"komparation-attr-aeltere-haeuser","targetId":"komparation-attr-aeltere","type":"cloze","word":"Ältere","translation":"Старіші будинки потребують хорошої ізоляції.","promptText":"___ Häuser brauchen eine gute Isolierung.","support":"Початкова форма: alt · Komparativ у множині без артикля.","example":"Ältere Häuser brauchen eine gute Isolierung.","exampleTranslation":"Старіші будинки потребують хорошої ізоляції.","explanation":"Атрибутивний Komparativ від alt (älter) у множині без артикля в Nominativ отримує -e → ältere.","category":"KOMPARATION · DEKLINATION","practiceVariants":false,"response":shared_29},
  {"id":"komparation-sent-auto","targetId":"komparation-sent-komp-als","type":"sentence-build","word":"Dieses Auto ist schneller als das alte.","translation":"Ця автівка швидша, ніж стара.","promptText":"Ця автівка швидша, ніж стара.","support":"Використай «dieses Auto», «schnell» і «das alte»; почни з «Dieses Auto».","example":"Dieses Auto ist schneller als das alte.","exampleTranslation":"Ця автівка швидша, ніж стара.","explanation":"Порівняння з Komparativ: дієслово на другому місці, після форми на -er стоїть als.","structure":[[{"role":"first","text":"Dieses Auto"},{"role":"verb","text":"ist"},{"role":"middle","text":"schneller als das alte"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Dieses Auto ist schneller als das alte."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-bruder","targetId":"komparation-sent-komp-als","type":"sentence-build","word":"Mein Bruder ist jünger als ich.","translation":"Мій брат молодший, ніж я.","promptText":"Мій брат молодший, ніж я.","support":"Використай «mein Bruder», «jung» і «ich»; почни з «Mein Bruder».","example":"Mein Bruder ist jünger als ich.","exampleTranslation":"Мій брат молодший, ніж я.","explanation":"Порівняння з Komparativ: дієслово на другому місці, після форми на -er стоїть als.","structure":[[{"role":"first","text":"Mein Bruder"},{"role":"verb","text":"ist"},{"role":"middle","text":"jünger als ich"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Mein Bruder ist jünger als ich."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-kaffee","targetId":"komparation-sent-komp-als","type":"sentence-build","word":"Der Kaffee im Café ist stärker als der Kaffee zu Hause.","translation":"Кава в кав’ярні міцніша, ніж кава вдома.","promptText":"Кава в кав’ярні міцніша, ніж кава вдома.","support":"Використай «der Kaffee im Café», «stark» і «der Kaffee zu Hause»; почни з «Der Kaffee im Café».","example":"Der Kaffee im Café ist stärker als der Kaffee zu Hause.","exampleTranslation":"Кава в кав’ярні міцніша, ніж кава вдома.","explanation":"Порівняння з Komparativ: дієслово на другому місці, після форми на -er стоїть als.","structure":[[{"role":"first","text":"Der Kaffee im Café"},{"role":"verb","text":"ist"},{"role":"middle","text":"stärker als der Kaffee zu Hause"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Der Kaffee im Café ist stärker als der Kaffee zu Hause."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-park","targetId":"komparation-sent-zeit-ort","type":"sentence-build","word":"Im Park ist es ruhiger als im Stadtzentrum.","translation":"У парку спокійніше, ніж у центрі міста.","promptText":"У парку спокійніше, ніж у центрі міста.","support":"Використай «im Park», «ruhig» і «im Stadtzentrum»; почни з «Im Park».","example":"Im Park ist es ruhiger als im Stadtzentrum.","exampleTranslation":"У парку спокійніше, ніж у центрі міста.","explanation":"Коли обставина місця чи часу стоїть на першому місці, дієслово залишається другим, а підмет es іде після нього.","structure":[[{"role":"first","text":"Im Park"},{"role":"verb","text":"ist"},{"role":"middle","text":"es ruhiger als im Stadtzentrum"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Im Park ist es ruhiger als im Stadtzentrum."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-winter","targetId":"komparation-sent-zeit-ort","type":"sentence-build","word":"Im Winter ist es am kältesten.","translation":"Узимку найхолодніше.","promptText":"Узимку найхолодніше.","support":"Використай «im Winter» і «kalt» (Superlativ); почни з «Im Winter».","example":"Im Winter ist es am kältesten.","exampleTranslation":"Узимку найхолодніше.","explanation":"Коли обставина місця чи часу стоїть на першому місці, дієслово залишається другим, а підмет es іде після нього.","structure":[[{"role":"first","text":"Im Winter"},{"role":"verb","text":"ist"},{"role":"middle","text":"es am kältesten"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Im Winter ist es am kältesten."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-sommer-spanien","targetId":"komparation-sent-zeit-ort","type":"sentence-build","word":"Im Sommer ist es in Spanien wärmer als in Deutschland.","translation":"Улітку в Іспанії тепліше, ніж у Німеччині.","promptText":"Улітку в Іспанії тепліше, ніж у Німеччині.","support":"Використай «im Sommer», «in Spanien», «warm» і «in Deutschland»; почни з «Im Sommer».","example":"Im Sommer ist es in Spanien wärmer als in Deutschland.","exampleTranslation":"Улітку в Іспанії тепліше, ніж у Німеччині.","explanation":"Коли обставина місця чи часу стоїть на першому місці, дієслово залишається другим, а підмет es іде після нього.","structure":[[{"role":"first","text":"Im Sommer"},{"role":"verb","text":"ist"},{"role":"middle","text":"es in Spanien wärmer als in Deutschland"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Im Sommer ist es in Spanien wärmer als in Deutschland."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-kuchen","targetId":"komparation-sent-ausnahmen-verb","type":"sentence-build","word":"Omas Kuchen schmeckt besser als Mamas Kuchen.","translation":"Пиріг бабусі смакує краще, ніж пиріг мами.","promptText":"Пиріг бабусі смакує краще, ніж пиріг мами.","support":"Використай «Omas Kuchen», «schmecken», «gut» і «Mamas Kuchen»; почни з «Omas Kuchen».","example":"Omas Kuchen schmeckt besser als Mamas Kuchen.","exampleTranslation":"Пиріг бабусі смакує краще, ніж пиріг мами.","explanation":"З дієсловами besser (від gut) і lieber (від gern) стоять у середині речення перед порівнянням із als.","structure":[[{"role":"first","text":"Omas Kuchen"},{"role":"verb","text":"schmeckt"},{"role":"middle","text":"besser als Mamas Kuchen"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Omas Kuchen schmeckt besser als Mamas Kuchen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-kaffee-tee","targetId":"komparation-sent-ausnahmen-verb","type":"sentence-build","word":"Ich trinke lieber Kaffee als Tee.","translation":"Я більше люблю пити каву, ніж чай.","promptText":"Я більше люблю пити каву, ніж чай.","support":"Використай «trinken», «gern», «Kaffee» і «Tee»; почни з «Ich».","example":"Ich trinke lieber Kaffee als Tee.","exampleTranslation":"Я більше люблю пити каву, ніж чай.","explanation":"З дієсловами besser (від gut) і lieber (від gern) стоять у середині речення перед порівнянням із als.","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"trinke"},{"role":"middle","text":"lieber Kaffee als Tee"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Ich trinke lieber Kaffee als Tee."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-auto-motorrad","targetId":"komparation-sent-ausnahmen-verb","type":"sentence-build","word":"Ich fahre besser Auto als Motorrad.","translation":"Я їжджу краще на автомобілі, ніж на мотоциклі.","promptText":"Я їжджу краще на автомобілі, ніж на мотоциклі.","support":"Використай «fahren», «gut», «Auto» і «Motorrad»; почни з «Ich».","example":"Ich fahre besser Auto als Motorrad.","exampleTranslation":"Я їжджу краще на автомобілі, ніж на мотоциклі.","explanation":"З дієсловами besser (від gut) і lieber (від gern) стоять у середині речення перед порівнянням із als.","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"fahre"},{"role":"middle","text":"besser Auto als Motorrad"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Ich fahre besser Auto als Motorrad."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-haltestelle","targetId":"komparation-sent-superlativ","type":"sentence-build","word":"Diese Haltestelle ist am nächsten.","translation":"Ця зупинка найближча.","promptText":"Ця зупинка найближча.","support":"Використай «diese Haltestelle» і «nah» (Superlativ); почни з «Diese Haltestelle».","example":"Diese Haltestelle ist am nächsten.","exampleTranslation":"Ця зупинка найближча.","explanation":"Присудковий Superlativ утворюється з am (am nächsten, am höchsten), а Komparativ — з умлаутом і als (länger als).","structure":[[{"role":"first","text":"Diese Haltestelle"},{"role":"verb","text":"ist"},{"role":"middle","text":"am nächsten"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Diese Haltestelle ist am nächsten."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-gebaeude","targetId":"komparation-sent-superlativ","type":"sentence-build","word":"Dieses Gebäude ist in unserer Stadt am höchsten.","translation":"Ця будівля в нашому місті найвища.","promptText":"Ця будівля в нашому місті найвища.","support":"Використай «dieses Gebäude», «in unserer Stadt» і «hoch» (Superlativ); почни з «Dieses Gebäude».","example":"Dieses Gebäude ist in unserer Stadt am höchsten.","exampleTranslation":"Ця будівля в нашому місті найвища.","explanation":"Присудковий Superlativ утворюється з am (am nächsten, am höchsten), а Komparativ — з умлаутом і als (länger als).","structure":[[{"role":"first","text":"Dieses Gebäude"},{"role":"verb","text":"ist"},{"role":"middle","text":"in unserer Stadt am höchsten"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Dieses Gebäude ist in unserer Stadt am höchsten."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-tage","targetId":"komparation-sent-superlativ","type":"sentence-build","word":"Die Tage im Sommer sind länger als im Winter.","translation":"Дні влітку довші, ніж узимку.","promptText":"Дні влітку довші, ніж узимку.","support":"Використай «die Tage im Sommer», «lang» і «im Winter»; почни з «Die Tage im Sommer».","example":"Die Tage im Sommer sind länger als im Winter.","exampleTranslation":"Дні влітку довші, ніж узимку.","explanation":"Присудковий Superlativ утворюється з am (am nächsten, am höchsten), а Komparativ — з умлаутом і als (länger als).","structure":[[{"role":"first","text":"Die Tage im Sommer"},{"role":"verb","text":"sind"},{"role":"middle","text":"länger als im Winter"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Die Tage im Sommer sind länger als im Winter."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-wie-gut","targetId":"komparation-sent-wie","type":"sentence-build","word":"Er ist genauso gut wie du.","translation":"Він такий самий добрий, як і ти.","promptText":"Він такий самий добрий, як і ти.","support":"Використай «genauso gut» і «du»; почни з «Er».","example":"Er ist genauso gut wie du.","exampleTranslation":"Він такий самий добрий, як і ти.","explanation":"Для рівності вживаємо Positiv зі зв’язкою (genau)so … wie без закінчення -er.","structure":[[{"role":"first","text":"Er"},{"role":"verb","text":"ist"},{"role":"middle","text":"genauso gut wie du"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Er ist genauso gut wie du."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-wie-schnell","targetId":"komparation-sent-wie","type":"sentence-build","word":"Der Bus ist so schnell wie die Straßenbahn.","translation":"Автобус такий самий швидкий, як трамвай.","promptText":"Автобус такий самий швидкий, як трамвай.","support":"Використай «der Bus», «so schnell» і «die Straßenbahn»; почни з «Der Bus».","example":"Der Bus ist so schnell wie die Straßenbahn.","exampleTranslation":"Автобус такий самий швидкий, як трамвай.","explanation":"Для рівності вживаємо Positiv зі зв’язкою (genau)so … wie без закінчення -er.","structure":[[{"role":"first","text":"Der Bus"},{"role":"verb","text":"ist"},{"role":"middle","text":"so schnell wie die Straßenbahn"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Der Bus ist so schnell wie die Straßenbahn."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-wie-teuer","targetId":"komparation-sent-wie","type":"sentence-build","word":"Das Hotel ist nicht so teuer wie das Luxushotel.","translation":"Готель не такий дорогий, як люксовий готель.","promptText":"Готель не такий дорогий, як люксовий готель.","support":"Використай «das Hotel», «nicht so teuer» і «das Luxushotel»; почни з «Das Hotel».","example":"Das Hotel ist nicht so teuer wie das Luxushotel.","exampleTranslation":"Готель не такий дорогий, як люксовий готель.","explanation":"Для рівності вживаємо Positiv зі зв’язкою (genau)so … wie без закінчення -er.","structure":[[{"role":"first","text":"Das Hotel"},{"role":"verb","text":"ist"},{"role":"middle","text":"nicht so teuer wie das Luxushotel"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Das Hotel ist nicht so teuer wie das Luxushotel."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-elsa-gertrud","targetId":"komparation-sent-zweiteilig","type":"sentence-build","word":"Elsa läuft schneller als Rudi, aber Gertrud läuft am schnellsten.","translation":"Ельза бігає швидше, ніж Руді, але Гертруд бігає найшвидше.","promptText":"Ельза бігає швидше, ніж Руді, але Гертруд бігає найшвидше.","support":"Використай «laufen», «schnell», «aber»; почни з «Elsa».","example":"Elsa läuft schneller als Rudi, aber Gertrud läuft am schnellsten.","exampleTranslation":"Ельза бігає швидше, ніж Руді, але Гертруд бігає найшвидше.","explanation":"У складному реченні з aber кожна частина має дієслово на другому місці: перша з Komparativ + als, друга з Superlativ (am …).","structure":[[{"role":"first","text":"Elsa"},{"role":"verb","text":"läuft"},{"role":"middle","text":"schneller als Rudi"}],[{"role":"first","text":"aber Gertrud"},{"role":"verb","text":"läuft"},{"role":"middle","text":"am schnellsten"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Elsa läuft schneller als Rudi, aber Gertrud läuft am schnellsten."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-anna-maria","targetId":"komparation-sent-zweiteilig","type":"sentence-build","word":"Anna ist freundlicher als Lisa, aber Maria ist am freundlichsten.","translation":"Анна привітніша, ніж Ліза, але Марія найпривітніша.","promptText":"Анна привітніша, ніж Ліза, але Марія найпривітніша.","support":"Використай «freundlich» і «aber»; почни з «Anna».","example":"Anna ist freundlicher als Lisa, aber Maria ist am freundlichsten.","exampleTranslation":"Анна привітніша, ніж Ліза, але Марія найпривітніша.","explanation":"У складному реченні з aber кожна частина має дієслово на другому місці: перша з Komparativ + als, друга з Superlativ (am …).","structure":[[{"role":"first","text":"Anna"},{"role":"verb","text":"ist"},{"role":"middle","text":"freundlicher als Lisa"}],[{"role":"first","text":"aber Maria"},{"role":"verb","text":"ist"},{"role":"middle","text":"am freundlichsten"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Anna ist freundlicher als Lisa, aber Maria ist am freundlichsten."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"komparation-sent-juli-august","targetId":"komparation-sent-zweiteilig","type":"sentence-build","word":"Im Juli ist es heißer als im Juni, aber im August ist es am heißesten.","translation":"У липні спекотніше, ніж у червні, але в серпні найспекотніше.","promptText":"У липні спекотніше, ніж у червні, але в серпні найспекотніше.","support":"Використай «im Juli», «im Juni», «im August», «heiß» і «aber»; почни з «Im Juli».","example":"Im Juli ist es heißer als im Juni, aber im August ist es am heißesten.","exampleTranslation":"У липні спекотніше, ніж у червні, але в серпні найспекотніше.","explanation":"У складному реченні з aber кожна частина має дієслово на другому місці: перша з Komparativ + als, друга з Superlativ (am …).","structure":[[{"role":"first","text":"Im Juli"},{"role":"verb","text":"ist"},{"role":"middle","text":"es heißer als im Juni"}],[{"role":"first","text":"aber im August"},{"role":"verb","text":"ist"},{"role":"middle","text":"es am heißesten"}]],"category":"KOMPARATION · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Im Juli ist es heißer als im Juni, aber im August ist es am heißesten."],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Ступені порівняння прикметників",
  "label": "Ступені порівняння прикметників",
  "badge": "-er",
  "tip": "Утворюйте Komparativ із -er, Superlativ із am … -sten, а для порівнянь розрізняйте wie (Positiv) та als (Komparativ).",
  "guide": {
    "title": "Ступені порівняння прикметників (Komparation)",
    "intro": "Німецькі прикметники мають три ступені: Positiv (початкова форма), Komparativ (вищий) і Superlativ (найвищий).",
    "rules": [
      {
        "title": "Komparativ: основа + -er",
        "detail": "Вищий ступінь утворюється за допомогою закінчення -er. Прикметники на -el і -er втрачають -e перед -er.",
        "formula": "schnell → schneller · teuer → teurer · dunkel → dunkler · edel → edler"
      },
      {
        "title": "Умлаут в односкладових прикметниках",
        "detail": "Частина односкладових прикметників із голосними a, o, u отримує умлаут у Komparativ і Superlativ.",
        "formula": "alt → älter · jung → jünger · stark → stärker · kalt → kälter · warm → wärmer · lang → länger"
      },
      {
        "title": "Superlativ: am … -sten / -esten",
        "detail": "У присудку та як прислівник Superlativ має форму am … -sten. Після -d, -t, -s, -ß, -z (та односкладових на -sch) додається -e-. Виняток: groß → am größten.",
        "formula": "billig → am billigsten · süß → am süßesten · kalt → am kältesten · wild → am wildesten · groß → am größten"
      },
      {
        "title": "Винятки (Ausnahmen)",
        "detail": "П’ять поширених слів утворюють Komparativ і Superlativ неправильно — їх треба запам’ятати цілком.",
        "table": {
          "columns": [
            {
              "label": "Positiv"
            },
            {
              "label": "Komparativ"
            },
            {
              "label": "Superlativ"
            }
          ],
          "rows": [
            {
              "label": "gut",
              "cells": [
                "gut",
                "besser",
                "am besten"
              ]
            },
            {
              "label": "viel",
              "cells": [
                "viel",
                "mehr",
                "am meisten"
              ]
            },
            {
              "label": "gern",
              "cells": [
                "gern",
                "lieber",
                "am liebsten"
              ]
            },
            {
              "label": "hoch",
              "cells": [
                "hoch",
                "höher",
                "am höchsten"
              ]
            },
            {
              "label": "nah",
              "cells": [
                "nah",
                "näher",
                "am nächsten"
              ]
            }
          ],
          "highlights": [
            {
              "row": 0,
              "column": 1
            },
            {
              "row": 0,
              "column": 2
            },
            {
              "row": 1,
              "column": 1
            },
            {
              "row": 1,
              "column": 2
            },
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
              "column": 2
            }
          ],
          "note": "Виділено форми зі зміненою основою або несподіваним приголосним (höher без c, am nächsten із ch)."
        }
      },
      {
        "title": "Порівняння з wie та als",
        "detail": "Для рівності з Positiv уживають wie (so … wie / genauso … wie). Для нерівності з Komparativ уживають als.",
        "formula": "Er ist genauso gut wie du. · Er läuft schneller als du.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Er"
              },
              {
                "role": "verb",
                "text": "läuft"
              },
              {
                "role": "middle",
                "text": "schneller als du"
              }
            ]
          ]
        }
      },
      {
        "title": "Прикметник перед іменником (Deklination)",
        "detail": "Перед іменником Komparativ і Superlativ отримують звичайні закінчення прикметників. У Superlativ замість am ставлять артикль.",
        "formula": "eine bessere Heizung · ältere Autos · die beste Möglichkeit · das billigste Gemüse"
      },
      {
        "title": "Прикметники без ступенів порівняння",
        "detail": "Деякі прикметники позначають абсолютну ознаку й не мають Komparativ чи Superlativ.",
        "formula": "falsch · fertig · einmalig · voll · leer"
      }
    ]
  },
  "id": "komparation",
  "catalog": {"title":"Ступені порівняння прикметників","germanTitle":"Komparation der Adjektive","outcome":"Утворювати Komparativ і Superlativ, включно з умлаутом і винятками, та будувати порівняння з wie і als.","className":"Морфологія","level":"A2"},
  cards,
  stages: [
    {
      "id": "komparation-komparativ-learn",
      "title": "Утворення Komparativ",
      "objective": "Вивчіть закінчення -er, умлаут та випадіння -e в основах на -el і -er.",
      "mode": "learn",
      "chapter": "Вищий ступінь (Komparativ)",
      "phase": "Вивчення",
      "progressId": "komparation-komparativ-learn",
      cards: selectCards(cardsByKey, [
        "komparation-komp-schnell-auto",
        "komparation-komp-schnell-elsa",
        "komparation-komp-schnell-antwort",
        "komparation-komp-alt-bruder",
        "komparation-komp-alt-haus",
        "komparation-komp-alt-stadt",
        "komparation-komp-jung-bruder",
        "komparation-komp-jung-anna",
        "komparation-komp-jung-kollege",
        "komparation-komp-gross-haus",
        "komparation-komp-gross-wohnung",
        "komparation-komp-gross-stadt",
        "komparation-komp-kalt-februar",
        "komparation-komp-kalt-winter",
        "komparation-komp-kalt-heute",
        "komparation-komp-teuer-handy",
        "komparation-komp-teuer-hotel",
        "komparation-komp-teuer-kaffee",
        "komparation-komp-dunkel-zimmer",
        "komparation-komp-dunkel-abend",
        "komparation-komp-dunkel-keller"
      ]),
    },
    {
      "id": "komparation-komparativ-practice",
      "title": "Практика Komparativ",
      "objective": "Утворіть форму Komparativ за початковим прикметником у реченні.",
      "mode": "input",
      "chapter": "Вищий ступінь (Komparativ)",
      "phase": "Практика",
      "progressId": "komparation-komparativ-practice",
      cards: selectCards(cardsByKey, [
        "komparation-komp-schnell-auto",
        "komparation-komp-schnell-elsa",
        "komparation-komp-schnell-antwort",
        "komparation-komp-alt-bruder",
        "komparation-komp-alt-haus",
        "komparation-komp-alt-stadt",
        "komparation-komp-jung-bruder",
        "komparation-komp-jung-anna",
        "komparation-komp-jung-kollege",
        "komparation-komp-gross-haus",
        "komparation-komp-gross-wohnung",
        "komparation-komp-gross-stadt",
        "komparation-komp-kalt-februar",
        "komparation-komp-kalt-winter",
        "komparation-komp-kalt-heute",
        "komparation-komp-teuer-handy",
        "komparation-komp-teuer-hotel",
        "komparation-komp-teuer-kaffee",
        "komparation-komp-dunkel-zimmer",
        "komparation-komp-dunkel-abend",
        "komparation-komp-dunkel-keller"
      ]),
    },
    {
      "id": "komparation-superlativ-learn",
      "title": "Утворення Superlativ із am",
      "objective": "Порівняйте am … -sten, додаткове -e- після -d/-t/-ß і виняток am größten.",
      "mode": "learn",
      "chapter": "Найвищий ступінь (Superlativ)",
      "phase": "Вивчення",
      "progressId": "komparation-superlativ-learn",
      cards: selectCards(cardsByKey, [
        "komparation-sup-schnell-gertrud",
        "komparation-sup-schnell-klasse",
        "komparation-sup-schnell-zug",
        "komparation-sup-schoen-herbst",
        "komparation-sup-schoen-blume",
        "komparation-sup-schoen-strand",
        "komparation-sup-alt-max",
        "komparation-sup-alt-kirche",
        "komparation-sup-alt-baum",
        "komparation-sup-kalt-winter",
        "komparation-sup-kalt-januar",
        "komparation-sup-kalt-berge",
        "komparation-sup-suess-birnen",
        "komparation-sup-suess-erdbeeren",
        "komparation-sup-suess-kuchen",
        "komparation-sup-wild-fluss",
        "komparation-sup-wild-hund",
        "komparation-sup-wild-meer",
        "komparation-sup-gross-wohnung",
        "komparation-sup-gross-zimmer",
        "komparation-sup-gross-hund"
      ]),
    },
    {
      "id": "komparation-superlativ-practice",
      "title": "Практика Superlativ із am",
      "objective": "Утворіть форму Superlativ із am за початковим прикметником.",
      "mode": "input",
      "chapter": "Найвищий ступінь (Superlativ)",
      "phase": "Практика",
      "progressId": "komparation-superlativ-practice",
      cards: selectCards(cardsByKey, [
        "komparation-sup-schnell-gertrud",
        "komparation-sup-schnell-klasse",
        "komparation-sup-schnell-zug",
        "komparation-sup-schoen-herbst",
        "komparation-sup-schoen-blume",
        "komparation-sup-schoen-strand",
        "komparation-sup-alt-max",
        "komparation-sup-alt-kirche",
        "komparation-sup-alt-baum",
        "komparation-sup-kalt-winter",
        "komparation-sup-kalt-januar",
        "komparation-sup-kalt-berge",
        "komparation-sup-suess-birnen",
        "komparation-sup-suess-erdbeeren",
        "komparation-sup-suess-kuchen",
        "komparation-sup-wild-fluss",
        "komparation-sup-wild-hund",
        "komparation-sup-wild-meer",
        "komparation-sup-gross-wohnung",
        "komparation-sup-gross-zimmer",
        "komparation-sup-gross-hund"
      ]),
    },
    {
      "id": "komparation-ausnahmen-learn",
      "title": "Винятки: gut, viel, gern, hoch, nah",
      "objective": "Запам’ятайте неправильні форми Komparativ і Superlativ у контексті.",
      "mode": "learn",
      "chapter": "Винятки",
      "phase": "Вивчення",
      "progressId": "komparation-ausnahmen-learn",
      cards: selectCards(cardsByKey, [
        "komparation-ausn-besser-film",
        "komparation-ausn-besser-deutsch",
        "komparation-ausn-besser-kuchen",
        "komparation-ausn-besten-restaurant",
        "komparation-ausn-besten-schlafen",
        "komparation-ausn-besten-idee",
        "komparation-ausn-mehr-geld",
        "komparation-ausn-mehr-wissen",
        "komparation-ausn-mehr-zeit",
        "komparation-ausn-meisten-schwester",
        "komparation-ausn-meisten-regen",
        "komparation-ausn-meisten-lesen",
        "komparation-ausn-lieber-theater",
        "komparation-ausn-lieber-kaffee",
        "komparation-ausn-lieber-rad",
        "komparation-ausn-liebsten-kino",
        "komparation-ausn-liebsten-meer",
        "komparation-ausn-liebsten-obst",
        "komparation-ausn-hoeher-gebaeude",
        "komparation-ausn-hoeher-berg",
        "komparation-ausn-hoeher-turm",
        "komparation-ausn-hoechsten-stadt",
        "komparation-ausn-hoechsten-zugspitze",
        "komparation-ausn-hoechsten-preise",
        "komparation-ausn-naeher-bahnhof",
        "komparation-ausn-naeher-markt",
        "komparation-ausn-naeher-buero",
        "komparation-ausn-naechsten-haltestelle",
        "komparation-ausn-naechsten-park",
        "komparation-ausn-naechsten-apotheke"
      ]),
    },
    {
      "id": "komparation-ausnahmen-practice",
      "title": "Практика винятків",
      "objective": "Введіть правильну форму Komparativ або Superlativ для винятків.",
      "mode": "input",
      "chapter": "Винятки",
      "phase": "Практика",
      "progressId": "komparation-ausnahmen-practice",
      cards: selectCards(cardsByKey, [
        "komparation-ausn-besser-film",
        "komparation-ausn-besser-deutsch",
        "komparation-ausn-besser-kuchen",
        "komparation-ausn-besten-restaurant",
        "komparation-ausn-besten-schlafen",
        "komparation-ausn-besten-idee",
        "komparation-ausn-mehr-geld",
        "komparation-ausn-mehr-wissen",
        "komparation-ausn-mehr-zeit",
        "komparation-ausn-meisten-schwester",
        "komparation-ausn-meisten-regen",
        "komparation-ausn-meisten-lesen",
        "komparation-ausn-lieber-theater",
        "komparation-ausn-lieber-kaffee",
        "komparation-ausn-lieber-rad",
        "komparation-ausn-liebsten-kino",
        "komparation-ausn-liebsten-meer",
        "komparation-ausn-liebsten-obst",
        "komparation-ausn-hoeher-gebaeude",
        "komparation-ausn-hoeher-berg",
        "komparation-ausn-hoeher-turm",
        "komparation-ausn-hoechsten-stadt",
        "komparation-ausn-hoechsten-zugspitze",
        "komparation-ausn-hoechsten-preise",
        "komparation-ausn-naeher-bahnhof",
        "komparation-ausn-naeher-markt",
        "komparation-ausn-naeher-buero",
        "komparation-ausn-naechsten-haltestelle",
        "komparation-ausn-naechsten-park",
        "komparation-ausn-naechsten-apotheke"
      ]),
    },
    {
      "id": "komparation-vergleich-learn",
      "title": "Wie, als і прикметник перед іменником",
      "objective": "Порівняйте сполучники wie та als і атрибутивні форми перед іменниками.",
      "mode": "learn",
      "chapter": "Порівняння і відмінювання",
      "phase": "Вивчення",
      "progressId": "komparation-vergleich-learn",
      cards: selectCards(cardsByKey, [
        "komparation-wie-gut",
        "komparation-wie-freundlich",
        "komparation-wie-warm",
        "komparation-als-schneller",
        "komparation-als-freundlicher",
        "komparation-als-staerker",
        "komparation-attr-beste-moeglichkeit",
        "komparation-attr-beste-idee",
        "komparation-attr-beste-loesung",
        "komparation-attr-billigste-gemuese",
        "komparation-attr-billigste-ticket",
        "komparation-attr-billigste-obst",
        "komparation-attr-bessere-heizung",
        "komparation-attr-bessere-loesung",
        "komparation-attr-bessere-bremse",
        "komparation-attr-aeltere-autos",
        "komparation-attr-aeltere-geraete",
        "komparation-attr-aeltere-haeuser"
      ]),
    },
    {
      "id": "komparation-vergleich-practice",
      "title": "Практика wie, als і відмінювання",
      "objective": "Вставте wie, als або атрибутивну форму прикметника в контекст.",
      "mode": "input",
      "chapter": "Порівняння і відмінювання",
      "phase": "Практика",
      "progressId": "komparation-vergleich-practice",
      cards: selectCards(cardsByKey, [
        "komparation-wie-gut",
        "komparation-wie-freundlich",
        "komparation-wie-warm",
        "komparation-als-schneller",
        "komparation-als-freundlicher",
        "komparation-als-staerker",
        "komparation-attr-beste-moeglichkeit",
        "komparation-attr-beste-idee",
        "komparation-attr-beste-loesung",
        "komparation-attr-billigste-gemuese",
        "komparation-attr-billigste-ticket",
        "komparation-attr-billigste-obst",
        "komparation-attr-bessere-heizung",
        "komparation-attr-bessere-loesung",
        "komparation-attr-bessere-bremse",
        "komparation-attr-aeltere-autos",
        "komparation-attr-aeltere-geraete",
        "komparation-attr-aeltere-haeuser"
      ]),
    },
    {
      "id": "komparation-sentences-learn",
      "title": "Речення з порівнянням",
      "objective": "Розберіть порядок слів у простих і двочастинних порівняльних реченнях.",
      "mode": "learn",
      "chapter": "Речення з порівнянням",
      "phase": "Вивчення",
      "progressId": "komparation-sentences-learn",
      cards: selectCards(cardsByKey, [
        "komparation-sent-auto",
        "komparation-sent-bruder",
        "komparation-sent-kaffee",
        "komparation-sent-park",
        "komparation-sent-winter",
        "komparation-sent-sommer-spanien",
        "komparation-sent-kuchen",
        "komparation-sent-kaffee-tee",
        "komparation-sent-auto-motorrad",
        "komparation-sent-haltestelle",
        "komparation-sent-gebaeude",
        "komparation-sent-tage",
        "komparation-sent-wie-gut",
        "komparation-sent-wie-schnell",
        "komparation-sent-wie-teuer",
        "komparation-sent-elsa-gertrud",
        "komparation-sent-anna-maria",
        "komparation-sent-juli-august"
      ]),
    },
    {
      "id": "komparation-sentences-practice",
      "title": "Побудова речень із порівнянням",
      "objective": "Перекладіть повне речення з порівнянням німецькою за підказкою.",
      "mode": "input",
      "chapter": "Речення з порівнянням",
      "phase": "Практика",
      "progressId": "komparation-sentences-practice",
      cards: selectCards(cardsByKey, [
        "komparation-sent-auto",
        "komparation-sent-bruder",
        "komparation-sent-kaffee",
        "komparation-sent-park",
        "komparation-sent-winter",
        "komparation-sent-sommer-spanien",
        "komparation-sent-kuchen",
        "komparation-sent-kaffee-tee",
        "komparation-sent-auto-motorrad",
        "komparation-sent-haltestelle",
        "komparation-sent-gebaeude",
        "komparation-sent-tage",
        "komparation-sent-wie-gut",
        "komparation-sent-wie-schnell",
        "komparation-sent-wie-teuer",
        "komparation-sent-elsa-gertrud",
        "komparation-sent-anna-maria",
        "komparation-sent-juli-august"
      ]),
    },
  ],
};
