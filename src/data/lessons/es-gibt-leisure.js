import { selectCards } from "../shared.js";

const shared_0 = {"article":"das","word":"Kino","gender":"neuter","exampleWord":"Kino","plural":{"article":"die","word":"Kinos"}};
const shared_1 = {"article":"das","word":"Theater","gender":"neuter","exampleWord":"Theater","plural":{"article":"die","word":"Theater"}};
const shared_2 = {"article":"das","word":"Museum","gender":"neuter","exampleWord":"Museum","plural":{"article":"die","word":"Museen"}};
const shared_3 = {"article":"das","word":"Café","gender":"neuter","exampleWord":"Café","plural":{"article":"die","word":"Cafés"}};
const shared_4 = {"article":"die","word":"Ausstellung","gender":"feminine","exampleWord":"Ausstellung","plural":{"article":"die","word":"Ausstellungen"}};
const shared_5 = {"article":"die","word":"Disco","gender":"feminine","exampleWord":"Disco","plural":{"article":"die","word":"Discos"}};
const shared_6 = {"article":"das","word":"Schwimmbad","gender":"neuter","exampleWord":"Schwimmbad","plural":{"article":"die","word":"Schwimmbäder"}};
const shared_7 = {"article":"das","word":"Konzert","gender":"neuter","exampleWord":"Konzert","plural":{"article":"die","word":"Konzerte"}};
const shared_8 = {"article":"die","word":"Kneipe","gender":"feminine","exampleWord":"Kneipe","plural":{"article":"die","word":"Kneipen"}};
const shared_9 = {"article":"das","word":"Restaurant","gender":"neuter","exampleWord":"Restaurant","plural":{"article":"die","word":"Restaurants"}};
const shared_10 = {"article":"die","word":"Bar","gender":"feminine","exampleWord":"Bar","plural":{"article":"die","word":"Bars"}};

const cardsByKey = {
  "es-gibt-pattern-learn:es-gibt-akkusativ:1dbhw4w:recall:oga8jh": {"word":"Es gibt + Akkusativ","translation":"є / існує + знахідний відмінок","category":"GRAMMAR · ES GIBT","example":"In meiner Stadt gibt es ein Kino.","exampleTranslation":"У моєму місті є кінотеатр.","id":"es-gibt-pattern-learn:es-gibt-akkusativ:1dbhw4w:recall:oga8jh","targetId":"es-gibt-pattern-learn:es-gibt-akkusativ:1dbhw4w","type":"recall","promptText":"є / існує + знахідний відмінок","response":{"mode":"text","scope":"phrase","accepted":["Es gibt + Akkusativ"],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-learn:es-gibt-einen-park:bj9vjb:recall:19wmldi": {"word":"Es gibt einen Park.","translation":"Є парк.","category":"GRAMMAR · MASKULINUM","example":"Im Zentrum gibt es einen Park.","exampleTranslation":"У центрі є парк.","noun":{"article":"der","word":"Park","gender":"masculine","exampleWord":"Park"},"picture":"national-park","id":"es-gibt-pattern-learn:es-gibt-einen-park:bj9vjb:recall:19wmldi","targetId":"es-gibt-pattern-learn:es-gibt-einen-park:bj9vjb","type":"recall","promptText":"Є парк.","response":{"mode":"text","scope":"phrase","accepted":["Es gibt einen Park."],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-learn:es-gibt-eine-ausstellung:su0rfh:recall:k3kpy": {"word":"Es gibt eine Ausstellung.","translation":"Є виставка.","category":"GRAMMAR · FEMININUM","example":"Heute gibt es eine Ausstellung im Museum.","exampleTranslation":"Сьогодні в музеї є виставка.","noun":{"article":"die","word":"Ausstellung","gender":"feminine","exampleWord":"Ausstellung"},"picture":"framed-picture","id":"es-gibt-pattern-learn:es-gibt-eine-ausstellung:su0rfh:recall:k3kpy","targetId":"es-gibt-pattern-learn:es-gibt-eine-ausstellung:su0rfh","type":"recall","promptText":"Є виставка.","response":{"mode":"text","scope":"phrase","accepted":["Es gibt eine Ausstellung."],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-learn:es-gibt-ein-cafe:1dnjhgc:recall:23nakh": {"word":"Es gibt ein Café.","translation":"Є кафе.","category":"GRAMMAR · NEUTRUM","example":"Neben dem Museum gibt es ein Café.","exampleTranslation":"Поруч із музеєм є кафе.","noun":{"article":"das","word":"Café","gender":"neuter","exampleWord":"Café"},"picture":"hot-beverage","id":"es-gibt-pattern-learn:es-gibt-ein-cafe:1dnjhgc:recall:23nakh","targetId":"es-gibt-pattern-learn:es-gibt-ein-cafe:1dnjhgc","type":"recall","promptText":"Є кафе.","response":{"mode":"text","scope":"phrase","accepted":["Es gibt ein Café."],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-learn:es-gibt-viele-cafes:wypt53:recall:odn14": {"word":"Es gibt viele Cafés.","translation":"Є багато кафе.","category":"GRAMMAR · PLURAL","example":"In Berlin gibt es viele Cafés.","exampleTranslation":"У Берліні є багато кафе.","noun":{"article":"die","word":"Cafés","gender":"plural","exampleWord":"Cafés"},"picture":"hot-beverage","id":"es-gibt-pattern-learn:es-gibt-viele-cafes:wypt53:recall:odn14","targetId":"es-gibt-pattern-learn:es-gibt-viele-cafes:wypt53","type":"recall","promptText":"Є багато кафе.","response":{"mode":"text","scope":"phrase","accepted":["Es gibt viele Cafés."],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-practice:gibt:s84zt7:cloze:1ndm7vk": {"word":"In meiner Stadt gibt es ein Kino.","translation":"У моєму місті є кінотеатр.","category":"ES GIBT · LÜCKENTEXT","prompt":"In meiner Stadt ___ es ein Kino.","exampleTranslation":"Доповни речення правильною формою.","answer":"gibt","answerTranslation":"є","practiceType":"cloze","id":"es-gibt-pattern-practice:gibt:s84zt7:cloze:1ndm7vk","targetId":"es-gibt-pattern-practice:gibt:s84zt7","type":"cloze","explanation":"«Є, існує» — es gibt; geben змінює e → i: es gibt. Через інверсію дієслово стоїть на другому місці, es — після нього.","promptText":"In meiner Stadt ___ es ein Kino.","response":{"mode":"text","scope":"word","accepted":["gibt"],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-practice:einen:14bpo3i:cloze:mn08px": {"word":"Im Zentrum gibt es einen Park.","translation":"У центрі є парк.","category":"ES GIBT · LÜCKENTEXT","prompt":"Im Zentrum gibt es ___ Park.","exampleTranslation":"Доповни речення правильною формою.","answer":"einen","answerTranslation":"парк (Akkusativ)","practiceType":"cloze","noun":{"article":"der","word":"Park","gender":"masculine","exampleWord":"Park"},"id":"es-gibt-pattern-practice:einen:14bpo3i:cloze:mn08px","targetId":"es-gibt-pattern-practice:einen:14bpo3i","type":"cloze","explanation":"Після es gibt іменник стоїть в Akkusativ. Park чоловічого роду (der Park), тому ein → einen.","promptText":"Im Zentrum gibt es ___ Park.","response":{"mode":"text","scope":"word","accepted":["einen"],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-practice:eine:14rfkf1:cloze:6ormz5": {"word":"Heute gibt es eine Ausstellung.","translation":"Сьогодні є виставка.","category":"ES GIBT · LÜCKENTEXT","prompt":"Heute gibt es ___ Ausstellung.","exampleTranslation":"Доповни речення правильною формою.","answer":"eine","answerTranslation":"виставка (Akkusativ)","practiceType":"cloze","noun":{"article":"die","word":"Ausstellung","gender":"feminine","exampleWord":"Ausstellung"},"id":"es-gibt-pattern-practice:eine:14rfkf1:cloze:6ormz5","targetId":"es-gibt-pattern-practice:eine:14rfkf1","type":"cloze","explanation":"Після es gibt — Akkusativ. Ausstellung жіночого роду (die Ausstellung), тому eine, як і в Nominativ.","promptText":"Heute gibt es ___ Ausstellung.","response":{"mode":"text","scope":"word","accepted":["eine"],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-practice:ein:uh2rr5:cloze:zhld4g": {"word":"Neben dem Museum gibt es ein Café.","translation":"Поруч із музеєм є кафе.","category":"ES GIBT · LÜCKENTEXT","prompt":"Neben dem Museum gibt es ___ Café.","exampleTranslation":"Доповни речення правильною формою.","answer":"ein","answerTranslation":"кафе (Akkusativ)","practiceType":"cloze","noun":{"article":"das","word":"Café","gender":"neuter","exampleWord":"Café"},"id":"es-gibt-pattern-practice:ein:uh2rr5:cloze:zhld4g","targetId":"es-gibt-pattern-practice:ein:uh2rr5","type":"cloze","explanation":"Після es gibt — Akkusativ. Café середнього роду (das Café), тому ein без закінчення.","promptText":"Neben dem Museum gibt es ___ Café.","response":{"mode":"text","scope":"word","accepted":["ein"],"caseSensitive":false,"punctuationSensitive":false}},
  "es-gibt-pattern-practice:viele:1p3g9ow:cloze:acsnw1": {"word":"In der Stadt gibt es viele Restaurants.","translation":"У місті є багато ресторанів.","category":"ES GIBT · LÜCKENTEXT","prompt":"In der Stadt gibt es ___ Restaurants.","exampleTranslation":"Доповни речення правильною формою.","answer":"viele","answerTranslation":"багато","practiceType":"cloze","noun":{"article":"die","word":"Restaurants","gender":"plural","exampleWord":"Restaurants"},"id":"es-gibt-pattern-practice:viele:1p3g9ow:cloze:acsnw1","targetId":"es-gibt-pattern-practice:viele:1p3g9ow","type":"cloze","explanation":"Restaurants — множина, а ein у множині не вживається. «Багато» перед іменником у множині — viele.","promptText":"In der Stadt gibt es ___ Restaurants.","response":{"mode":"text","scope":"word","accepted":["viele"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:das-kino-die-kinos:1g01338:recall:1leaovp": {"word":"das Kino / die Kinos","translation":"кінотеатр / кінотеатри","category":"FREIZEIT · ORT","example":"Am Samstag gehen wir ins Kino.","exampleTranslation":"У суботу ми йдемо в кіно.","noun":shared_0,"picture":"clapper-board","id":"leisure-places-learn:das-kino-die-kinos:1g01338:recall:1leaovp","targetId":"leisure-places-learn:das-kino-die-kinos:1g01338","type":"recall","promptText":"кінотеатр / кінотеатри","response":{"mode":"text","scope":"phrase","accepted":["das Kino / die Kinos"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:das-theater-die-theater:20xm18:recall:1vecp3x": {"word":"das Theater / die Theater","translation":"театр / театри","category":"FREIZEIT · ORT","example":"Das Theater ist neben dem Museum.","exampleTranslation":"Театр поруч із музеєм.","noun":shared_1,"picture":"performing-arts","id":"leisure-places-learn:das-theater-die-theater:20xm18:recall:1vecp3x","targetId":"leisure-places-learn:das-theater-die-theater:20xm18","type":"recall","promptText":"театр / театри","response":{"mode":"text","scope":"phrase","accepted":["das Theater / die Theater"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:das-museum-die-museen:8pczqo:recall:130g6lj": {"word":"das Museum / die Museen","translation":"музей / музеї","category":"FREIZEIT · ORT","example":"Das Museum ist sehr interessant.","exampleTranslation":"Музей дуже цікавий.","noun":shared_2,"picture":"classical-building","id":"leisure-places-learn:das-museum-die-museen:8pczqo:recall:130g6lj","targetId":"leisure-places-learn:das-museum-die-museen:8pczqo","type":"recall","promptText":"музей / музеї","response":{"mode":"text","scope":"phrase","accepted":["das Museum / die Museen"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:das-cafe-die-cafes:1b8g36z:recall:bx47ma": {"word":"das Café / die Cafés","translation":"кафе / кафе","category":"FREIZEIT · ORT","example":"Wir treffen uns im Café.","exampleTranslation":"Ми зустрічаємося в кафе.","noun":shared_3,"picture":"hot-beverage","id":"leisure-places-learn:das-cafe-die-cafes:1b8g36z:recall:bx47ma","targetId":"leisure-places-learn:das-cafe-die-cafes:1b8g36z","type":"recall","promptText":"кафе / кафе","response":{"mode":"text","scope":"phrase","accepted":["das Café / die Cafés"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:die-ausstellung-die-ausstellungen:l2gzjt:recall:nba9uc": {"word":"die Ausstellung / die Ausstellungen","translation":"виставка / виставки","category":"FREIZEIT · ORT","example":"Die Ausstellung im Museum ist interessant.","exampleTranslation":"Виставка в музеї цікава.","noun":shared_4,"picture":"framed-picture","id":"leisure-places-learn:die-ausstellung-die-ausstellungen:l2gzjt:recall:nba9uc","targetId":"leisure-places-learn:die-ausstellung-die-ausstellungen:l2gzjt","type":"recall","promptText":"виставка / виставки","response":{"mode":"text","scope":"phrase","accepted":["die Ausstellung / die Ausstellungen"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:die-disco-die-discos:srx6oh:recall:1a7u9qm": {"word":"die Disco / die Discos","translation":"дискотека / дискотеки","category":"FREIZEIT · ORT","example":"In der Disco tanzt man.","exampleTranslation":"На дискотеці танцюють.","noun":shared_5,"picture":"mirror-ball","id":"leisure-places-learn:die-disco-die-discos:srx6oh:recall:1a7u9qm","targetId":"leisure-places-learn:die-disco-die-discos:srx6oh","type":"recall","promptText":"дискотека / дискотеки","response":{"mode":"text","scope":"phrase","accepted":["die Disco / die Discos"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:das-schwimmbad-die-schwimmbader:1ci4foj:recall:1vwp2fa": {"word":"das Schwimmbad / die Schwimmbäder","translation":"басейн / басейни","category":"FREIZEIT · ORT","example":"Im Schwimmbad kann man schwimmen.","exampleTranslation":"У басейні можна плавати.","noun":shared_6,"picture":"person-swimming","id":"leisure-places-learn:das-schwimmbad-die-schwimmbader:1ci4foj:recall:1vwp2fa","targetId":"leisure-places-learn:das-schwimmbad-die-schwimmbader:1ci4foj","type":"recall","promptText":"басейн / басейни","response":{"mode":"text","scope":"phrase","accepted":["das Schwimmbad / die Schwimmbäder"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:das-konzert-die-konzerte:9kb4o5:recall:f99hr8": {"word":"das Konzert / die Konzerte","translation":"концерт / концерти","category":"FREIZEIT · ORT","example":"Das Konzert beginnt um acht Uhr.","exampleTranslation":"Концерт починається о восьмій годині.","noun":shared_7,"picture":"musical-notes","id":"leisure-places-learn:das-konzert-die-konzerte:9kb4o5:recall:f99hr8","targetId":"leisure-places-learn:das-konzert-die-konzerte:9kb4o5","type":"recall","promptText":"концерт / концерти","response":{"mode":"text","scope":"phrase","accepted":["das Konzert / die Konzerte"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:die-kneipe-die-kneipen:9k7yo6:recall:hpvddb": {"word":"die Kneipe / die Kneipen","translation":"паб / паби","category":"FREIZEIT · ORT","example":"Die Kneipe ist am Abend voll.","exampleTranslation":"Паб увечері повний.","noun":shared_8,"picture":"beer-mug","id":"leisure-places-learn:die-kneipe-die-kneipen:9k7yo6:recall:hpvddb","targetId":"leisure-places-learn:die-kneipe-die-kneipen:9k7yo6","type":"recall","promptText":"паб / паби","response":{"mode":"text","scope":"phrase","accepted":["die Kneipe / die Kneipen"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:das-restaurant-die-restaurants:bpa5zo:recall:17jqlll": {"word":"das Restaurant / die Restaurants","translation":"ресторан / ресторани","category":"FREIZEIT · ORT","example":"Im Restaurant möchten wir essen.","exampleTranslation":"У ресторані ми хотіли б поїсти.","noun":shared_9,"picture":"fork-and-knife-with-plate","id":"leisure-places-learn:das-restaurant-die-restaurants:bpa5zo:recall:17jqlll","targetId":"leisure-places-learn:das-restaurant-die-restaurants:bpa5zo","type":"recall","promptText":"ресторан / ресторани","response":{"mode":"text","scope":"phrase","accepted":["das Restaurant / die Restaurants"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-places-learn:die-bar-die-bars:nzl5wz:recall:m17x0g": {"word":"die Bar / die Bars","translation":"бар / бари","category":"FREIZEIT · ORT","example":"Die Bar ist bis Mitternacht geöffnet.","exampleTranslation":"Бар відкритий до опівночі.","noun":shared_10,"picture":"cocktail-glass","id":"leisure-places-learn:die-bar-die-bars:nzl5wz:recall:m17x0g","targetId":"leisure-places-learn:die-bar-die-bars:nzl5wz","type":"recall","promptText":"бар / бари","response":{"mode":"text","scope":"phrase","accepted":["die Bar / die Bars"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:besuchen:1e8b41q:recall:1a7md9t": {"word":"besuchen","translation":"відвідувати","category":"FREIZEIT · AKTION","example":"Wir besuchen am Sonntag das Museum.","exampleTranslation":"У неділю ми відвідуємо музей.","id":"leisure-activities-learn:besuchen:1e8b41q:recall:1a7md9t","targetId":"leisure-activities-learn:besuchen:1e8b41q","type":"recall","promptText":"відвідувати","response":{"mode":"text","scope":"word","accepted":["besuchen"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:ins-kino-gehen:1oznyup:recall:1cwu089": {"word":"ins Kino gehen","translation":"ходити в кіно","category":"FREIZEIT · AKTION","example":"Ich gehe gern ins Kino.","exampleTranslation":"Я охоче ходжу в кіно.","noun":{"article":"das","word":"Kino","gender":"neuter","exampleWord":"Kino"},"picture":"clapper-board","id":"leisure-activities-learn:ins-kino-gehen:1oznyup:recall:1cwu089","targetId":"leisure-activities-learn:ins-kino-gehen:1oznyup","type":"recall","promptText":"ходити в кіно","response":{"mode":"text","scope":"phrase","accepted":["ins Kino gehen"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:ein-konzert-besuchen:dwjp4o:recall:uivt4v": {"word":"ein Konzert besuchen","translation":"відвідувати концерт","category":"FREIZEIT · AKTION","example":"Sie besuchen heute ein Konzert.","exampleTranslation":"Вони сьогодні відвідують концерт.","noun":{"article":"das","word":"Konzert","gender":"neuter","exampleWord":"Konzert"},"picture":"musical-notes","id":"leisure-activities-learn:ein-konzert-besuchen:dwjp4o:recall:uivt4v","targetId":"leisure-activities-learn:ein-konzert-besuchen:dwjp4o","type":"recall","promptText":"відвідувати концерт","response":{"mode":"text","scope":"phrase","accepted":["ein Konzert besuchen"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:im-cafe-kaffee-trinken:1qolq9i:recall:l1h68d": {"word":"im Café Kaffee trinken","translation":"пити каву в кафе","category":"FREIZEIT · AKTION","example":"Im Café kann man Kaffee trinken.","exampleTranslation":"У кафе можна пити каву.","noun":{"article":"das","word":"Café","gender":"neuter","exampleWord":"Café"},"picture":"hot-beverage","id":"leisure-activities-learn:im-cafe-kaffee-trinken:1qolq9i:recall:l1h68d","targetId":"leisure-activities-learn:im-cafe-kaffee-trinken:1qolq9i","type":"recall","promptText":"пити каву в кафе","response":{"mode":"text","scope":"phrase","accepted":["im Café Kaffee trinken"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:das-geback:c27e1u:recall:129tz3a": {"word":"das Gebäck","translation":"випічка","category":"FREIZEIT · WORTSCHATZ","example":"Das Gebäck im Café ist lecker.","exampleTranslation":"Випічка в кафе смачна.","noun":{"article":"das","word":"Gebäck","gender":"neuter","exampleWord":"Gebäck"},"picture":"croissant","id":"leisure-activities-learn:das-geback:c27e1u:recall:129tz3a","targetId":"leisure-activities-learn:das-geback:c27e1u","type":"recall","promptText":"випічка","response":{"mode":"text","scope":"phrase","accepted":["das Gebäck"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:tanzen:13ycb29:recall:ifexdw": {"word":"tanzen","translation":"танцювати","category":"FREIZEIT · AKTION","example":"In der Disco tanzt man und hört Musik.","exampleTranslation":"На дискотеці танцюють і слухають музику.","picture":"woman-dancing","id":"leisure-activities-learn:tanzen:13ycb29:recall:ifexdw","targetId":"leisure-activities-learn:tanzen:13ycb29","type":"recall","promptText":"танцювати","response":{"mode":"text","scope":"word","accepted":["tanzen"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:interessant:8xz18i:recall:1znzk3": {"word":"interessant","translation":"цікавий","category":"FREIZEIT · BESCHREIBUNG","example":"Das Museum ist interessant.","exampleTranslation":"Музей цікавий.","id":"leisure-activities-learn:interessant:8xz18i:recall:1znzk3","targetId":"leisure-activities-learn:interessant:8xz18i","type":"recall","promptText":"цікавий","response":{"mode":"text","scope":"word","accepted":["interessant"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:langweilig:1hq0jp6:recall:v4r7as": {"word":"langweilig","translation":"нудний","category":"FREIZEIT · BESCHREIBUNG","example":"Der Film ist langweilig.","exampleTranslation":"Фільм нудний.","id":"leisure-activities-learn:langweilig:1hq0jp6:recall:v4r7as","targetId":"leisure-activities-learn:langweilig:1hq0jp6","type":"recall","promptText":"нудний","response":{"mode":"text","scope":"word","accepted":["langweilig"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:denn:13rys38:recall:s4t5y2": {"word":"denn","translation":"тому що","category":"FREIZEIT · KONJUNKTION","example":"Ich gehe ins Kino, denn der Film ist interessant.","exampleTranslation":"Я йду в кіно, тому що фільм цікавий.","id":"leisure-activities-learn:denn:13rys38:recall:s4t5y2","targetId":"leisure-activities-learn:denn:13rys38","type":"recall","promptText":"тому що","response":{"mode":"text","scope":"word","accepted":["denn"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:ein-paar:lxd2y6:recall:1xsg3rf": {"word":"ein paar","translation":"кілька","category":"FREIZEIT · MENGE","example":"Es gibt ein paar Cafés in der Straße.","exampleTranslation":"На вулиці є кілька кафе.","id":"leisure-activities-learn:ein-paar:lxd2y6:recall:1xsg3rf","targetId":"leisure-activities-learn:ein-paar:lxd2y6","type":"recall","promptText":"кілька","response":{"mode":"text","scope":"phrase","accepted":["ein paar"],"caseSensitive":false,"punctuationSensitive":false}},
  "leisure-activities-learn:das-ganze-jahr:5327mg:recall:1a2af13": {"word":"das ganze Jahr","translation":"увесь рік","category":"FREIZEIT · ZEIT","example":"Das Schwimmbad ist das ganze Jahr geöffnet.","exampleTranslation":"Басейн відкритий увесь рік.","noun":{"article":"das","word":"Jahr","gender":"neuter","exampleWord":"Jahr"},"id":"leisure-activities-learn:das-ganze-jahr:5327mg:recall:1a2af13","targetId":"leisure-activities-learn:das-ganze-jahr:5327mg","type":"recall","promptText":"увесь рік","response":{"mode":"text","scope":"phrase","accepted":["das ganze Jahr"],"caseSensitive":false,"punctuationSensitive":false}},
  "photo-description-learn:auf-dem-foto:11nogiq:recall:17mr1w3": {"word":"auf dem Foto","translation":"на фотографії","category":"FOTOBESCHREIBUNG · ORT","example":"Auf dem Foto sind zwei Menschen.","exampleTranslation":"На фотографії двоє людей.","noun":{"article":"das","word":"Foto","gender":"neuter","exampleWord":"Foto"},"picture":"camera-with-flash","id":"photo-description-learn:auf-dem-foto:11nogiq:recall:17mr1w3","targetId":"photo-description-learn:auf-dem-foto:11nogiq","type":"recall","promptText":"на фотографії","response":{"mode":"text","scope":"phrase","accepted":["auf dem Foto"],"caseSensitive":false,"punctuationSensitive":false}},
  "photo-description-learn:denken:138rr9g:recall:sq16qn": {"word":"denken","translation":"думати","category":"FOTOBESCHREIBUNG · VERB","example":"Der Mann denkt an seine Familie.","exampleTranslation":"Чоловік думає про свою сім'ю.","picture":"thinking-face","id":"photo-description-learn:denken:138rr9g:recall:sq16qn","targetId":"photo-description-learn:denken:138rr9g","type":"recall","promptText":"думати","response":{"mode":"text","scope":"word","accepted":["denken"],"caseSensitive":false,"punctuationSensitive":false}},
  "photo-description-learn:der-mensch-die-menschen:1w9yt2r:recall:10kduqb": {"word":"der Mensch / die Menschen","translation":"людина / люди","category":"FOTOBESCHREIBUNG · PERSON","example":"Die Menschen stehen vor dem Museum.","exampleTranslation":"Люди стоять перед музеєм.","noun":{"article":"der","word":"Mensch","gender":"masculine","plural":{"article":"die","word":"Menschen","exampleWord":"Menschen"}},"picture":"bust-in-silhouette","id":"photo-description-learn:der-mensch-die-menschen:1w9yt2r:recall:10kduqb","targetId":"photo-description-learn:der-mensch-die-menschen:1w9yt2r","type":"recall","promptText":"людина / люди","response":{"mode":"text","scope":"phrase","accepted":["der Mensch / die Menschen"],"caseSensitive":false,"punctuationSensitive":false}},
  "photo-description-learn:etwas:h8mbh1:recall:1fhay9z": {"word":"etwas","translation":"щось","category":"FOTOBESCHREIBUNG · PRONOMEN","example":"Die Frau sucht etwas in ihrer Tasche.","exampleTranslation":"Жінка шукає щось у своїй сумці.","id":"photo-description-learn:etwas:h8mbh1:recall:1fhay9z","targetId":"photo-description-learn:etwas:h8mbh1","type":"recall","promptText":"щось","response":{"mode":"text","scope":"word","accepted":["etwas"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"Es gibt + Akkusativ","translation":"є / існує + знахідний відмінок","category":"GRAMMAR · ES GIBT","example":"In meiner Stadt gibt es ein Kino.","exampleTranslation":"У моєму місті є кінотеатр."},
  {"word":"Es gibt einen Park.","translation":"Є парк.","category":"GRAMMAR · MASKULINUM","example":"Im Zentrum gibt es einen Park.","exampleTranslation":"У центрі є парк.","noun":{"article":"der","word":"Park","gender":"masculine","exampleWord":"Park"},"picture":"national-park"},
  {"word":"Es gibt eine Ausstellung.","translation":"Є виставка.","category":"GRAMMAR · FEMININUM","example":"Heute gibt es eine Ausstellung im Museum.","exampleTranslation":"Сьогодні в музеї є виставка.","noun":{"article":"die","word":"Ausstellung","gender":"feminine","exampleWord":"Ausstellung"},"picture":"framed-picture"},
  {"word":"Es gibt ein Café.","translation":"Є кафе.","category":"GRAMMAR · NEUTRUM","example":"Neben dem Museum gibt es ein Café.","exampleTranslation":"Поруч із музеєм є кафе.","noun":{"article":"das","word":"Café","gender":"neuter","exampleWord":"Café"},"picture":"hot-beverage"},
  {"word":"Es gibt viele Cafés.","translation":"Є багато кафе.","category":"GRAMMAR · PLURAL","example":"In Berlin gibt es viele Cafés.","exampleTranslation":"У Берліні є багато кафе.","noun":{"article":"die","word":"Cafés","gender":"plural","exampleWord":"Cafés"},"picture":"hot-beverage"},
  {"word":"das Kino / die Kinos","translation":"кінотеатр / кінотеатри","category":"FREIZEIT · ORT","example":"Am Samstag gehen wir ins Kino.","exampleTranslation":"У суботу ми йдемо в кіно.","noun":shared_0,"picture":"clapper-board"},
  {"word":"das Theater / die Theater","translation":"театр / театри","category":"FREIZEIT · ORT","example":"Das Theater ist neben dem Museum.","exampleTranslation":"Театр поруч із музеєм.","noun":shared_1,"picture":"performing-arts"},
  {"word":"das Museum / die Museen","translation":"музей / музеї","category":"FREIZEIT · ORT","example":"Das Museum ist sehr interessant.","exampleTranslation":"Музей дуже цікавий.","noun":shared_2,"picture":"classical-building"},
  {"word":"das Café / die Cafés","translation":"кафе / кафе","category":"FREIZEIT · ORT","example":"Wir treffen uns im Café.","exampleTranslation":"Ми зустрічаємося в кафе.","noun":shared_3,"picture":"hot-beverage"},
  {"word":"die Ausstellung / die Ausstellungen","translation":"виставка / виставки","category":"FREIZEIT · ORT","example":"Die Ausstellung im Museum ist interessant.","exampleTranslation":"Виставка в музеї цікава.","noun":shared_4,"picture":"framed-picture"},
  {"word":"die Disco / die Discos","translation":"дискотека / дискотеки","category":"FREIZEIT · ORT","example":"In der Disco tanzt man.","exampleTranslation":"На дискотеці танцюють.","noun":shared_5,"picture":"mirror-ball"},
  {"word":"das Schwimmbad / die Schwimmbäder","translation":"басейн / басейни","category":"FREIZEIT · ORT","example":"Im Schwimmbad kann man schwimmen.","exampleTranslation":"У басейні можна плавати.","noun":shared_6,"picture":"person-swimming"},
  {"word":"das Konzert / die Konzerte","translation":"концерт / концерти","category":"FREIZEIT · ORT","example":"Das Konzert beginnt um acht Uhr.","exampleTranslation":"Концерт починається о восьмій годині.","noun":shared_7,"picture":"musical-notes"},
  {"word":"die Kneipe / die Kneipen","translation":"паб / паби","category":"FREIZEIT · ORT","example":"Die Kneipe ist am Abend voll.","exampleTranslation":"Паб увечері повний.","noun":shared_8,"picture":"beer-mug"},
  {"word":"das Restaurant / die Restaurants","translation":"ресторан / ресторани","category":"FREIZEIT · ORT","example":"Im Restaurant möchten wir essen.","exampleTranslation":"У ресторані ми хотіли б поїсти.","noun":shared_9,"picture":"fork-and-knife-with-plate"},
  {"word":"die Bar / die Bars","translation":"бар / бари","category":"FREIZEIT · ORT","example":"Die Bar ist bis Mitternacht geöffnet.","exampleTranslation":"Бар відкритий до опівночі.","noun":shared_10,"picture":"cocktail-glass"},
  {"word":"besuchen","translation":"відвідувати","category":"FREIZEIT · AKTION","example":"Wir besuchen am Sonntag das Museum.","exampleTranslation":"У неділю ми відвідуємо музей."},
  {"word":"ins Kino gehen","translation":"ходити в кіно","category":"FREIZEIT · AKTION","example":"Ich gehe gern ins Kino.","exampleTranslation":"Я охоче ходжу в кіно.","noun":{"article":"das","word":"Kino","gender":"neuter","exampleWord":"Kino"},"picture":"clapper-board"},
  {"word":"ein Konzert besuchen","translation":"відвідувати концерт","category":"FREIZEIT · AKTION","example":"Sie besuchen heute ein Konzert.","exampleTranslation":"Вони сьогодні відвідують концерт.","noun":{"article":"das","word":"Konzert","gender":"neuter","exampleWord":"Konzert"},"picture":"musical-notes"},
  {"word":"im Café Kaffee trinken","translation":"пити каву в кафе","category":"FREIZEIT · AKTION","example":"Im Café kann man Kaffee trinken.","exampleTranslation":"У кафе можна пити каву.","noun":{"article":"das","word":"Café","gender":"neuter","exampleWord":"Café"},"picture":"hot-beverage"},
  {"word":"das Gebäck","translation":"випічка","category":"FREIZEIT · WORTSCHATZ","example":"Das Gebäck im Café ist lecker.","exampleTranslation":"Випічка в кафе смачна.","noun":{"article":"das","word":"Gebäck","gender":"neuter","exampleWord":"Gebäck"},"picture":"croissant"},
  {"word":"tanzen","translation":"танцювати","category":"FREIZEIT · AKTION","example":"In der Disco tanzt man und hört Musik.","exampleTranslation":"На дискотеці танцюють і слухають музику.","picture":"woman-dancing"},
  {"word":"interessant","translation":"цікавий","category":"FREIZEIT · BESCHREIBUNG","example":"Das Museum ist interessant.","exampleTranslation":"Музей цікавий."},
  {"word":"langweilig","translation":"нудний","category":"FREIZEIT · BESCHREIBUNG","example":"Der Film ist langweilig.","exampleTranslation":"Фільм нудний."},
  {"word":"denn","translation":"тому що","category":"FREIZEIT · KONJUNKTION","example":"Ich gehe ins Kino, denn der Film ist interessant.","exampleTranslation":"Я йду в кіно, тому що фільм цікавий."},
  {"word":"ein paar","translation":"кілька","category":"FREIZEIT · MENGE","example":"Es gibt ein paar Cafés in der Straße.","exampleTranslation":"На вулиці є кілька кафе."},
  {"word":"das ganze Jahr","translation":"увесь рік","category":"FREIZEIT · ZEIT","example":"Das Schwimmbad ist das ganze Jahr geöffnet.","exampleTranslation":"Басейн відкритий увесь рік.","noun":{"article":"das","word":"Jahr","gender":"neuter","exampleWord":"Jahr"}}
];

export default {
  "title": "Місто й дозвілля: es gibt",
  "label": "Місто й дозвілля: es gibt",
  "badge": "gibt",
  "tip": "Use Es gibt to say that something exists; the noun after it is in the accusative.",
  "guide": {
    "title": "Es gibt і місця для дозвілля",
    "intro": "За допомогою Es gibt можна сказати, що в місті або в певному місці щось є. Далі вивчайте назви місць разом з артиклем і вислови про дозвілля.",
    "rules": [
      {
        "title": "Es gibt означає «є»",
        "detail": "Цей вираз уживається як в однині, так і в множині. Es не перекладається окремо.",
        "formula": "Es gibt ein Kino. · Es gibt viele Cafés."
      },
      {
        "title": "Після Es gibt - Akkusativ",
        "detail": "Неозначений артикль чоловічого роду змінюється з ein на einen; жіночий і середній рід залишаються без змін.",
        "formula": "einen Park · eine Ausstellung · ein Café",
        "table": {
          "columns": [
            {
              "label": "der",
              "gender": "masculine"
            },
            {
              "label": "das",
              "gender": "neuter"
            },
            {
              "label": "die",
              "gender": "feminine"
            }
          ],
          "rows": [
            {
              "label": "Nom.",
              "title": "Nominativ",
              "cells": [
                "—",
                "—",
                "-e"
              ]
            },
            {
              "label": "Akk.",
              "title": "Akkusativ",
              "cells": [
                "-en",
                "—",
                "-e"
              ]
            }
          ],
          "highlights": [
            {
              "row": 1,
              "column": 0
            }
          ],
          "note": "Закінчення додається до неозначеного артикля. Змінюється лише чоловічий рід. У множині неозначеного артикля немає."
        }
      },
      {
        "title": "Вивчайте місця з артиклем",
        "detail": "Запам'ятовуйте рід і форму множини разом зі словом.",
        "formula": "das Museum - die Museen · die Bar - die Bars",
        "visual": {
          "pictures": [
            {
              "picture": "classical-building",
              "noun": shared_2
            },
            {
              "picture": "cocktail-glass",
              "noun": shared_10
            }
          ]
        }
      },
      {
        "title": "Man для загальних дій",
        "detail": "Man означає «людина / люди» в загальному значенні та має форму дієслова третьої особи однини.",
        "formula": "Im Café kann man Kaffee trinken. · In der Disco tanzt man."
      },
      {
        "title": "Denn пояснює причину",
        "detail": "Denn означає «тому що». Після нього порядок слів у простому реченні не змінюється.",
        "formula": "Ich gehe ins Kino, denn der Film ist interessant."
      }
    ]
  },
  "id": "es-gibt-leisure",
  "catalog": {"title":"Місто й дозвілля: es gibt","germanTitle":"Stadt und Freizeit: es gibt","outcome":"Описувати місця, заняття й можливості для дозвілля в місті.","className":"Граматика"},
  cards,
  stages: [
    {
      "id": "es-gibt-pattern-learn",
      "title": "Вивчення es gibt",
      "objective": "Уживайте es gibt, щоб повідомити про наявність місця або предмета. Зверніть увагу на артикль в Akkusativ після нього.",
      "mode": "learn",
      "chapter": "Конструкція es gibt",
      "phase": "Вивчення",
      "progressId": "es-gibt-pattern-learn",
      cards: selectCards(cardsByKey, [
        "es-gibt-pattern-learn:es-gibt-akkusativ:1dbhw4w:recall:oga8jh",
        "es-gibt-pattern-learn:es-gibt-einen-park:bj9vjb:recall:19wmldi",
        "es-gibt-pattern-learn:es-gibt-eine-ausstellung:su0rfh:recall:k3kpy",
        "es-gibt-pattern-learn:es-gibt-ein-cafe:1dnjhgc:recall:23nakh",
        "es-gibt-pattern-learn:es-gibt-viele-cafes:wypt53:recall:odn14"
      ]),
    },
    {
      "id": "es-gibt-pattern-practice",
      "title": "Практика es gibt",
      "objective": "Доповніть речення словом gibt або правильним артиклем в Akkusativ після es gibt.",
      "mode": "input",
      "chapter": "Конструкція es gibt",
      "phase": "Практика",
      "progressId": "es-gibt-pattern-practice",
      cards: selectCards(cardsByKey, [
        "es-gibt-pattern-practice:gibt:s84zt7:cloze:1ndm7vk",
        "es-gibt-pattern-practice:einen:14bpo3i:cloze:mn08px",
        "es-gibt-pattern-practice:eine:14rfkf1:cloze:6ormz5",
        "es-gibt-pattern-practice:ein:uh2rr5:cloze:zhld4g",
        "es-gibt-pattern-practice:viele:1p3g9ow:cloze:acsnw1"
      ]),
    },
    {
      "id": "leisure-places-learn",
      "title": "Вивчення: місця для дозвілля",
      "objective": "Вивчіть кожне місце для дозвілля з артиклем і формою множини.",
      "mode": "learn",
      "chapter": "Місця для дозвілля",
      "phase": "Вивчення",
      "progressId": "leisure-places-learn",
      cards: selectCards(cardsByKey, [
        "leisure-places-learn:das-kino-die-kinos:1g01338:recall:1leaovp",
        "leisure-places-learn:das-theater-die-theater:20xm18:recall:1vecp3x",
        "leisure-places-learn:das-museum-die-museen:8pczqo:recall:130g6lj",
        "leisure-places-learn:das-cafe-die-cafes:1b8g36z:recall:bx47ma",
        "leisure-places-learn:die-ausstellung-die-ausstellungen:l2gzjt:recall:nba9uc",
        "leisure-places-learn:die-disco-die-discos:srx6oh:recall:1a7u9qm",
        "leisure-places-learn:das-schwimmbad-die-schwimmbader:1ci4foj:recall:1vwp2fa",
        "leisure-places-learn:das-konzert-die-konzerte:9kb4o5:recall:f99hr8",
        "leisure-places-learn:die-kneipe-die-kneipen:9k7yo6:recall:hpvddb",
        "leisure-places-learn:das-restaurant-die-restaurants:bpa5zo:recall:17jqlll",
        "leisure-places-learn:die-bar-die-bars:nzl5wz:recall:m17x0g"
      ]),
    },
    {
      "id": "leisure-places-recall",
      "title": "Практика: місця для дозвілля",
      "objective": "Напишіть відповідь німецькою за українським значенням. Вивчіть кожне місце для дозвілля з артиклем і формою множини.",
      "mode": "input",
      "chapter": "Місця для дозвілля",
      "phase": "Практика",
      "progressId": "leisure-places-recall",
      cards: selectCards(cardsByKey, [
        ["leisure-places-learn:das-kino-die-kinos:1g01338:recall:1leaovp",{"id":"leisure-places-recall:das-kino-die-kinos:1g01338:recall:1leaovp","targetId":"leisure-places-recall:das-kino-die-kinos:1g01338"}],
        ["leisure-places-learn:das-theater-die-theater:20xm18:recall:1vecp3x",{"id":"leisure-places-recall:das-theater-die-theater:20xm18:recall:1vecp3x","targetId":"leisure-places-recall:das-theater-die-theater:20xm18"}],
        ["leisure-places-learn:das-museum-die-museen:8pczqo:recall:130g6lj",{"id":"leisure-places-recall:das-museum-die-museen:8pczqo:recall:130g6lj","targetId":"leisure-places-recall:das-museum-die-museen:8pczqo"}],
        ["leisure-places-learn:das-cafe-die-cafes:1b8g36z:recall:bx47ma",{"id":"leisure-places-recall:das-cafe-die-cafes:1b8g36z:recall:bx47ma","targetId":"leisure-places-recall:das-cafe-die-cafes:1b8g36z"}],
        ["leisure-places-learn:die-ausstellung-die-ausstellungen:l2gzjt:recall:nba9uc",{"id":"leisure-places-recall:die-ausstellung-die-ausstellungen:l2gzjt:recall:nba9uc","targetId":"leisure-places-recall:die-ausstellung-die-ausstellungen:l2gzjt"}],
        ["leisure-places-learn:die-disco-die-discos:srx6oh:recall:1a7u9qm",{"id":"leisure-places-recall:die-disco-die-discos:srx6oh:recall:1a7u9qm","targetId":"leisure-places-recall:die-disco-die-discos:srx6oh"}],
        ["leisure-places-learn:das-schwimmbad-die-schwimmbader:1ci4foj:recall:1vwp2fa",{"id":"leisure-places-recall:das-schwimmbad-die-schwimmbader:1ci4foj:recall:1vwp2fa","targetId":"leisure-places-recall:das-schwimmbad-die-schwimmbader:1ci4foj"}],
        ["leisure-places-learn:das-konzert-die-konzerte:9kb4o5:recall:f99hr8",{"id":"leisure-places-recall:das-konzert-die-konzerte:9kb4o5:recall:f99hr8","targetId":"leisure-places-recall:das-konzert-die-konzerte:9kb4o5"}],
        ["leisure-places-learn:die-kneipe-die-kneipen:9k7yo6:recall:hpvddb",{"id":"leisure-places-recall:die-kneipe-die-kneipen:9k7yo6:recall:hpvddb","targetId":"leisure-places-recall:die-kneipe-die-kneipen:9k7yo6"}],
        ["leisure-places-learn:das-restaurant-die-restaurants:bpa5zo:recall:17jqlll",{"id":"leisure-places-recall:das-restaurant-die-restaurants:bpa5zo:recall:17jqlll","targetId":"leisure-places-recall:das-restaurant-die-restaurants:bpa5zo"}],
        ["leisure-places-learn:die-bar-die-bars:nzl5wz:recall:m17x0g",{"id":"leisure-places-recall:die-bar-die-bars:nzl5wz:recall:m17x0g","targetId":"leisure-places-recall:die-bar-die-bars:nzl5wz"}]
      ]),
    },
    {
      "id": "leisure-activities-learn",
      "title": "Вивчення: заняття на дозвіллі",
      "objective": "Описуйте можливі заняття в місті й уживайте нові слова в контексті.",
      "mode": "learn",
      "chapter": "Заняття на дозвіллі",
      "phase": "Вивчення",
      "progressId": "leisure-activities-learn",
      cards: selectCards(cardsByKey, [
        "leisure-activities-learn:besuchen:1e8b41q:recall:1a7md9t",
        "leisure-activities-learn:ins-kino-gehen:1oznyup:recall:1cwu089",
        "leisure-activities-learn:ein-konzert-besuchen:dwjp4o:recall:uivt4v",
        "leisure-activities-learn:im-cafe-kaffee-trinken:1qolq9i:recall:l1h68d",
        "leisure-activities-learn:das-geback:c27e1u:recall:129tz3a",
        "leisure-activities-learn:tanzen:13ycb29:recall:ifexdw",
        "leisure-activities-learn:interessant:8xz18i:recall:1znzk3",
        "leisure-activities-learn:langweilig:1hq0jp6:recall:v4r7as",
        "leisure-activities-learn:denn:13rys38:recall:s4t5y2",
        "leisure-activities-learn:ein-paar:lxd2y6:recall:1xsg3rf",
        "leisure-activities-learn:das-ganze-jahr:5327mg:recall:1a2af13"
      ]),
    },
    {
      "id": "leisure-activities-recall",
      "title": "Практика: заняття на дозвіллі",
      "objective": "Напишіть відповідь німецькою за українським значенням. Описуйте можливі заняття в місті й уживайте нові слова в контексті.",
      "mode": "input",
      "chapter": "Заняття на дозвіллі",
      "phase": "Практика",
      "progressId": "leisure-activities-recall",
      cards: selectCards(cardsByKey, [
        ["leisure-activities-learn:besuchen:1e8b41q:recall:1a7md9t",{"id":"leisure-activities-recall:besuchen:1e8b41q:recall:1a7md9t","targetId":"leisure-activities-recall:besuchen:1e8b41q"}],
        ["leisure-activities-learn:ins-kino-gehen:1oznyup:recall:1cwu089",{"id":"leisure-activities-recall:ins-kino-gehen:1oznyup:recall:1cwu089","targetId":"leisure-activities-recall:ins-kino-gehen:1oznyup"}],
        ["leisure-activities-learn:ein-konzert-besuchen:dwjp4o:recall:uivt4v",{"id":"leisure-activities-recall:ein-konzert-besuchen:dwjp4o:recall:uivt4v","targetId":"leisure-activities-recall:ein-konzert-besuchen:dwjp4o"}],
        ["leisure-activities-learn:im-cafe-kaffee-trinken:1qolq9i:recall:l1h68d",{"id":"leisure-activities-recall:im-cafe-kaffee-trinken:1qolq9i:recall:l1h68d","targetId":"leisure-activities-recall:im-cafe-kaffee-trinken:1qolq9i"}],
        ["leisure-activities-learn:das-geback:c27e1u:recall:129tz3a",{"id":"leisure-activities-recall:das-geback:c27e1u:recall:129tz3a","targetId":"leisure-activities-recall:das-geback:c27e1u"}],
        ["leisure-activities-learn:tanzen:13ycb29:recall:ifexdw",{"id":"leisure-activities-recall:tanzen:13ycb29:recall:ifexdw","targetId":"leisure-activities-recall:tanzen:13ycb29"}],
        ["leisure-activities-learn:interessant:8xz18i:recall:1znzk3",{"id":"leisure-activities-recall:interessant:8xz18i:recall:1znzk3","targetId":"leisure-activities-recall:interessant:8xz18i"}],
        ["leisure-activities-learn:langweilig:1hq0jp6:recall:v4r7as",{"id":"leisure-activities-recall:langweilig:1hq0jp6:recall:v4r7as","targetId":"leisure-activities-recall:langweilig:1hq0jp6"}],
        ["leisure-activities-learn:denn:13rys38:recall:s4t5y2",{"id":"leisure-activities-recall:denn:13rys38:recall:s4t5y2","targetId":"leisure-activities-recall:denn:13rys38","explanation":"Denn («тому що») не змінює порядок слів: дієслово стоїть на другому місці (denn der Film ist), на відміну від weil."}],
        ["leisure-activities-learn:ein-paar:lxd2y6:recall:1xsg3rf",{"id":"leisure-activities-recall:ein-paar:lxd2y6:recall:1xsg3rf","targetId":"leisure-activities-recall:ein-paar:lxd2y6"}],
        ["leisure-activities-learn:das-ganze-jahr:5327mg:recall:1a2af13",{"id":"leisure-activities-recall:das-ganze-jahr:5327mg:recall:1a2af13","targetId":"leisure-activities-recall:das-ganze-jahr:5327mg"}]
      ]),
    },
    {
      "id": "photo-description-learn",
      "title": "Вивчення: опис фотографій",
      "objective": "Описуйте, що й кого ви бачите на фотографії.",
      "mode": "learn",
      "chapter": "Опис фотографій",
      "phase": "Вивчення",
      "progressId": "photo-description-learn",
      cards: selectCards(cardsByKey, [
        "photo-description-learn:auf-dem-foto:11nogiq:recall:17mr1w3",
        "photo-description-learn:denken:138rr9g:recall:sq16qn",
        "photo-description-learn:der-mensch-die-menschen:1w9yt2r:recall:10kduqb",
        "photo-description-learn:etwas:h8mbh1:recall:1fhay9z"
      ]),
    },
    {
      "id": "photo-description-recall",
      "title": "Практика: опис фотографій",
      "objective": "Напишіть відповідь німецькою за українським значенням. Описуйте, що й кого ви бачите на фотографії.",
      "mode": "input",
      "chapter": "Опис фотографій",
      "phase": "Практика",
      "progressId": "photo-description-recall",
      cards: selectCards(cardsByKey, [
        ["photo-description-learn:auf-dem-foto:11nogiq:recall:17mr1w3",{"id":"photo-description-recall:auf-dem-foto:11nogiq:recall:17mr1w3","targetId":"photo-description-recall:auf-dem-foto:11nogiq"}],
        ["photo-description-learn:denken:138rr9g:recall:sq16qn",{"id":"photo-description-recall:denken:138rr9g:recall:sq16qn","targetId":"photo-description-recall:denken:138rr9g"}],
        ["photo-description-learn:der-mensch-die-menschen:1w9yt2r:recall:10kduqb",{"id":"photo-description-recall:der-mensch-die-menschen:1w9yt2r:recall:10kduqb","targetId":"photo-description-recall:der-mensch-die-menschen:1w9yt2r"}],
        ["photo-description-learn:etwas:h8mbh1:recall:1fhay9z",{"id":"photo-description-recall:etwas:h8mbh1:recall:1fhay9z","targetId":"photo-description-recall:etwas:h8mbh1"}]
      ]),
    },
  ],
};
