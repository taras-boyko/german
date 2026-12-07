import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"word","accepted":["um"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"phrase","accepted":["am (= an dem)"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"word","accepted":["in"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"word","accepted":["nachts"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = {"mode":"text","scope":"word","accepted":["am"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"mode":"text","scope":"word","accepted":["im"],"caseSensitive":false,"punctuationSensitive":false};

const cardsByKey = {
  "time-expressions-learn:um:dou3h4:recall:huu355": {"word":"um","translation":"о (годині)","category":"PRÄPOSITION · ZEIT","example":"Der Deutschkurs beginnt um acht Uhr.","exampleTranslation":"Курс німецької починається о восьмій годині.","id":"time-expressions-learn:um:dou3h4:recall:huu355","targetId":"time-expressions-learn:um:dou3h4","type":"recall","promptText":"о (годині)","response":shared_0},
  "time-expressions-learn:am-an-dem:1kuubd4:recall:1emvgfd": {"word":"am (= an dem)","translation":"у / в (день, дата)","category":"PRÄPOSITION · TAG & DATUM","example":"Am Dienstag habe ich frei.","exampleTranslation":"У вівторок я вільний / вільна.","id":"time-expressions-learn:am-an-dem:1kuubd4:recall:1emvgfd","targetId":"time-expressions-learn:am-an-dem:1kuubd4","type":"recall","promptText":"у / в (день, дата)","response":shared_1},
  "time-expressions-learn:am-an-dem:wf1hlv:recall:50w6m1": {"word":"am (= an dem)","translation":"у / в (частина дня, крім Nacht)","category":"PRÄPOSITION · TAGESZEIT","example":"Am Abend lese ich ein Buch.","exampleTranslation":"Увечері я читаю книжку.","id":"time-expressions-learn:am-an-dem:wf1hlv:recall:50w6m1","targetId":"time-expressions-learn:am-an-dem:wf1hlv","type":"recall","promptText":"у / в (частина дня, крім Nacht)","response":shared_1},
  "time-expressions-learn:im-in-dem:r9hej9:recall:ef6zhi": {"word":"im (= in dem)","translation":"у / в (місяць, пора року)","category":"PRÄPOSITION · MONAT & JAHRESZEIT","example":"Im Mai fahren wir nach Österreich.","exampleTranslation":"У травні ми їдемо до Австрії.","id":"time-expressions-learn:im-in-dem:r9hej9:recall:ef6zhi","targetId":"time-expressions-learn:im-in-dem:r9hej9","type":"recall","promptText":"у / в (місяць, пора року)","response":{"mode":"text","scope":"phrase","accepted":["im (= in dem)"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-expressions-learn:in:4ndvep:recall:1rqm5x9": {"word":"in","translation":"через (проміжок часу в майбутньому)","category":"PRÄPOSITION · ZEITRAUM","example":"In zwei Wochen beginnen die Ferien.","exampleTranslation":"Через два тижні починаються канікули.","id":"time-expressions-learn:in:4ndvep:recall:1rqm5x9","targetId":"time-expressions-learn:in:4ndvep","type":"recall","promptText":"через (проміжок часу в майбутньому)","response":shared_2},
  "time-expressions-learn:nachts:dyb2rl:recall:1wligqf": {"word":"nachts","translation":"уночі / ночами (загалом, регулярно)","category":"ZEITADVERB · NACHT","example":"Das Baby wacht nachts oft auf.","exampleTranslation":"Немовля часто прокидається вночі.","id":"time-expressions-learn:nachts:dyb2rl:recall:1wligqf","targetId":"time-expressions-learn:nachts:dyb2rl","type":"recall","promptText":"уночі / ночами (загалом, регулярно)","response":shared_3},
  "time-expressions-learn:in-der-nacht:1e3aa09:recall:7its9w": {"word":"in der Nacht","translation":"уночі (конкретна ніч)","category":"PRÄPOSITION · NACHT","example":"In der Nacht hat es geschneit.","exampleTranslation":"Уночі випав сніг.","id":"time-expressions-learn:in-der-nacht:1e3aa09:recall:7its9w","targetId":"time-expressions-learn:in-der-nacht:1e3aa09","type":"recall","promptText":"уночі (конкретна ніч)","response":{"mode":"text","scope":"phrase","accepted":["in der Nacht"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-expressions-learn:heute-nacht-letzte-nacht:1l0wgd0:recall:1tt2hc7": {"word":"heute Nacht / letzte Nacht","translation":"цієї ночі / минулої ночі (без прийменника)","category":"ZEITAUSDRUCK · NACHT","example":"Letzte Nacht habe ich schlecht geschlafen.","exampleTranslation":"Минулої ночі я погано спав / спала.","id":"time-expressions-learn:heute-nacht-letzte-nacht:1l0wgd0:recall:1tt2hc7","targetId":"time-expressions-learn:heute-nacht-letzte-nacht:1l0wgd0","type":"recall","promptText":"цієї ночі / минулої ночі (без прийменника)","response":{"mode":"text","scope":"phrase","accepted":["heute Nacht / letzte Nacht"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-expressions-practice:um:1p468zt:cloze:cqijqq": {"word":"Der Kurs beginnt um neun Uhr.","translation":"Курс починається о дев'ятій годині.","category":"ZEIT · LÜCKENTEXT","prompt":"Der Kurs beginnt ___ neun Uhr.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"um","answerTranslation":"о (годині)","practiceType":"cloze","id":"time-expressions-practice:um:1p468zt:cloze:cqijqq","targetId":"time-expressions-practice:um:1p468zt","type":"cloze","explanation":"Для точного часу на годиннику вживаємо um: um neun Uhr, um halb vier.","promptText":"Der Kurs beginnt ___ neun Uhr.","response":shared_0},
  "time-expressions-practice:am:17jtmm9:cloze:ncow6q": {"word":"Am Freitag arbeite ich nicht.","translation":"У п'ятницю я не працюю.","category":"ZEIT · LÜCKENTEXT","prompt":"___ Freitag arbeite ich nicht.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"am","answerTranslation":"у / в (день)","practiceType":"cloze","id":"time-expressions-practice:am:17jtmm9:cloze:ncow6q","targetId":"time-expressions-practice:am:17jtmm9","type":"cloze","explanation":"Перед днями тижня вживаємо am (an + dem): am Freitag, am Montag.","promptText":"___ Freitag arbeite ich nicht.","response":shared_4},
  "time-expressions-practice:am:1irfyzz:cloze:1ar82ys": {"word":"Am Morgen trinke ich Kaffee.","translation":"Уранці я п'ю каву.","category":"ZEIT · LÜCKENTEXT","prompt":"___ Morgen trinke ich Kaffee.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"am","answerTranslation":"у / в (частина дня)","practiceType":"cloze","id":"time-expressions-practice:am:1irfyzz:cloze:1ar82ys","targetId":"time-expressions-practice:am:1irfyzz","type":"cloze","explanation":"Перед частинами доби вживаємо am: am Morgen, am Abend. Виняток — in der Nacht.","promptText":"___ Morgen trinke ich Kaffee.","response":shared_4},
  "time-expressions-practice:im:1g7lkgi:cloze:1cv64ry": {"word":"Wir haben im September Ferien.","translation":"У вересні в нас канікули.","category":"ZEIT · LÜCKENTEXT","prompt":"Wir haben ___ September Ferien.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"im","answerTranslation":"у / в (місяць)","practiceType":"cloze","id":"time-expressions-practice:im:1g7lkgi:cloze:1cv64ry","targetId":"time-expressions-practice:im:1g7lkgi","type":"cloze","explanation":"Перед назвами місяців вживаємо im (in + dem): im September, im Mai.","promptText":"Wir haben ___ September Ferien.","response":shared_5},
  "time-expressions-practice:im:16payfg:cloze:2l3auw": {"word":"Im Sommer schwimmen wir oft.","translation":"Улітку ми часто плаваємо.","category":"ZEIT · LÜCKENTEXT","prompt":"___ Sommer schwimmen wir oft.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"im","answerTranslation":"у / в (пора року)","practiceType":"cloze","id":"time-expressions-practice:im:16payfg:cloze:2l3auw","targetId":"time-expressions-practice:im:16payfg","type":"cloze","explanation":"Перед порами року вживаємо im (in + dem): im Sommer, im Winter.","promptText":"___ Sommer schwimmen wir oft.","response":shared_5},
  "time-expressions-practice:in:1pw3l2:cloze:a8egon": {"word":"In zwei Stunden kommt der Bus.","translation":"Автобус приїде через дві години.","category":"ZEIT · LÜCKENTEXT","prompt":"___ zwei Stunden kommt der Bus.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"in","answerTranslation":"через (проміжок часу)","practiceType":"cloze","id":"time-expressions-practice:in:1pw3l2:cloze:a8egon","targetId":"time-expressions-practice:in:1pw3l2","type":"cloze","explanation":"«Через» + проміжок часу в майбутньому — in: in zwei Stunden, in einer Woche.","promptText":"___ zwei Stunden kommt der Bus.","response":shared_2},
  "time-expressions-practice:nachts:epi1so:cloze:1sfiqkb": {"word":"Ich wache nachts oft auf.","translation":"Я часто прокидаюся вночі.","category":"ZEIT · LÜCKENTEXT","prompt":"Ich wache ___ oft auf.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"nachts","answerTranslation":"уночі / ночами (регулярно)","practiceType":"cloze","id":"time-expressions-practice:nachts:epi1so:cloze:1sfiqkb","targetId":"time-expressions-practice:nachts:epi1so","type":"cloze","explanation":"Прислівник nachts («уночі, ночами») вживається без прийменника й артикля, як morgens чи abends, і пишеться з малої літери.","promptText":"Ich wache ___ oft auf.","response":shared_3},
  "time-expressions-practice:in-der:95fq52:cloze:oelhwq": {"word":"In der Nacht hat es geschneit.","translation":"Уночі випав сніг.","category":"ZEIT · LÜCKENTEXT","prompt":"___ Nacht hat es geschneit.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"in der","answerTranslation":"уночі (конкретна ніч)","practiceType":"cloze","id":"time-expressions-practice:in-der:95fq52:cloze:oelhwq","targetId":"time-expressions-practice:in-der:95fq52","type":"cloze","explanation":"Nacht — виняток серед частин доби: не am, а in der Nacht (die Nacht, Dativ).","promptText":"___ Nacht hat es geschneit.","response":{"mode":"text","scope":"word","accepted":["in der"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-expressions-practice:letzte:jdlham:cloze:1tfshji": {"word":"Letzte Nacht habe ich schlecht geschlafen.","translation":"Минулої ночі я погано спав / спала.","category":"ZEIT · LÜCKENTEXT","prompt":"___ Nacht habe ich schlecht geschlafen.","exampleTranslation":"Доповни речення правильною формою часу.","answer":"letzte","answerTranslation":"минулої (без прийменника)","practiceType":"cloze","id":"time-expressions-practice:letzte:jdlham:cloze:1tfshji","targetId":"time-expressions-practice:letzte:jdlham","type":"cloze","explanation":"«Минулої ночі» — letzte Nacht, без прийменника. Nacht жіночого роду, тому letzte із закінченням -e.","promptText":"___ Nacht habe ich schlecht geschlafen.","response":{"mode":"text","scope":"word","accepted":["letzte"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-learn:funf-nach-zehn:1x004lv:recall:14ozdmb": {"word":"fünf nach zehn","translation":"10:05","category":"UHRZEIT · GESPROCHEN","example":"Es ist fünf nach zehn.","exampleTranslation":"Зараз 10:05.","clock":{"hour":10,"minute":5},"id":"spoken-time-learn:funf-nach-zehn:1x004lv:recall:14ozdmb","targetId":"spoken-time-learn:funf-nach-zehn:1x004lv","type":"recall","promptText":"10:05","response":{"mode":"text","scope":"phrase","accepted":["fünf nach zehn"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-learn:zehn-vor-sechs:ngg70p:recall:11izg7": {"word":"zehn vor sechs","translation":"5:50","category":"UHRZEIT · GESPROCHEN","example":"Es ist zehn vor sechs.","exampleTranslation":"Зараз 5:50.","clock":{"hour":5,"minute":50},"id":"spoken-time-learn:zehn-vor-sechs:ngg70p:recall:11izg7","targetId":"spoken-time-learn:zehn-vor-sechs:ngg70p","type":"recall","promptText":"5:50","response":{"mode":"text","scope":"phrase","accepted":["zehn vor sechs"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-learn:viertel-nach-drei:sesa08:recall:fc930t": {"word":"Viertel nach drei","translation":"3:15","category":"UHRZEIT · GESPROCHEN","example":"Es ist Viertel nach drei.","exampleTranslation":"Зараз 3:15.","clock":{"hour":3,"minute":15},"id":"spoken-time-learn:viertel-nach-drei:sesa08:recall:fc930t","targetId":"spoken-time-learn:viertel-nach-drei:sesa08","type":"recall","promptText":"3:15","response":{"mode":"text","scope":"phrase","accepted":["Viertel nach drei"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-learn:halb-vier:12zbgq1:recall:u6nnn5": {"word":"halb vier","translation":"3:30","category":"UHRZEIT · GESPROCHEN","example":"Es ist halb vier.","exampleTranslation":"Зараз 3:30 — половина до четвертої.","clock":{"hour":3,"minute":30},"id":"spoken-time-learn:halb-vier:12zbgq1:recall:u6nnn5","targetId":"spoken-time-learn:halb-vier:12zbgq1","type":"recall","promptText":"3:30","response":{"mode":"text","scope":"phrase","accepted":["halb vier"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-learn:viertel-vor-sieben:3oq83m:recall:109vnlj": {"word":"Viertel vor sieben","translation":"6:45","category":"UHRZEIT · GESPROCHEN","example":"Es ist Viertel vor sieben.","exampleTranslation":"Зараз 6:45.","clock":{"hour":6,"minute":45},"id":"spoken-time-learn:viertel-vor-sieben:3oq83m:recall:109vnlj","targetId":"spoken-time-learn:viertel-vor-sieben:3oq83m","type":"recall","promptText":"6:45","response":{"mode":"text","scope":"phrase","accepted":["Viertel vor sieben"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-practice:funf-nach-zehn:sbl6m3:cloze:l2803d": {"word":"fünf nach zehn","translation":"10:05","category":"UHRZEIT · GESPROCHEN","prompt":"Es ist 10:05 Uhr.","exampleTranslation":"Напиши час розмовною німецькою.","answer":"fünf nach zehn","answerTranslation":"10:05","practiceType":"cloze","clock":{"hour":10,"minute":5},"id":"spoken-time-practice:funf-nach-zehn:sbl6m3:cloze:l2803d","targetId":"spoken-time-practice:funf-nach-zehn:sbl6m3","type":"cloze","explanation":"Хвилини після повної години позначаємо nach, спочатку хвилини, потім година: 10:05 = fünf nach zehn.","promptText":"Es ist 10:05 Uhr.","response":{"mode":"text","scope":"word","accepted":["fünf nach zehn"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-practice:zehn-vor-sechs:1pjwq7k:cloze:wa3kc6": {"word":"zehn vor sechs","translation":"5:50","category":"UHRZEIT · GESPROCHEN","prompt":"Es ist 5:50 Uhr.","exampleTranslation":"Напиши час розмовною німецькою.","answer":"zehn vor sechs","answerTranslation":"5:50","practiceType":"cloze","clock":{"hour":5,"minute":50},"id":"spoken-time-practice:zehn-vor-sechs:1pjwq7k:cloze:wa3kc6","targetId":"spoken-time-practice:zehn-vor-sechs:1pjwq7k","type":"cloze","explanation":"Хвилини до наступної години позначаємо vor: 5:50 = zehn vor sechs, бо до 6:00 лишається десять хвилин.","promptText":"Es ist 5:50 Uhr.","response":{"mode":"text","scope":"word","accepted":["zehn vor sechs"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-practice:viertel-nach-drei:1gnxfsf:cloze:1iu1k84": {"word":"Viertel nach drei","translation":"3:15","category":"UHRZEIT · GESPROCHEN","prompt":"Es ist 3:15 Uhr.","exampleTranslation":"Напиши час розмовною німецькою.","answer":"Viertel nach drei","answerTranslation":"3:15","practiceType":"cloze","clock":{"hour":3,"minute":15},"id":"spoken-time-practice:viertel-nach-drei:1gnxfsf:cloze:1iu1k84","targetId":"spoken-time-practice:viertel-nach-drei:1gnxfsf","type":"cloze","explanation":"15 хвилин — Viertel, після години — nach: 3:15 = Viertel nach drei.","promptText":"Es ist 3:15 Uhr.","response":{"mode":"text","scope":"word","accepted":["Viertel nach drei"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-practice:halb-vier:1rkd88j:cloze:r80jvp": {"word":"halb vier","translation":"3:30","category":"UHRZEIT · GESPROCHEN","prompt":"Es ist 3:30 Uhr.","exampleTranslation":"Напиши час розмовною німецькою.","answer":"halb vier","answerTranslation":"3:30","practiceType":"cloze","clock":{"hour":3,"minute":30},"id":"spoken-time-practice:halb-vier:1rkd88j:cloze:r80jvp","targetId":"spoken-time-practice:halb-vier:1rkd88j","type":"cloze","explanation":"Halb рахує до наступної години: 3:30 = halb vier («пів на четверту»), а не halb drei.","promptText":"Es ist 3:30 Uhr.","response":{"mode":"text","scope":"word","accepted":["halb vier"],"caseSensitive":false,"punctuationSensitive":false}},
  "spoken-time-practice:viertel-vor-sieben:4b7y60:cloze:18xgs8h": {"word":"Viertel vor sieben","translation":"6:45","category":"UHRZEIT · GESPROCHEN","prompt":"Es ist 6:45 Uhr.","exampleTranslation":"Напиши час розмовною німецькою.","answer":"Viertel vor sieben","answerTranslation":"6:45","practiceType":"cloze","clock":{"hour":6,"minute":45},"id":"spoken-time-practice:viertel-vor-sieben:4b7y60:cloze:18xgs8h","targetId":"spoken-time-practice:viertel-vor-sieben:4b7y60","type":"cloze","explanation":"6:45 — це чверть до наступної години: Viertel vor sieben, а не Viertel nach sechs (це 6:15).","promptText":"Es ist 6:45 Uhr.","response":{"mode":"text","scope":"word","accepted":["Viertel vor sieben"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"um","translation":"о (годині)","category":"PRÄPOSITION · ZEIT","example":"Der Deutschkurs beginnt um acht Uhr.","exampleTranslation":"Курс німецької починається о восьмій годині."},
  {"word":"am (= an dem)","translation":"у / в (день, дата)","category":"PRÄPOSITION · TAG & DATUM","example":"Am Dienstag habe ich frei.","exampleTranslation":"У вівторок я вільний / вільна."},
  {"word":"am (= an dem)","translation":"у / в (частина дня, крім Nacht)","category":"PRÄPOSITION · TAGESZEIT","example":"Am Abend lese ich ein Buch.","exampleTranslation":"Увечері я читаю книжку."},
  {"word":"im (= in dem)","translation":"у / в (місяць, пора року)","category":"PRÄPOSITION · MONAT & JAHRESZEIT","example":"Im Mai fahren wir nach Österreich.","exampleTranslation":"У травні ми їдемо до Австрії."},
  {"word":"in","translation":"через (проміжок часу в майбутньому)","category":"PRÄPOSITION · ZEITRAUM","example":"In zwei Wochen beginnen die Ferien.","exampleTranslation":"Через два тижні починаються канікули."},
  {"word":"nachts","translation":"уночі / ночами (загалом, регулярно)","category":"ZEITADVERB · NACHT","example":"Das Baby wacht nachts oft auf.","exampleTranslation":"Немовля часто прокидається вночі."},
  {"word":"in der Nacht","translation":"уночі (конкретна ніч)","category":"PRÄPOSITION · NACHT","example":"In der Nacht hat es geschneit.","exampleTranslation":"Уночі випав сніг."},
  {"word":"heute Nacht / letzte Nacht","translation":"цієї ночі / минулої ночі (без прийменника)","category":"ZEITAUSDRUCK · NACHT","example":"Letzte Nacht habe ich schlecht geschlafen.","exampleTranslation":"Минулої ночі я погано спав / спала."},
  {"word":"fünf nach zehn","translation":"10:05","category":"UHRZEIT · GESPROCHEN","example":"Es ist fünf nach zehn.","exampleTranslation":"Зараз 10:05.","clock":{"hour":10,"minute":5}},
  {"word":"zehn vor sechs","translation":"5:50","category":"UHRZEIT · GESPROCHEN","example":"Es ist zehn vor sechs.","exampleTranslation":"Зараз 5:50.","clock":{"hour":5,"minute":50}},
  {"word":"Viertel nach drei","translation":"3:15","category":"UHRZEIT · GESPROCHEN","example":"Es ist Viertel nach drei.","exampleTranslation":"Зараз 3:15.","clock":{"hour":3,"minute":15}},
  {"word":"halb vier","translation":"3:30","category":"UHRZEIT · GESPROCHEN","example":"Es ist halb vier.","exampleTranslation":"Зараз 3:30 — половина до четвертої.","clock":{"hour":3,"minute":30}},
  {"word":"Viertel vor sieben","translation":"6:45","category":"UHRZEIT · GESPROCHEN","example":"Es ist Viertel vor sieben.","exampleTranslation":"Зараз 6:45.","clock":{"hour":6,"minute":45}}
];

export default {
  "title": "Часові вирази",
  "label": "Часові вирази",
  "badge": "Zeit",
  "tip": "Use um for clock times, am for days and daytime periods, im for months and seasons, and nachts for habitual night actions.",
  "guide": {
    "title": "Час: um, am, im, in та Nacht",
    "intro": "Ці короткі слова показують, коли щось відбувається. Обирайте форму за типом часу: година, день, місяць, проміжок часу або ніч.",
    "rules": [
      {
        "title": "Уживайте um з точною годиною",
        "detail": "Um відповідає на запитання «о котрій годині?»",
        "formula": "um acht Uhr",
        "visual": {
          "clocks": [
            {
              "hour": 8,
              "minute": 0,
              "text": "um acht Uhr"
            }
          ]
        }
      },
      {
        "title": "Уживайте am з днями, датами й частинами дня",
        "detail": "Am — це скорочення an dem. Воно вживається з днями тижня, датами та Morgen, Vormittag, Mittag, Nachmittag, Abend.",
        "formula": "am Montag · am ersten Mai · am Abend"
      },
      {
        "title": "Уживайте im з місяцями та порами року",
        "detail": "Im — це скорочення in dem.",
        "formula": "im Mai · im Sommer"
      },
      {
        "title": "Уживайте in для майбутнього  проміжку часу",
        "detail": "In показує, через який час щось станеться.",
        "formula": "in zwei Wochen · in einer Stunde"
      },
      {
        "title": "Запам’ятайте особливі форми з Nacht",
        "detail": "Не кажемо am Nacht. Nachts означає «уночі» загалом або регулярно; in der Nacht — під час конкретної ночі. З heute, gestern, letzte не потрібен прийменник.",
        "formula": "nachts · in der Nacht · letzte Nacht"
      },
      {
        "title": "Використовуйте nach і vor для розмовного часу",
        "detail": "Nach означає хвилини після поточної години, vor — хвилини до наступної. Halb vier означає 3:30, тобто половина до четвертої.",
        "formula": "fünf nach zehn · zehn vor sechs · halb vier",
        "visual": {
          "clocks": [
            {
              "hour": 10,
              "minute": 5,
              "text": "fünf nach zehn"
            },
            {
              "hour": 5,
              "minute": 50,
              "text": "zehn vor sechs"
            },
            {
              "hour": 3,
              "minute": 30,
              "text": "halb vier"
            }
          ]
        }
      }
    ]
  },
  "id": "time-expressions",
  "catalog": {"title":"Часові вирази","germanTitle":"Zeitangaben","outcome":"Добирати часові вирази й називати час у розмові.","className":"Граматика"},
  cards,
  stages: [
    {
      "id": "time-expressions-learn",
      "title": "Вивчення часових виразів",
      "objective": "Пов’яжіть um, am, im, in та вирази з Nacht із відповідними часовими значеннями, перш ніж практикувати їх у контексті.",
      "mode": "learn",
      "chapter": "Часові вирази",
      "phase": "Вивчення",
      "progressId": "time-expressions-learn",
      cards: selectCards(cardsByKey, [
        "time-expressions-learn:um:dou3h4:recall:huu355",
        "time-expressions-learn:am-an-dem:1kuubd4:recall:1emvgfd",
        "time-expressions-learn:am-an-dem:wf1hlv:recall:50w6m1",
        "time-expressions-learn:im-in-dem:r9hej9:recall:ef6zhi",
        "time-expressions-learn:in:4ndvep:recall:1rqm5x9",
        "time-expressions-learn:nachts:dyb2rl:recall:1wligqf",
        "time-expressions-learn:in-der-nacht:1e3aa09:recall:7its9w",
        "time-expressions-learn:heute-nacht-letzte-nacht:1l0wgd0:recall:1tt2hc7"
      ]),
    },
    {
      "id": "time-expressions-practice",
      "title": "Практика часових виразів",
      "objective": "Введіть пропущений вираз для часу на годиннику, дати, місяця, пори року, майбутнього проміжку або ночі.",
      "mode": "input",
      "chapter": "Часові вирази",
      "phase": "Практика",
      "progressId": "time-expressions-practice",
      cards: selectCards(cardsByKey, [
        "time-expressions-practice:um:1p468zt:cloze:cqijqq",
        "time-expressions-practice:am:17jtmm9:cloze:ncow6q",
        "time-expressions-practice:am:1irfyzz:cloze:1ar82ys",
        "time-expressions-practice:im:1g7lkgi:cloze:1cv64ry",
        "time-expressions-practice:im:16payfg:cloze:2l3auw",
        "time-expressions-practice:in:1pw3l2:cloze:a8egon",
        "time-expressions-practice:nachts:epi1so:cloze:1sfiqkb",
        "time-expressions-practice:in-der:95fq52:cloze:oelhwq",
        "time-expressions-practice:letzte:jdlham:cloze:1tfshji"
      ]),
    },
    {
      "id": "spoken-time-learn",
      "title": "Вивчення розмовних позначень часу",
      "objective": "Прочитайте повсякденні конструкції з nach, vor, Viertel і halb, а потім назвіть час самостійно.",
      "mode": "learn",
      "chapter": "Час у розмові",
      "phase": "Вивчення",
      "progressId": "spoken-time-learn",
      cards: selectCards(cardsByKey, [
        "spoken-time-learn:funf-nach-zehn:1x004lv:recall:14ozdmb",
        "spoken-time-learn:zehn-vor-sechs:ngg70p:recall:11izg7",
        "spoken-time-learn:viertel-nach-drei:sesa08:recall:fc930t",
        "spoken-time-learn:halb-vier:12zbgq1:recall:u6nnn5",
        "spoken-time-learn:viertel-vor-sieben:3oq83m:recall:109vnlj"
      ]),
    },
    {
      "id": "spoken-time-practice",
      "title": "Практика розмовних позначень часу",
      "objective": "Напишіть повсякденний німецький вираз для часу на електронному годиннику.",
      "mode": "input",
      "chapter": "Час у розмові",
      "phase": "Практика",
      "progressId": "spoken-time-practice",
      cards: selectCards(cardsByKey, [
        "spoken-time-practice:funf-nach-zehn:sbl6m3:cloze:l2803d",
        "spoken-time-practice:zehn-vor-sechs:1pjwq7k:cloze:wa3kc6",
        "spoken-time-practice:viertel-nach-drei:1gnxfsf:cloze:1iu1k84",
        "spoken-time-practice:halb-vier:1rkd88j:cloze:r80jvp",
        "spoken-time-practice:viertel-vor-sieben:4b7y60:cloze:18xgs8h"
      ]),
    },
  ],
};
