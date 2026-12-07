import { selectCards } from "../shared.js";

const cardsByKey = {
  "travel-transport-words-learn:der-bahnhof:13sbyki:recall:1hict5q": {"word":"der Bahnhof","translation":"вокзал","category":"TRAVEL · PLACE","example":"Der Bahnhof ist im Zentrum.","exampleTranslation":"Вокзал у центрі.","noun":{"article":"der","word":"Bahnhof","gender":"masculine","exampleWord":"Bahnhof"},"picture":"station","id":"travel-transport-words-learn:der-bahnhof:13sbyki:recall:1hict5q","targetId":"travel-transport-words-learn:der-bahnhof:13sbyki","type":"recall","promptText":"вокзал","response":{"mode":"text","scope":"phrase","accepted":["der Bahnhof"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:der-flughafen:2j7wln:recall:ay8uon": {"word":"der Flughafen","translation":"аеропорт","category":"TRAVEL · PLACE","example":"Der Flughafen ist weit von hier.","exampleTranslation":"Аеропорт далеко звідси.","noun":{"article":"der","word":"Flughafen","gender":"masculine","exampleWord":"Flughafen"},"picture":"airplane-departure","id":"travel-transport-words-learn:der-flughafen:2j7wln:recall:ay8uon","targetId":"travel-transport-words-learn:der-flughafen:2j7wln","type":"recall","promptText":"аеропорт","response":{"mode":"text","scope":"phrase","accepted":["der Flughafen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:die-s-bahn:1y6pvph:recall:1pv9ct2": {"word":"die S-Bahn","translation":"міська електричка","category":"TRAVEL · TRANSPORT","example":"Ich fahre mit der S-Bahn.","exampleTranslation":"Я їду міською електричкою.","noun":{"article":"die","word":"S-Bahn","gender":"feminine","exampleWord":"S-Bahn"},"picture":"light-rail","id":"travel-transport-words-learn:die-s-bahn:1y6pvph:recall:1pv9ct2","targetId":"travel-transport-words-learn:die-s-bahn:1y6pvph","type":"recall","promptText":"міська електричка","response":{"mode":"text","scope":"phrase","accepted":["die S-Bahn"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:das-taxi:gqeuvj:recall:x2yayw": {"word":"das Taxi","translation":"таксі","category":"TRAVEL · TRANSPORT","example":"Wir nehmen ein Taxi.","exampleTranslation":"Ми беремо таксі.","noun":{"article":"das","word":"Taxi","gender":"neuter","exampleWord":"Taxi"},"picture":"taxi","id":"travel-transport-words-learn:das-taxi:gqeuvj:recall:x2yayw","targetId":"travel-transport-words-learn:das-taxi:gqeuvj","type":"recall","promptText":"таксі","response":{"mode":"text","scope":"phrase","accepted":["das Taxi"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:der-bus:njb18q:recall:sswxkx": {"word":"der Bus","translation":"автобус","category":"TRAVEL · TRANSPORT","example":"Der Bus kommt gleich.","exampleTranslation":"Автобус зараз прибуде.","noun":{"article":"der","word":"Bus","gender":"masculine","exampleWord":"Bus"},"picture":"bus","id":"travel-transport-words-learn:der-bus:njb18q:recall:sswxkx","targetId":"travel-transport-words-learn:der-bus:njb18q","type":"recall","promptText":"автобус","response":{"mode":"text","scope":"phrase","accepted":["der Bus"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:der-zug:16vtcue:recall:1jjaav7": {"word":"der Zug","translation":"потяг","category":"TRAVEL · TRANSPORT","example":"Der Zug fährt um neun Uhr ab.","exampleTranslation":"Потяг відправляється о дев'ятій годині.","noun":{"article":"der","word":"Zug","gender":"masculine","exampleWord":"Zug"},"picture":"high-speed-train","id":"travel-transport-words-learn:der-zug:16vtcue:recall:1jjaav7","targetId":"travel-transport-words-learn:der-zug:16vtcue","type":"recall","promptText":"потяг","response":{"mode":"text","scope":"phrase","accepted":["der Zug"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:die-stra-enbahn:u1nhiy:recall:1eikde1": {"word":"die Straßenbahn","translation":"трамвай","category":"TRAVEL · TRANSPORT","example":"Die Straßenbahn hält hier.","exampleTranslation":"Трамвай зупиняється тут.","noun":{"article":"die","word":"Straßenbahn","gender":"feminine","exampleWord":"Straßenbahn"},"picture":"tram-car","id":"travel-transport-words-learn:die-stra-enbahn:u1nhiy:recall:1eikde1","targetId":"travel-transport-words-learn:die-stra-enbahn:u1nhiy","type":"recall","promptText":"трамвай","response":{"mode":"text","scope":"phrase","accepted":["die Straßenbahn"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:die-u-bahn:xyd57u:recall:ttvyid": {"word":"die U-Bahn","translation":"метро","category":"TRAVEL · TRANSPORT","example":"Die U-Bahn fährt alle fünf Minuten.","exampleTranslation":"Метро ходить кожні п'ять хвилин.","noun":{"article":"die","word":"U-Bahn","gender":"feminine","exampleWord":"U-Bahn"},"picture":"metro","id":"travel-transport-words-learn:die-u-bahn:xyd57u:recall:ttvyid","targetId":"travel-transport-words-learn:die-u-bahn:xyd57u","type":"recall","promptText":"метро","response":{"mode":"text","scope":"phrase","accepted":["die U-Bahn"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:das-flugzeug:vqzcnj:recall:fsdqwc": {"word":"das Flugzeug","translation":"літак","category":"TRAVEL · TRANSPORT","example":"Das Flugzeug landet um acht Uhr.","exampleTranslation":"Літак приземляється о восьмій.","noun":{"article":"das","word":"Flugzeug","gender":"neuter","exampleWord":"Flugzeug"},"picture":"airplane","id":"travel-transport-words-learn:das-flugzeug:vqzcnj:recall:fsdqwc","targetId":"travel-transport-words-learn:das-flugzeug:vqzcnj","type":"recall","promptText":"літак","response":{"mode":"text","scope":"phrase","accepted":["das Flugzeug"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:das-gleis:kwpv1a:recall:zkg3wu": {"word":"das Gleis","translation":"колія","category":"TRAVEL · STATION","example":"Der Zug fährt von Gleis drei ab.","exampleTranslation":"Потяг відправляється з третьої колії.","noun":{"article":"das","word":"Gleis","gender":"neuter","exampleWord":"Gleis"},"picture":"railway-track","id":"travel-transport-words-learn:das-gleis:kwpv1a:recall:zkg3wu","targetId":"travel-transport-words-learn:das-gleis:kwpv1a","type":"recall","promptText":"колія","response":{"mode":"text","scope":"phrase","accepted":["das Gleis"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:der-bahnsteig:1p6ndmh:recall:jkjfku": {"word":"der Bahnsteig","translation":"перон","category":"TRAVEL · STATION","example":"Der Bahnsteig ist dort.","exampleTranslation":"Перон там.","noun":{"article":"der","word":"Bahnsteig","gender":"masculine","exampleWord":"Bahnsteig"},"id":"travel-transport-words-learn:der-bahnsteig:1p6ndmh:recall:jkjfku","targetId":"travel-transport-words-learn:der-bahnsteig:1p6ndmh","type":"recall","promptText":"перон","response":{"mode":"text","scope":"phrase","accepted":["der Bahnsteig"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:der-koffer:1x5er83:recall:19pgh3": {"word":"der Koffer","translation":"валіза","category":"TRAVEL · LUGGAGE","example":"Mein Koffer ist schwer.","exampleTranslation":"Моя валіза важка.","noun":{"article":"der","word":"Koffer","gender":"masculine","exampleWord":"Koffer"},"picture":"luggage","id":"travel-transport-words-learn:der-koffer:1x5er83:recall:19pgh3","targetId":"travel-transport-words-learn:der-koffer:1x5er83","type":"recall","promptText":"валіза","response":{"mode":"text","scope":"phrase","accepted":["der Koffer"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:die-tasche:1wj5a9u:recall:6ms74i": {"word":"die Tasche","translation":"сумка","category":"TRAVEL · LUGGAGE","example":"Die Tasche steht neben dem Koffer.","exampleTranslation":"Сумка стоїть поруч із валізою.","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"picture":"handbag","id":"travel-transport-words-learn:die-tasche:1wj5a9u:recall:6ms74i","targetId":"travel-transport-words-learn:die-tasche:1wj5a9u","type":"recall","promptText":"сумка","response":{"mode":"text","scope":"phrase","accepted":["die Tasche"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:das-gepack:cs7vzv:recall:11cim29": {"word":"das Gepäck","translation":"багаж","category":"TRAVEL · LUGGAGE","example":"Wo ist mein Gepäck?","exampleTranslation":"Де мій багаж?","noun":{"article":"das","word":"Gepäck","gender":"neuter","exampleWord":"Gepäck"},"picture":"baggage-claim","id":"travel-transport-words-learn:das-gepack:cs7vzv:recall:11cim29","targetId":"travel-transport-words-learn:das-gepack:cs7vzv","type":"recall","promptText":"багаж","response":{"mode":"text","scope":"phrase","accepted":["das Gepäck"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-transport-words-learn:die-haltestelle:h0fd1d:recall:ljjubt": {"word":"die Haltestelle","translation":"зупинка","category":"TRAVEL · STATION","example":"Die Haltestelle ist an der Ecke.","exampleTranslation":"Зупинка на розі.","noun":{"article":"die","word":"Haltestelle","gender":"feminine","exampleWord":"Haltestelle"},"picture":"bus-stop","id":"travel-transport-words-learn:die-haltestelle:h0fd1d:recall:ljjubt","targetId":"travel-transport-words-learn:die-haltestelle:h0fd1d","type":"recall","promptText":"зупинка","response":{"mode":"text","scope":"phrase","accepted":["die Haltestelle"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:der-nachste-bahnhof:q6xm2a:recall:r64edu": {"word":"der nächste Bahnhof","translation":"найближчий вокзал","category":"TRAVEL · PHRASE","example":"Wo ist der nächste Bahnhof?","exampleTranslation":"Де найближчий вокзал?","noun":{"article":"der","word":"Bahnhof","gender":"masculine","exampleWord":"Bahnhof"},"picture":"station","id":"travel-route-phrases-learn:der-nachste-bahnhof:q6xm2a:recall:r64edu","targetId":"travel-route-phrases-learn:der-nachste-bahnhof:q6xm2a","type":"recall","promptText":"найближчий вокзал","response":{"mode":"text","scope":"phrase","accepted":["der nächste Bahnhof"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:mit-dem-zug-fahren:q451yt:recall:1vhyxbu": {"word":"mit dem Zug fahren","translation":"їхати потягом","category":"TRAVEL · PHRASE","example":"Wir fahren mit dem Zug nach Paris.","exampleTranslation":"Ми їдемо потягом до Парижа.","noun":{"article":"der","word":"Zug","gender":"masculine","exampleWord":"Zug"},"picture":"high-speed-train","id":"travel-route-phrases-learn:mit-dem-zug-fahren:q451yt:recall:1vhyxbu","targetId":"travel-route-phrases-learn:mit-dem-zug-fahren:q451yt","type":"recall","promptText":"їхати потягом","response":{"mode":"text","scope":"phrase","accepted":["mit dem Zug fahren"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:mit-dem-flugzeug-fliegen:jh7hee:recall:1qdmzol": {"word":"mit dem Flugzeug fliegen","translation":"летіти літаком","category":"TRAVEL · PHRASE","example":"Sie fliegt mit dem Flugzeug nach Berlin.","exampleTranslation":"Вона летить літаком до Берліна.","noun":{"article":"das","word":"Flugzeug","gender":"neuter","exampleWord":"Flugzeug"},"picture":"airplane","id":"travel-route-phrases-learn:mit-dem-flugzeug-fliegen:jh7hee:recall:1qdmzol","targetId":"travel-route-phrases-learn:mit-dem-flugzeug-fliegen:jh7hee","type":"recall","promptText":"летіти літаком","response":{"mode":"text","scope":"phrase","accepted":["mit dem Flugzeug fliegen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:nach-paris:1bochho:recall:1oamlup": {"word":"nach Paris","translation":"до Парижа","category":"TRAVEL · DIRECTION","example":"Ich fahre nach Paris.","exampleTranslation":"Я їду до Парижа.","id":"travel-route-phrases-learn:nach-paris:1bochho:recall:1oamlup","targetId":"travel-route-phrases-learn:nach-paris:1bochho","type":"recall","promptText":"до Парижа","response":{"mode":"text","scope":"phrase","accepted":["nach Paris"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:zu-meiner-freundin:1kjce8y:recall:rfgigk": {"word":"zu meiner Freundin","translation":"до моєї подруги","category":"TRAVEL · DIRECTION","example":"Ich gehe zu meiner Freundin.","exampleTranslation":"Я йду до моєї подруги.","noun":{"article":"die","word":"Freundin","gender":"feminine","exampleWord":"Freundin"},"id":"travel-route-phrases-learn:zu-meiner-freundin:1kjce8y:recall:rfgigk","targetId":"travel-route-phrases-learn:zu-meiner-freundin:1kjce8y","type":"recall","promptText":"до моєї подруги","response":{"mode":"text","scope":"phrase","accepted":["zu meiner Freundin"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:die-fahrt:1wkym0f:recall:yqfugc": {"word":"die Fahrt","translation":"поїздка","category":"TRAVEL · PHRASE","example":"Die Fahrt dauert zwei Stunden.","exampleTranslation":"Поїздка триває дві години.","noun":{"article":"die","word":"Fahrt","gender":"feminine","exampleWord":"Fahrt"},"id":"travel-route-phrases-learn:die-fahrt:1wkym0f:recall:yqfugc","targetId":"travel-route-phrases-learn:die-fahrt:1wkym0f","type":"recall","promptText":"поїздка","response":{"mode":"text","scope":"phrase","accepted":["die Fahrt"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:ca:911n4i:recall:1owz8sv": {"word":"ca.","translation":"приблизно","category":"TRAVEL · PHRASE","example":"Die Fahrt dauert ca. eine Stunde.","exampleTranslation":"Поїздка триває приблизно годину.","id":"travel-route-phrases-learn:ca:911n4i:recall:1owz8sv","targetId":"travel-route-phrases-learn:ca:911n4i","type":"recall","promptText":"приблизно","response":{"mode":"text","scope":"word","accepted":["ca."],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:es-gibt:5bh5ns:recall:mu8knc": {"word":"Es gibt ...","translation":"є ...","category":"TRAVEL · PHRASE","example":"Es gibt hier einen Bahnhof.","exampleTranslation":"Тут є вокзал.","id":"travel-route-phrases-learn:es-gibt:5bh5ns:recall:mu8knc","targetId":"travel-route-phrases-learn:es-gibt:5bh5ns","type":"recall","promptText":"є ...","response":{"mode":"text","scope":"phrase","accepted":["Es gibt ..."],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:dort:mqxxy2:recall:1p7vawe": {"word":"dort","translation":"там","category":"TRAVEL · PLACE","example":"Die Haltestelle ist dort.","exampleTranslation":"Зупинка там.","id":"travel-route-phrases-learn:dort:mqxxy2:recall:1p7vawe","targetId":"travel-route-phrases-learn:dort:mqxxy2","type":"recall","promptText":"там","response":{"mode":"text","scope":"word","accepted":["dort"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:wie-hei-t:1n9mnq5:recall:1wqz2pp": {"word":"Wie heißt ...?","translation":"Як називається ...?","category":"TRAVEL · QUESTION","example":"Wie heißt die nächste Haltestelle?","exampleTranslation":"Як називається наступна зупинка?","id":"travel-route-phrases-learn:wie-hei-t:1n9mnq5:recall:1wqz2pp","targetId":"travel-route-phrases-learn:wie-hei-t:1n9mnq5","type":"recall","promptText":"Як називається ...?","response":{"mode":"text","scope":"phrase","accepted":["Wie heißt ...?"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:an-der-haltestelle:x6cghd:recall:1384mxc": {"word":"an der Haltestelle","translation":"на зупинці","category":"TRAVEL · PLACE","example":"Wir warten an der Haltestelle.","exampleTranslation":"Ми чекаємо на зупинці.","noun":{"article":"die","word":"Haltestelle","gender":"feminine","exampleWord":"Haltestelle"},"picture":"bus-stop","id":"travel-route-phrases-learn:an-der-haltestelle:x6cghd:recall:1384mxc","targetId":"travel-route-phrases-learn:an-der-haltestelle:x6cghd","type":"recall","promptText":"на зупинці","response":{"mode":"text","scope":"phrase","accepted":["an der Haltestelle"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-route-phrases-learn:neben:vje7k3:recall:1tg1rpv": {"word":"neben","translation":"поруч із","category":"TRAVEL · PLACE","example":"Das Taxi steht neben dem Bahnhof.","exampleTranslation":"Таксі стоїть поруч із вокзалом.","id":"travel-route-phrases-learn:neben:vje7k3:recall:1tg1rpv","targetId":"travel-route-phrases-learn:neben:vje7k3","type":"recall","promptText":"поруч із","response":{"mode":"text","scope":"word","accepted":["neben"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:umsteigen:1vuu385:recall:1q3m6s3": {"word":"umsteigen","translation":"робити пересадку","category":"TRAVEL · ACTION","example":"Ich steige am Hauptbahnhof um.","exampleTranslation":"Я роблю пересадку на головному вокзалі.","id":"travel-actions-learn:umsteigen:1vuu385:recall:1q3m6s3","targetId":"travel-actions-learn:umsteigen:1vuu385","type":"recall","promptText":"робити пересадку","response":{"mode":"text","scope":"word","accepted":["umsteigen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:einsteigen:16h26lk:recall:109dii1": {"word":"einsteigen","translation":"заходити в транспорт","category":"TRAVEL · ACTION","example":"Wir steigen in den Bus ein.","exampleTranslation":"Ми заходимо в автобус.","id":"travel-actions-learn:einsteigen:16h26lk:recall:109dii1","targetId":"travel-actions-learn:einsteigen:16h26lk","type":"recall","promptText":"заходити в транспорт","response":{"mode":"text","scope":"word","accepted":["einsteigen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:aussteigen:p2zirq:recall:wtz9uy": {"word":"aussteigen","translation":"виходити з транспорту","category":"TRAVEL · ACTION","example":"Steigen Sie bitte hier aus.","exampleTranslation":"Будь ласка, вийдіть тут.","id":"travel-actions-learn:aussteigen:p2zirq:recall:wtz9uy","targetId":"travel-actions-learn:aussteigen:p2zirq","type":"recall","promptText":"виходити з транспорту","response":{"mode":"text","scope":"word","accepted":["aussteigen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:abfahren:10gx0k7:recall:lbuj7a": {"word":"abfahren","translation":"відправлятися","category":"TRAVEL · ACTION","example":"Der Zug fährt gleich ab.","exampleTranslation":"Потяг скоро відправляється.","id":"travel-actions-learn:abfahren:10gx0k7:recall:lbuj7a","targetId":"travel-actions-learn:abfahren:10gx0k7","type":"recall","promptText":"відправлятися","response":{"mode":"text","scope":"word","accepted":["abfahren"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:ankommen:nondeu:recall:wt23p1": {"word":"ankommen","translation":"прибувати","category":"TRAVEL · ACTION","example":"Der Bus kommt um zehn Uhr an.","exampleTranslation":"Автобус прибуває о десятій годині.","id":"travel-actions-learn:ankommen:nondeu:recall:wt23p1","targetId":"travel-actions-learn:ankommen:nondeu","type":"recall","promptText":"прибувати","response":{"mode":"text","scope":"word","accepted":["ankommen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:abholen:1t31vr:recall:r5n717": {"word":"abholen","translation":"зустрічати","category":"TRAVEL · ACTION","example":"Ich hole dich vom Bahnhof ab.","exampleTranslation":"Я зустріну тебе на вокзалі.","id":"travel-actions-learn:abholen:1t31vr:recall:r5n717","targetId":"travel-actions-learn:abholen:1t31vr","type":"recall","promptText":"зустрічати","response":{"mode":"text","scope":"word","accepted":["abholen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:mitbringen:10cmk5m:recall:1m0guru": {"word":"mitbringen","translation":"приносити із собою","category":"TRAVEL · ACTION","example":"Bring bitte deinen Koffer mit.","exampleTranslation":"Будь ласка, візьми із собою валізу.","id":"travel-actions-learn:mitbringen:10cmk5m:recall:1m0guru","targetId":"travel-actions-learn:mitbringen:10cmk5m","type":"recall","promptText":"приносити із собою","response":{"mode":"text","scope":"word","accepted":["mitbringen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:anrufen:cf4fhv:recall:kyk7p0": {"word":"anrufen","translation":"телефонувати","category":"TRAVEL · ACTION","example":"Ruf mich an, wenn du ankommst.","exampleTranslation":"Подзвони мені, коли прибудеш.","picture":"telephone-receiver","id":"travel-actions-learn:anrufen:cf4fhv:recall:kyk7p0","targetId":"travel-actions-learn:anrufen:cf4fhv","type":"recall","promptText":"телефонувати","response":{"mode":"text","scope":"word","accepted":["anrufen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:einkaufen:qs2q0d:recall:8v9oa9": {"word":"einkaufen","translation":"робити покупки","category":"EVERYDAY · ACTION","example":"Wir kaufen am Bahnhof ein.","exampleTranslation":"Ми робимо покупки на вокзалі.","picture":"shopping-cart","id":"travel-actions-learn:einkaufen:qs2q0d:recall:8v9oa9","targetId":"travel-actions-learn:einkaufen:qs2q0d","type":"recall","promptText":"робити покупки","response":{"mode":"text","scope":"word","accepted":["einkaufen"],"caseSensitive":false,"punctuationSensitive":false}},
  "travel-actions-learn:fernsehen:1llnnc5:recall:mfe195": {"word":"fernsehen","translation":"дивитися телевізор","category":"EVERYDAY · ACTION","example":"Am Abend sehe ich fern.","exampleTranslation":"Увечері я дивлюся телевізор.","picture":"television","id":"travel-actions-learn:fernsehen:1llnnc5:recall:mfe195","targetId":"travel-actions-learn:fernsehen:1llnnc5","type":"recall","promptText":"дивитися телевізор","response":{"mode":"text","scope":"word","accepted":["fernsehen"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"der Bahnhof","translation":"вокзал","category":"TRAVEL · PLACE","example":"Der Bahnhof ist im Zentrum.","exampleTranslation":"Вокзал у центрі.","noun":{"article":"der","word":"Bahnhof","gender":"masculine","exampleWord":"Bahnhof"},"picture":"station"},
  {"word":"der Flughafen","translation":"аеропорт","category":"TRAVEL · PLACE","example":"Der Flughafen ist weit von hier.","exampleTranslation":"Аеропорт далеко звідси.","noun":{"article":"der","word":"Flughafen","gender":"masculine","exampleWord":"Flughafen"},"picture":"airplane-departure"},
  {"word":"die S-Bahn","translation":"міська електричка","category":"TRAVEL · TRANSPORT","example":"Ich fahre mit der S-Bahn.","exampleTranslation":"Я їду міською електричкою.","noun":{"article":"die","word":"S-Bahn","gender":"feminine","exampleWord":"S-Bahn"},"picture":"light-rail"},
  {"word":"das Taxi","translation":"таксі","category":"TRAVEL · TRANSPORT","example":"Wir nehmen ein Taxi.","exampleTranslation":"Ми беремо таксі.","noun":{"article":"das","word":"Taxi","gender":"neuter","exampleWord":"Taxi"},"picture":"taxi"},
  {"word":"der Bus","translation":"автобус","category":"TRAVEL · TRANSPORT","example":"Der Bus kommt gleich.","exampleTranslation":"Автобус зараз прибуде.","noun":{"article":"der","word":"Bus","gender":"masculine","exampleWord":"Bus"},"picture":"bus"},
  {"word":"der Zug","translation":"потяг","category":"TRAVEL · TRANSPORT","example":"Der Zug fährt um neun Uhr ab.","exampleTranslation":"Потяг відправляється о дев'ятій годині.","noun":{"article":"der","word":"Zug","gender":"masculine","exampleWord":"Zug"},"picture":"high-speed-train"},
  {"word":"die Straßenbahn","translation":"трамвай","category":"TRAVEL · TRANSPORT","example":"Die Straßenbahn hält hier.","exampleTranslation":"Трамвай зупиняється тут.","noun":{"article":"die","word":"Straßenbahn","gender":"feminine","exampleWord":"Straßenbahn"},"picture":"tram-car"},
  {"word":"die U-Bahn","translation":"метро","category":"TRAVEL · TRANSPORT","example":"Die U-Bahn fährt alle fünf Minuten.","exampleTranslation":"Метро ходить кожні п'ять хвилин.","noun":{"article":"die","word":"U-Bahn","gender":"feminine","exampleWord":"U-Bahn"},"picture":"metro"},
  {"word":"das Flugzeug","translation":"літак","category":"TRAVEL · TRANSPORT","example":"Das Flugzeug landet um acht Uhr.","exampleTranslation":"Літак приземляється о восьмій.","noun":{"article":"das","word":"Flugzeug","gender":"neuter","exampleWord":"Flugzeug"},"picture":"airplane"},
  {"word":"das Gleis","translation":"колія","category":"TRAVEL · STATION","example":"Der Zug fährt von Gleis drei ab.","exampleTranslation":"Потяг відправляється з третьої колії.","noun":{"article":"das","word":"Gleis","gender":"neuter","exampleWord":"Gleis"},"picture":"railway-track"},
  {"word":"der Bahnsteig","translation":"перон","category":"TRAVEL · STATION","example":"Der Bahnsteig ist dort.","exampleTranslation":"Перон там.","noun":{"article":"der","word":"Bahnsteig","gender":"masculine","exampleWord":"Bahnsteig"}},
  {"word":"der Koffer","translation":"валіза","category":"TRAVEL · LUGGAGE","example":"Mein Koffer ist schwer.","exampleTranslation":"Моя валіза важка.","noun":{"article":"der","word":"Koffer","gender":"masculine","exampleWord":"Koffer"},"picture":"luggage"},
  {"word":"die Tasche","translation":"сумка","category":"TRAVEL · LUGGAGE","example":"Die Tasche steht neben dem Koffer.","exampleTranslation":"Сумка стоїть поруч із валізою.","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"picture":"handbag"},
  {"word":"das Gepäck","translation":"багаж","category":"TRAVEL · LUGGAGE","example":"Wo ist mein Gepäck?","exampleTranslation":"Де мій багаж?","noun":{"article":"das","word":"Gepäck","gender":"neuter","exampleWord":"Gepäck"},"picture":"baggage-claim"},
  {"word":"die Haltestelle","translation":"зупинка","category":"TRAVEL · STATION","example":"Die Haltestelle ist an der Ecke.","exampleTranslation":"Зупинка на розі.","noun":{"article":"die","word":"Haltestelle","gender":"feminine","exampleWord":"Haltestelle"},"picture":"bus-stop"},
  {"word":"der nächste Bahnhof","translation":"найближчий вокзал","category":"TRAVEL · PHRASE","example":"Wo ist der nächste Bahnhof?","exampleTranslation":"Де найближчий вокзал?","noun":{"article":"der","word":"Bahnhof","gender":"masculine","exampleWord":"Bahnhof"},"picture":"station"},
  {"word":"mit dem Zug fahren","translation":"їхати потягом","category":"TRAVEL · PHRASE","example":"Wir fahren mit dem Zug nach Paris.","exampleTranslation":"Ми їдемо потягом до Парижа.","noun":{"article":"der","word":"Zug","gender":"masculine","exampleWord":"Zug"},"picture":"high-speed-train"},
  {"word":"mit dem Flugzeug fliegen","translation":"летіти літаком","category":"TRAVEL · PHRASE","example":"Sie fliegt mit dem Flugzeug nach Berlin.","exampleTranslation":"Вона летить літаком до Берліна.","noun":{"article":"das","word":"Flugzeug","gender":"neuter","exampleWord":"Flugzeug"},"picture":"airplane"},
  {"word":"nach Paris","translation":"до Парижа","category":"TRAVEL · DIRECTION","example":"Ich fahre nach Paris.","exampleTranslation":"Я їду до Парижа."},
  {"word":"zu meiner Freundin","translation":"до моєї подруги","category":"TRAVEL · DIRECTION","example":"Ich gehe zu meiner Freundin.","exampleTranslation":"Я йду до моєї подруги.","noun":{"article":"die","word":"Freundin","gender":"feminine","exampleWord":"Freundin"}},
  {"word":"die Fahrt","translation":"поїздка","category":"TRAVEL · PHRASE","example":"Die Fahrt dauert zwei Stunden.","exampleTranslation":"Поїздка триває дві години.","noun":{"article":"die","word":"Fahrt","gender":"feminine","exampleWord":"Fahrt"}},
  {"word":"ca.","translation":"приблизно","category":"TRAVEL · PHRASE","example":"Die Fahrt dauert ca. eine Stunde.","exampleTranslation":"Поїздка триває приблизно годину."},
  {"word":"Es gibt ...","translation":"є ...","category":"TRAVEL · PHRASE","example":"Es gibt hier einen Bahnhof.","exampleTranslation":"Тут є вокзал."},
  {"word":"dort","translation":"там","category":"TRAVEL · PLACE","example":"Die Haltestelle ist dort.","exampleTranslation":"Зупинка там."},
  {"word":"Wie heißt ...?","translation":"Як називається ...?","category":"TRAVEL · QUESTION","example":"Wie heißt die nächste Haltestelle?","exampleTranslation":"Як називається наступна зупинка?"},
  {"word":"an der Haltestelle","translation":"на зупинці","category":"TRAVEL · PLACE","example":"Wir warten an der Haltestelle.","exampleTranslation":"Ми чекаємо на зупинці.","noun":{"article":"die","word":"Haltestelle","gender":"feminine","exampleWord":"Haltestelle"},"picture":"bus-stop"},
  {"word":"neben","translation":"поруч із","category":"TRAVEL · PLACE","example":"Das Taxi steht neben dem Bahnhof.","exampleTranslation":"Таксі стоїть поруч із вокзалом."},
  {"word":"umsteigen","translation":"робити пересадку","category":"TRAVEL · ACTION","example":"Ich steige am Hauptbahnhof um.","exampleTranslation":"Я роблю пересадку на головному вокзалі."},
  {"word":"einsteigen","translation":"заходити в транспорт","category":"TRAVEL · ACTION","example":"Wir steigen in den Bus ein.","exampleTranslation":"Ми заходимо в автобус."},
  {"word":"aussteigen","translation":"виходити з транспорту","category":"TRAVEL · ACTION","example":"Steigen Sie bitte hier aus.","exampleTranslation":"Будь ласка, вийдіть тут."},
  {"word":"abfahren","translation":"відправлятися","category":"TRAVEL · ACTION","example":"Der Zug fährt gleich ab.","exampleTranslation":"Потяг скоро відправляється."},
  {"word":"ankommen","translation":"прибувати","category":"TRAVEL · ACTION","example":"Der Bus kommt um zehn Uhr an.","exampleTranslation":"Автобус прибуває о десятій годині."},
  {"word":"abholen","translation":"зустрічати","category":"TRAVEL · ACTION","example":"Ich hole dich vom Bahnhof ab.","exampleTranslation":"Я зустріну тебе на вокзалі."},
  {"word":"mitbringen","translation":"приносити із собою","category":"TRAVEL · ACTION","example":"Bring bitte deinen Koffer mit.","exampleTranslation":"Будь ласка, візьми із собою валізу."},
  {"word":"anrufen","translation":"телефонувати","category":"TRAVEL · ACTION","example":"Ruf mich an, wenn du ankommst.","exampleTranslation":"Подзвони мені, коли прибудеш.","picture":"telephone-receiver"},
  {"word":"einkaufen","translation":"робити покупки","category":"EVERYDAY · ACTION","example":"Wir kaufen am Bahnhof ein.","exampleTranslation":"Ми робимо покупки на вокзалі.","picture":"shopping-cart"},
  {"word":"fernsehen","translation":"дивитися телевізор","category":"EVERYDAY · ACTION","example":"Am Abend sehe ich fern.","exampleTranslation":"Увечері я дивлюся телевізор.","picture":"television"}
];

export default {
  "title": "Подорожі й транспорт",
  "label": "Подорожі й транспорт",
  "badge": "Bahn",
  "tip": "Learn travel nouns with their articles, then connect route phrases and separable verbs to complete situations.",
  "guide": {
    "title": "Подорожі та транспорт",
    "intro": "Цей урок охоплює транспорт, місця на станції, багаж, корисні фрази для маршруту та дії в дорозі.",
    "rules": [
      {
        "title": "Вивчайте іменники з артиклем",
        "detail": "Артикль показує рід іменника, тому запам'ятовуйте його разом зі словом.",
        "formula": "der Bahnhof · die Haltestelle · das Gepäck",
        "visual": {
          "pictures": [
            {
              "picture": "station",
              "noun": {
                "article": "der",
                "word": "Bahnhof",
                "gender": "masculine",
                "exampleWord": "Bahnhof"
              }
            },
            {
              "picture": "bus-stop",
              "noun": {
                "article": "die",
                "word": "Haltestelle",
                "gender": "feminine",
                "exampleWord": "Haltestelle"
              }
            },
            {
              "picture": "baggage-claim",
              "noun": {
                "article": "das",
                "word": "Gepäck",
                "gender": "neuter",
                "exampleWord": "Gepäck"
              }
            }
          ]
        }
      },
      {
        "title": "Mit для транспорту",
        "detail": "Щоб сказати, чим ви подорожуєте, використовуйте mit + Dativ.",
        "formula": "mit dem Zug · mit der S-Bahn · mit dem Flugzeug",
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
            },
            {
              "label": "Plural",
              "gender": "plural"
            }
          ],
          "rows": [
            {
              "label": "Nom.",
              "title": "Nominativ",
              "cells": [
                "der",
                "das",
                "die",
                "die"
              ]
            },
            {
              "label": "mit",
              "title": "mit + Dativ",
              "cells": [
                "dem",
                "dem",
                "der",
                "den"
              ]
            }
          ],
          "highlights": [
            {
              "row": 1,
              "column": 0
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
              "row": 1,
              "column": 3
            }
          ],
          "note": "Після mit змінюються всі артиклі. У множині іменник зазвичай додає -n."
        }
      },
      {
        "title": "Nach і zu для напрямку",
        "detail": "Nach уживається з містами без артикля, а zu - з людьми та багатьма місцями.",
        "formula": "nach Paris · zu meiner Freundin"
      },
      {
        "title": "Відокремлювані дієслова",
        "detail": "У простому реченні префікс іде в кінець.",
        "formula": "Der Zug fährt ab. · Wir steigen ein.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Der Zug"
              },
              {
                "role": "verb",
                "text": "fährt"
              },
              {
                "role": "end",
                "text": "ab"
              }
            ]
          ]
        }
      }
    ]
  },
  "id": "travel-transport",
  "catalog": {"title":"Подорожі й транспорт","germanTitle":"Reisen und Verkehrsmittel","outcome":"Говорити німецькою про транспорт, маршрути й дії під час подорожі.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "travel-transport-words-learn",
      "title": "Вивчення: транспорт",
      "objective": "Вивчіть назви транспорту, місць на вокзалі й багажу разом з артиклями.",
      "mode": "learn",
      "chapter": "Транспорт",
      "phase": "Вивчення",
      "progressId": "travel-transport-words-learn",
      cards: selectCards(cardsByKey, [
        "travel-transport-words-learn:der-bahnhof:13sbyki:recall:1hict5q",
        "travel-transport-words-learn:der-flughafen:2j7wln:recall:ay8uon",
        "travel-transport-words-learn:die-s-bahn:1y6pvph:recall:1pv9ct2",
        "travel-transport-words-learn:das-taxi:gqeuvj:recall:x2yayw",
        "travel-transport-words-learn:der-bus:njb18q:recall:sswxkx",
        "travel-transport-words-learn:der-zug:16vtcue:recall:1jjaav7",
        "travel-transport-words-learn:die-stra-enbahn:u1nhiy:recall:1eikde1",
        "travel-transport-words-learn:die-u-bahn:xyd57u:recall:ttvyid",
        "travel-transport-words-learn:das-flugzeug:vqzcnj:recall:fsdqwc",
        "travel-transport-words-learn:das-gleis:kwpv1a:recall:zkg3wu",
        "travel-transport-words-learn:der-bahnsteig:1p6ndmh:recall:jkjfku",
        "travel-transport-words-learn:der-koffer:1x5er83:recall:19pgh3",
        "travel-transport-words-learn:die-tasche:1wj5a9u:recall:6ms74i",
        "travel-transport-words-learn:das-gepack:cs7vzv:recall:11cim29",
        "travel-transport-words-learn:die-haltestelle:h0fd1d:recall:ljjubt"
      ]),
    },
    {
      "id": "travel-transport-words-recall",
      "title": "Практика: транспорт",
      "objective": "Напишіть відповідь німецькою за українським значенням. Вивчіть назви транспорту, місць на вокзалі й багажу разом з артиклями.",
      "mode": "input",
      "chapter": "Транспорт",
      "phase": "Практика",
      "progressId": "travel-transport-words-recall",
      cards: selectCards(cardsByKey, [
        ["travel-transport-words-learn:der-bahnhof:13sbyki:recall:1hict5q",{"id":"travel-transport-words-recall:der-bahnhof:13sbyki:recall:1hict5q","targetId":"travel-transport-words-recall:der-bahnhof:13sbyki"}],
        ["travel-transport-words-learn:der-flughafen:2j7wln:recall:ay8uon",{"id":"travel-transport-words-recall:der-flughafen:2j7wln:recall:ay8uon","targetId":"travel-transport-words-recall:der-flughafen:2j7wln"}],
        ["travel-transport-words-learn:die-s-bahn:1y6pvph:recall:1pv9ct2",{"id":"travel-transport-words-recall:die-s-bahn:1y6pvph:recall:1pv9ct2","targetId":"travel-transport-words-recall:die-s-bahn:1y6pvph"}],
        ["travel-transport-words-learn:das-taxi:gqeuvj:recall:x2yayw",{"id":"travel-transport-words-recall:das-taxi:gqeuvj:recall:x2yayw","targetId":"travel-transport-words-recall:das-taxi:gqeuvj"}],
        ["travel-transport-words-learn:der-bus:njb18q:recall:sswxkx",{"id":"travel-transport-words-recall:der-bus:njb18q:recall:sswxkx","targetId":"travel-transport-words-recall:der-bus:njb18q"}],
        ["travel-transport-words-learn:der-zug:16vtcue:recall:1jjaav7",{"id":"travel-transport-words-recall:der-zug:16vtcue:recall:1jjaav7","targetId":"travel-transport-words-recall:der-zug:16vtcue"}],
        ["travel-transport-words-learn:die-stra-enbahn:u1nhiy:recall:1eikde1",{"id":"travel-transport-words-recall:die-stra-enbahn:u1nhiy:recall:1eikde1","targetId":"travel-transport-words-recall:die-stra-enbahn:u1nhiy"}],
        ["travel-transport-words-learn:die-u-bahn:xyd57u:recall:ttvyid",{"id":"travel-transport-words-recall:die-u-bahn:xyd57u:recall:ttvyid","targetId":"travel-transport-words-recall:die-u-bahn:xyd57u"}],
        ["travel-transport-words-learn:das-flugzeug:vqzcnj:recall:fsdqwc",{"id":"travel-transport-words-recall:das-flugzeug:vqzcnj:recall:fsdqwc","targetId":"travel-transport-words-recall:das-flugzeug:vqzcnj"}],
        ["travel-transport-words-learn:das-gleis:kwpv1a:recall:zkg3wu",{"id":"travel-transport-words-recall:das-gleis:kwpv1a:recall:zkg3wu","targetId":"travel-transport-words-recall:das-gleis:kwpv1a"}],
        ["travel-transport-words-learn:der-bahnsteig:1p6ndmh:recall:jkjfku",{"id":"travel-transport-words-recall:der-bahnsteig:1p6ndmh:recall:jkjfku","targetId":"travel-transport-words-recall:der-bahnsteig:1p6ndmh"}],
        ["travel-transport-words-learn:der-koffer:1x5er83:recall:19pgh3",{"id":"travel-transport-words-recall:der-koffer:1x5er83:recall:19pgh3","targetId":"travel-transport-words-recall:der-koffer:1x5er83"}],
        ["travel-transport-words-learn:die-tasche:1wj5a9u:recall:6ms74i",{"id":"travel-transport-words-recall:die-tasche:1wj5a9u:recall:6ms74i","targetId":"travel-transport-words-recall:die-tasche:1wj5a9u"}],
        ["travel-transport-words-learn:das-gepack:cs7vzv:recall:11cim29",{"id":"travel-transport-words-recall:das-gepack:cs7vzv:recall:11cim29","targetId":"travel-transport-words-recall:das-gepack:cs7vzv"}],
        ["travel-transport-words-learn:die-haltestelle:h0fd1d:recall:ljjubt",{"id":"travel-transport-words-recall:die-haltestelle:h0fd1d:recall:ljjubt","targetId":"travel-transport-words-recall:die-haltestelle:h0fd1d"}]
      ]),
    },
    {
      "id": "travel-route-phrases-learn",
      "title": "Вивчення: вирази для маршруту",
      "objective": "Уживайте поширені вирази для пунктів призначення, місць, напрямків і часу подорожі.",
      "mode": "learn",
      "chapter": "Вирази для маршруту",
      "phase": "Вивчення",
      "progressId": "travel-route-phrases-learn",
      cards: selectCards(cardsByKey, [
        "travel-route-phrases-learn:der-nachste-bahnhof:q6xm2a:recall:r64edu",
        "travel-route-phrases-learn:mit-dem-zug-fahren:q451yt:recall:1vhyxbu",
        "travel-route-phrases-learn:mit-dem-flugzeug-fliegen:jh7hee:recall:1qdmzol",
        "travel-route-phrases-learn:nach-paris:1bochho:recall:1oamlup",
        "travel-route-phrases-learn:zu-meiner-freundin:1kjce8y:recall:rfgigk",
        "travel-route-phrases-learn:die-fahrt:1wkym0f:recall:yqfugc",
        "travel-route-phrases-learn:ca:911n4i:recall:1owz8sv",
        "travel-route-phrases-learn:es-gibt:5bh5ns:recall:mu8knc",
        "travel-route-phrases-learn:dort:mqxxy2:recall:1p7vawe",
        "travel-route-phrases-learn:wie-hei-t:1n9mnq5:recall:1wqz2pp",
        "travel-route-phrases-learn:an-der-haltestelle:x6cghd:recall:1384mxc",
        "travel-route-phrases-learn:neben:vje7k3:recall:1tg1rpv"
      ]),
    },
    {
      "id": "travel-route-phrases-recall",
      "title": "Практика: вирази для маршруту",
      "objective": "Напишіть відповідь німецькою за українським значенням. Уживайте поширені вирази для пунктів призначення, місць, напрямків і часу подорожі.",
      "mode": "input",
      "chapter": "Вирази для маршруту",
      "phase": "Практика",
      "progressId": "travel-route-phrases-recall",
      cards: selectCards(cardsByKey, [
        ["travel-route-phrases-learn:der-nachste-bahnhof:q6xm2a:recall:r64edu",{"id":"travel-route-phrases-recall:der-nachste-bahnhof:q6xm2a:recall:r64edu","targetId":"travel-route-phrases-recall:der-nachste-bahnhof:q6xm2a"}],
        ["travel-route-phrases-learn:mit-dem-zug-fahren:q451yt:recall:1vhyxbu",{"id":"travel-route-phrases-recall:mit-dem-zug-fahren:q451yt:recall:1vhyxbu","targetId":"travel-route-phrases-recall:mit-dem-zug-fahren:q451yt"}],
        ["travel-route-phrases-learn:mit-dem-flugzeug-fliegen:jh7hee:recall:1qdmzol",{"id":"travel-route-phrases-recall:mit-dem-flugzeug-fliegen:jh7hee:recall:1qdmzol","targetId":"travel-route-phrases-recall:mit-dem-flugzeug-fliegen:jh7hee"}],
        ["travel-route-phrases-learn:nach-paris:1bochho:recall:1oamlup",{"id":"travel-route-phrases-recall:nach-paris:1bochho:recall:1oamlup","targetId":"travel-route-phrases-recall:nach-paris:1bochho"}],
        ["travel-route-phrases-learn:zu-meiner-freundin:1kjce8y:recall:rfgigk",{"id":"travel-route-phrases-recall:zu-meiner-freundin:1kjce8y:recall:rfgigk","targetId":"travel-route-phrases-recall:zu-meiner-freundin:1kjce8y"}],
        ["travel-route-phrases-learn:die-fahrt:1wkym0f:recall:yqfugc",{"id":"travel-route-phrases-recall:die-fahrt:1wkym0f:recall:yqfugc","targetId":"travel-route-phrases-recall:die-fahrt:1wkym0f"}],
        ["travel-route-phrases-learn:ca:911n4i:recall:1owz8sv",{"id":"travel-route-phrases-recall:ca:911n4i:recall:1owz8sv","targetId":"travel-route-phrases-recall:ca:911n4i"}],
        ["travel-route-phrases-learn:es-gibt:5bh5ns:recall:mu8knc",{"id":"travel-route-phrases-recall:es-gibt:5bh5ns:recall:mu8knc","targetId":"travel-route-phrases-recall:es-gibt:5bh5ns"}],
        ["travel-route-phrases-learn:dort:mqxxy2:recall:1p7vawe",{"id":"travel-route-phrases-recall:dort:mqxxy2:recall:1p7vawe","targetId":"travel-route-phrases-recall:dort:mqxxy2"}],
        ["travel-route-phrases-learn:wie-hei-t:1n9mnq5:recall:1wqz2pp",{"id":"travel-route-phrases-recall:wie-hei-t:1n9mnq5:recall:1wqz2pp","targetId":"travel-route-phrases-recall:wie-hei-t:1n9mnq5"}],
        ["travel-route-phrases-learn:an-der-haltestelle:x6cghd:recall:1384mxc",{"id":"travel-route-phrases-recall:an-der-haltestelle:x6cghd:recall:1384mxc","targetId":"travel-route-phrases-recall:an-der-haltestelle:x6cghd"}],
        ["travel-route-phrases-learn:neben:vje7k3:recall:1tg1rpv",{"id":"travel-route-phrases-recall:neben:vje7k3:recall:1tg1rpv","targetId":"travel-route-phrases-recall:neben:vje7k3"}]
      ]),
    },
    {
      "id": "travel-actions-learn",
      "title": "Вивчення: дії під час подорожі",
      "objective": "Вивчіть дієслова для посадки, пересадок, прибуття й пересування.",
      "mode": "learn",
      "chapter": "Дії під час подорожі",
      "phase": "Вивчення",
      "progressId": "travel-actions-learn",
      cards: selectCards(cardsByKey, [
        "travel-actions-learn:umsteigen:1vuu385:recall:1q3m6s3",
        "travel-actions-learn:einsteigen:16h26lk:recall:109dii1",
        "travel-actions-learn:aussteigen:p2zirq:recall:wtz9uy",
        "travel-actions-learn:abfahren:10gx0k7:recall:lbuj7a",
        "travel-actions-learn:ankommen:nondeu:recall:wt23p1",
        "travel-actions-learn:abholen:1t31vr:recall:r5n717",
        "travel-actions-learn:mitbringen:10cmk5m:recall:1m0guru",
        "travel-actions-learn:anrufen:cf4fhv:recall:kyk7p0",
        "travel-actions-learn:einkaufen:qs2q0d:recall:8v9oa9",
        "travel-actions-learn:fernsehen:1llnnc5:recall:mfe195"
      ]),
    },
    {
      "id": "travel-actions-recall",
      "title": "Практика: дії під час подорожі",
      "objective": "Напишіть відповідь німецькою за українським значенням. Вивчіть дієслова для посадки, пересадок, прибуття й пересування.",
      "mode": "input",
      "chapter": "Дії під час подорожі",
      "phase": "Практика",
      "progressId": "travel-actions-recall",
      cards: selectCards(cardsByKey, [
        ["travel-actions-learn:umsteigen:1vuu385:recall:1q3m6s3",{"id":"travel-actions-recall:umsteigen:1vuu385:recall:1q3m6s3","targetId":"travel-actions-recall:umsteigen:1vuu385"}],
        ["travel-actions-learn:einsteigen:16h26lk:recall:109dii1",{"id":"travel-actions-recall:einsteigen:16h26lk:recall:109dii1","targetId":"travel-actions-recall:einsteigen:16h26lk"}],
        ["travel-actions-learn:aussteigen:p2zirq:recall:wtz9uy",{"id":"travel-actions-recall:aussteigen:p2zirq:recall:wtz9uy","targetId":"travel-actions-recall:aussteigen:p2zirq"}],
        ["travel-actions-learn:abfahren:10gx0k7:recall:lbuj7a",{"id":"travel-actions-recall:abfahren:10gx0k7:recall:lbuj7a","targetId":"travel-actions-recall:abfahren:10gx0k7"}],
        ["travel-actions-learn:ankommen:nondeu:recall:wt23p1",{"id":"travel-actions-recall:ankommen:nondeu:recall:wt23p1","targetId":"travel-actions-recall:ankommen:nondeu"}],
        ["travel-actions-learn:abholen:1t31vr:recall:r5n717",{"id":"travel-actions-recall:abholen:1t31vr:recall:r5n717","targetId":"travel-actions-recall:abholen:1t31vr"}],
        ["travel-actions-learn:mitbringen:10cmk5m:recall:1m0guru",{"id":"travel-actions-recall:mitbringen:10cmk5m:recall:1m0guru","targetId":"travel-actions-recall:mitbringen:10cmk5m"}],
        ["travel-actions-learn:anrufen:cf4fhv:recall:kyk7p0",{"id":"travel-actions-recall:anrufen:cf4fhv:recall:kyk7p0","targetId":"travel-actions-recall:anrufen:cf4fhv"}],
        ["travel-actions-learn:einkaufen:qs2q0d:recall:8v9oa9",{"id":"travel-actions-recall:einkaufen:qs2q0d:recall:8v9oa9","targetId":"travel-actions-recall:einkaufen:qs2q0d"}],
        ["travel-actions-learn:fernsehen:1llnnc5:recall:mfe195",{"id":"travel-actions-recall:fernsehen:1llnnc5:recall:mfe195","targetId":"travel-actions-recall:fernsehen:1llnnc5"}]
      ]),
    },
  ],
};
