import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"word","accepted":["zuerst"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"word","accepted":["geradeaus"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"phrase","accepted":["nach rechts"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"phrase","accepted":["nach links"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = {"mode":"text","scope":"word","accepted":["abbiegen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"mode":"text","scope":"word","accepted":["wenden"],"caseSensitive":false,"punctuationSensitive":false};
const shared_6 = {"mode":"text","scope":"word","accepted":["zurück"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"mode":"text","scope":"phrase","accepted":["an der Kreuzung"],"caseSensitive":false,"punctuationSensitive":false};
const shared_8 = {"mode":"text","scope":"phrase","accepted":["in der Nähe von"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = {"mode":"text","scope":"phrase","accepted":["bis zur Ampel"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"mode":"text","scope":"phrase","accepted":["an der Ampel"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = {"mode":"text","scope":"phrase","accepted":["die erste Straße links"],"caseSensitive":false,"punctuationSensitive":false};
const shared_12 = {"mode":"text","scope":"phrase","accepted":["über die Straße gehen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_13 = [["directions-zuerst-1",{"promptText":"спочатку"}],["directions-zuerst-2",{"promptText":"спочатку"}],["directions-zuerst-3",{"promptText":"спочатку"}],["directions-geradeaus-1",{"promptText":"прямо"}],["directions-geradeaus-2",{"promptText":"прямо"}],["directions-geradeaus-3",{"promptText":"прямо"}],["directions-nach-rechts-1",{"promptText":"праворуч"}],["directions-nach-rechts-2",{"promptText":"праворуч"}],["directions-nach-rechts-3",{"promptText":"праворуч"}],["directions-nach-links-1",{"promptText":"ліворуч"}],["directions-nach-links-2",{"promptText":"ліворуч"}],["directions-nach-links-3",{"promptText":"ліворуч"}],["directions-abbiegen-1",{"promptText":"повертати"}],["directions-abbiegen-2",{"promptText":"повертати"}],["directions-abbiegen-3",{"promptText":"повертати"}],["directions-wenden-1",{"promptText":"розвертатися"}],["directions-wenden-2",{"promptText":"розвертатися"}],["directions-wenden-3",{"promptText":"розвертатися"}],["directions-zurueck-1",{"promptText":"назад"}],["directions-zurueck-2",{"promptText":"назад"}],["directions-zurueck-3",{"promptText":"назад"}]];
const shared_14 = [["directions-kreuzung-1",{"promptText":"на перехресті"}],["directions-kreuzung-2",{"promptText":"на перехресті"}],["directions-kreuzung-3",{"promptText":"на перехресті"}],["directions-naehe-1",{"promptText":"неподалік від"}],["directions-naehe-2",{"promptText":"неподалік від"}],["directions-naehe-3",{"promptText":"неподалік від"}],["directions-bis-ampel-1",{"promptText":"до світлофора"}],["directions-bis-ampel-2",{"promptText":"до світлофора"}],["directions-bis-ampel-3",{"promptText":"до світлофора"}],["directions-an-ampel-1",{"promptText":"на світлофорі"}],["directions-an-ampel-2",{"promptText":"на світлофорі"}],["directions-an-ampel-3",{"promptText":"на світлофорі"}],["directions-erste-strasse-1",{"promptText":"перша вулиця ліворуч"}],["directions-erste-strasse-2",{"promptText":"перша вулиця ліворуч"}],["directions-erste-strasse-3",{"promptText":"перша вулиця ліворуч"}],["directions-ueber-die-strasse-1",{"promptText":"переходити вулицю"}],["directions-ueber-die-strasse-2",{"promptText":"переходити вулицю"}],["directions-ueber-die-strasse-3",{"promptText":"переходити вулицю"}]];

const cards = [
  {"id":"directions-zuerst-1","targetId":"directions-zuerst","type":"recall","word":"zuerst","translation":"спочатку","category":"DIRECTIONS · ORDER","example":"Zuerst gehen Sie bis zur Kreuzung.","exampleTranslation":"Спочатку йдіть до перехрестя.","response":shared_0},
  {"id":"directions-zuerst-2","targetId":"directions-zuerst","type":"recall","word":"zuerst","translation":"спочатку","category":"DIRECTIONS · ORDER","example":"Zuerst fährst du geradeaus.","exampleTranslation":"Спочатку їдь прямо.","response":shared_0},
  {"id":"directions-zuerst-3","targetId":"directions-zuerst","type":"recall","word":"zuerst","translation":"спочатку","category":"DIRECTIONS · ORDER","example":"Zuerst gehen wir zum Bahnhof.","exampleTranslation":"Спочатку ми йдемо до вокзалу.","response":shared_0},
  {"id":"directions-geradeaus-1","targetId":"directions-geradeaus","type":"recall","word":"geradeaus","translation":"прямо","category":"DIRECTIONS · DIRECTION","example":"Gehen Sie hier geradeaus.","exampleTranslation":"Ідіть тут прямо.","response":shared_1,"picture":"up-arrow"},
  {"id":"directions-geradeaus-2","targetId":"directions-geradeaus","type":"recall","word":"geradeaus","translation":"прямо","category":"DIRECTIONS · DIRECTION","example":"Der Bus fährt geradeaus.","exampleTranslation":"Автобус їде прямо.","response":shared_1,"picture":"up-arrow"},
  {"id":"directions-geradeaus-3","targetId":"directions-geradeaus","type":"recall","word":"geradeaus","translation":"прямо","category":"DIRECTIONS · DIRECTION","example":"Fahren Sie an der Ampel geradeaus.","exampleTranslation":"Їдьте прямо на світлофорі.","response":shared_1,"picture":"up-arrow"},
  {"id":"directions-nach-rechts-1","targetId":"directions-nach-rechts","type":"recall","word":"nach rechts","translation":"праворуч","category":"DIRECTIONS · DIRECTION","example":"Biegen Sie an der Kreuzung nach rechts ab.","exampleTranslation":"Поверніть на перехресті праворуч.","response":shared_2,"picture":"right-arrow"},
  {"id":"directions-nach-rechts-2","targetId":"directions-nach-rechts","type":"recall","word":"nach rechts","translation":"праворуч","category":"DIRECTIONS · DIRECTION","example":"Der Weg führt nach rechts.","exampleTranslation":"Дорога веде праворуч.","response":shared_2,"picture":"right-arrow"},
  {"id":"directions-nach-rechts-3","targetId":"directions-nach-rechts","type":"recall","word":"nach rechts","translation":"праворуч","category":"DIRECTIONS · DIRECTION","example":"Gehen Sie an der nächsten Straße nach rechts.","exampleTranslation":"На наступній вулиці йдіть праворуч.","response":shared_2,"picture":"right-arrow"},
  {"id":"directions-nach-links-1","targetId":"directions-nach-links","type":"recall","word":"nach links","translation":"ліворуч","category":"DIRECTIONS · DIRECTION","example":"Biegen Sie an der Ampel nach links ab.","exampleTranslation":"Поверніть ліворуч на світлофорі.","response":shared_3,"picture":"left-arrow"},
  {"id":"directions-nach-links-2","targetId":"directions-nach-links","type":"recall","word":"nach links","translation":"ліворуч","category":"DIRECTIONS · DIRECTION","example":"Gehen Sie nach links.","exampleTranslation":"Ідіть ліворуч.","response":shared_3,"picture":"left-arrow"},
  {"id":"directions-nach-links-3","targetId":"directions-nach-links","type":"recall","word":"nach links","translation":"ліворуч","category":"DIRECTIONS · DIRECTION","example":"Die nächste Straße führt nach links.","exampleTranslation":"Наступна вулиця веде ліворуч.","response":shared_3,"picture":"left-arrow"},
  {"id":"directions-abbiegen-1","targetId":"directions-abbiegen","type":"recall","word":"abbiegen","translation":"повертати","category":"DIRECTIONS · ACTION","example":"Sie müssen hier rechts abbiegen.","exampleTranslation":"Тут потрібно повернути праворуч.","response":shared_4},
  {"id":"directions-abbiegen-2","targetId":"directions-abbiegen","type":"recall","word":"abbiegen","translation":"повертати","category":"DIRECTIONS · ACTION","example":"Wir können an der nächsten Straße links abbiegen.","exampleTranslation":"Ми можемо повернути ліворуч на наступній вулиці.","response":shared_4},
  {"id":"directions-abbiegen-3","targetId":"directions-abbiegen","type":"recall","word":"abbiegen","translation":"повертати","category":"DIRECTIONS · ACTION","example":"An dieser Kreuzung dürfen Sie nicht abbiegen.","exampleTranslation":"На цьому перехресті не можна повертати.","response":shared_4},
  {"id":"directions-wenden-1","targetId":"directions-wenden","type":"recall","word":"wenden","translation":"розвертатися","category":"DIRECTIONS · ACTION","example":"Wenden Sie bitte an der Kreuzung.","exampleTranslation":"Будь ласка, розверніться на перехресті.","response":shared_5},
  {"id":"directions-wenden-2","targetId":"directions-wenden","type":"recall","word":"wenden","translation":"розвертатися","category":"DIRECTIONS · ACTION","example":"Hier können Sie wenden.","exampleTranslation":"Тут ви можете розвернутися.","response":shared_5},
  {"id":"directions-wenden-3","targetId":"directions-wenden","type":"recall","word":"wenden","translation":"розвертатися","category":"DIRECTIONS · ACTION","example":"Das Auto wendet auf der Straße.","exampleTranslation":"Автомобіль розвертається на дорозі.","response":shared_5},
  {"id":"directions-zurueck-1","targetId":"directions-zurueck","type":"recall","word":"zurück","translation":"назад","category":"DIRECTIONS · DIRECTION","example":"Gehen Sie bitte ein Stück zurück.","exampleTranslation":"Пройдіть, будь ласка, трохи назад.","response":shared_6},
  {"id":"directions-zurueck-2","targetId":"directions-zurueck","type":"recall","word":"zurück","translation":"назад","category":"DIRECTIONS · DIRECTION","example":"Fahren Sie bis zur Ampel und dann wieder zurück.","exampleTranslation":"Їдьте до світлофора, а потім назад.","response":shared_6},
  {"id":"directions-zurueck-3","targetId":"directions-zurueck","type":"recall","word":"zurück","translation":"назад","category":"DIRECTIONS · DIRECTION","example":"Wir gehen zusammen zurück zum Bahnhof.","exampleTranslation":"Ми разом повертаємося назад до вокзалу.","response":shared_6},
  {"id":"directions-kreuzung-1","targetId":"directions-an-der-kreuzung","type":"recall","word":"an der Kreuzung","translation":"на перехресті","category":"DIRECTIONS · LANDMARK","example":"Biegen Sie an der Kreuzung links ab.","exampleTranslation":"Поверніть ліворуч на перехресті.","response":shared_7,"noun":{"article":"die","word":"Kreuzung","gender":"feminine","exampleWord":"Kreuzung"}},
  {"id":"directions-kreuzung-2","targetId":"directions-an-der-kreuzung","type":"recall","word":"an der Kreuzung","translation":"на перехресті","category":"DIRECTIONS · LANDMARK","example":"An der Kreuzung gehen Sie geradeaus.","exampleTranslation":"На перехресті йдіть прямо.","response":shared_7,"noun":{"article":"die","word":"Kreuzung","gender":"feminine","exampleWord":"Kreuzung"}},
  {"id":"directions-kreuzung-3","targetId":"directions-an-der-kreuzung","type":"recall","word":"an der Kreuzung","translation":"на перехресті","category":"DIRECTIONS · LANDMARK","example":"Wir treffen uns an der Kreuzung.","exampleTranslation":"Ми зустрінемося на перехресті.","response":shared_7,"noun":{"article":"die","word":"Kreuzung","gender":"feminine","exampleWord":"Kreuzung"}},
  {"id":"directions-naehe-1","targetId":"directions-in-der-naehe-von","type":"recall","word":"in der Nähe von","translation":"неподалік від","category":"DIRECTIONS · LOCATION","example":"Das Hotel liegt in der Nähe von einem Park.","exampleTranslation":"Готель розташований неподалік від парку.","response":shared_8,"noun":{"article":"die","word":"Nähe","gender":"feminine","exampleWord":"Nähe"}},
  {"id":"directions-naehe-2","targetId":"directions-in-der-naehe-von","type":"recall","word":"in der Nähe von","translation":"неподалік від","category":"DIRECTIONS · LOCATION","example":"Die Haltestelle ist in der Nähe von unserem Hotel.","exampleTranslation":"Зупинка неподалік від нашого готелю.","response":shared_8,"noun":{"article":"die","word":"Nähe","gender":"feminine","exampleWord":"Nähe"}},
  {"id":"directions-naehe-3","targetId":"directions-in-der-naehe-von","type":"recall","word":"in der Nähe von","translation":"неподалік від","category":"DIRECTIONS · LOCATION","example":"Gibt es hier ein Café in der Nähe von der Schule?","exampleTranslation":"Тут є кафе неподалік від школи?","response":shared_8,"noun":{"article":"die","word":"Nähe","gender":"feminine","exampleWord":"Nähe"}},
  {"id":"directions-bis-ampel-1","targetId":"directions-bis-zur-ampel","type":"recall","word":"bis zur Ampel","translation":"до світлофора","category":"DIRECTIONS · LANDMARK","example":"Gehen Sie bis zur Ampel.","exampleTranslation":"Ідіть до світлофора.","response":shared_9,"noun":{"article":"die","word":"Ampel","gender":"feminine","exampleWord":"Ampel"},"picture":"vertical-traffic-light"},
  {"id":"directions-bis-ampel-2","targetId":"directions-bis-zur-ampel","type":"recall","word":"bis zur Ampel","translation":"до світлофора","category":"DIRECTIONS · LANDMARK","example":"Fahren Sie bis zur Ampel und dann nach links.","exampleTranslation":"Їдьте до світлофора, а потім поверніть ліворуч.","response":shared_9,"noun":{"article":"die","word":"Ampel","gender":"feminine","exampleWord":"Ampel"},"picture":"vertical-traffic-light"},
  {"id":"directions-bis-ampel-3","targetId":"directions-bis-zur-ampel","type":"recall","word":"bis zur Ampel","translation":"до світлофора","category":"DIRECTIONS · LANDMARK","example":"Bis zur Ampel ist es nicht weit.","exampleTranslation":"До світлофора недалеко.","response":shared_9,"noun":{"article":"die","word":"Ampel","gender":"feminine","exampleWord":"Ampel"},"picture":"vertical-traffic-light"},
  {"id":"directions-an-ampel-1","targetId":"directions-an-der-ampel","type":"recall","word":"an der Ampel","translation":"на світлофорі","category":"DIRECTIONS · LANDMARK","example":"Biegen Sie an der Ampel rechts ab.","exampleTranslation":"Поверніть праворуч на світлофорі.","response":shared_10,"noun":{"article":"die","word":"Ampel","gender":"feminine","exampleWord":"Ampel"},"picture":"vertical-traffic-light"},
  {"id":"directions-an-ampel-2","targetId":"directions-an-der-ampel","type":"recall","word":"an der Ampel","translation":"на світлофорі","category":"DIRECTIONS · LANDMARK","example":"Wir warten an der Ampel.","exampleTranslation":"Ми чекаємо на світлофорі.","response":shared_10,"noun":{"article":"die","word":"Ampel","gender":"feminine","exampleWord":"Ampel"},"picture":"vertical-traffic-light"},
  {"id":"directions-an-ampel-3","targetId":"directions-an-der-ampel","type":"recall","word":"an der Ampel","translation":"на світлофорі","category":"DIRECTIONS · LANDMARK","example":"An der Ampel gehen Sie über die Straße.","exampleTranslation":"На світлофорі перейдіть через дорогу.","response":shared_10,"noun":{"article":"die","word":"Ampel","gender":"feminine","exampleWord":"Ampel"},"picture":"vertical-traffic-light"},
  {"id":"directions-erste-strasse-1","targetId":"directions-die-erste-strasse-links","type":"recall","word":"die erste Straße links","translation":"перша вулиця ліворуч","category":"DIRECTIONS · ROUTE","example":"Nehmen Sie die erste Straße links.","exampleTranslation":"Поверніть на першу вулицю ліворуч.","response":shared_11,"noun":{"article":"die","word":"Straße","gender":"feminine","exampleWord":"Straße"}},
  {"id":"directions-erste-strasse-2","targetId":"directions-die-erste-strasse-links","type":"recall","word":"die erste Straße links","translation":"перша вулиця ліворуч","category":"DIRECTIONS · ROUTE","example":"Die erste Straße links führt zum Bahnhof.","exampleTranslation":"Перша вулиця ліворуч веде до вокзалу.","response":shared_11,"noun":{"article":"die","word":"Straße","gender":"feminine","exampleWord":"Straße"}},
  {"id":"directions-erste-strasse-3","targetId":"directions-die-erste-strasse-links","type":"recall","word":"die erste Straße links","translation":"перша вулиця ліворуч","category":"DIRECTIONS · ROUTE","example":"Gehen Sie bis zur ersten Straße links.","exampleTranslation":"Ідіть до першої вулиці ліворуч.","response":shared_11,"noun":{"article":"die","word":"Straße","gender":"feminine","exampleWord":"Straße"}},
  {"id":"directions-ueber-die-strasse-1","targetId":"directions-ueber-die-strasse-gehen","type":"recall","word":"über die Straße gehen","translation":"переходити вулицю","category":"DIRECTIONS · ACTION","example":"Gehen Sie an der Ampel über die Straße.","exampleTranslation":"Перейдіть вулицю на світлофорі.","response":shared_12,"noun":{"article":"die","word":"Straße","gender":"feminine","exampleWord":"Straße"}},
  {"id":"directions-ueber-die-strasse-2","targetId":"directions-ueber-die-strasse-gehen","type":"recall","word":"über die Straße gehen","translation":"переходити вулицю","category":"DIRECTIONS · ACTION","example":"Wir gehen zusammen über die Straße.","exampleTranslation":"Ми разом переходимо вулицю.","response":shared_12,"noun":{"article":"die","word":"Straße","gender":"feminine","exampleWord":"Straße"}},
  {"id":"directions-ueber-die-strasse-3","targetId":"directions-ueber-die-strasse-gehen","type":"recall","word":"über die Straße gehen","translation":"переходити вулицю","category":"DIRECTIONS · ACTION","example":"Gehen Sie vorsichtig über die Straße.","exampleTranslation":"Обережно переходьте вулицю.","response":shared_12,"noun":{"article":"die","word":"Straße","gender":"feminine","exampleWord":"Straße"}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Як пояснити дорогу",
  "label": "Як пояснити дорогу",
  "badge": "Weg",
  "tip": "Give clear route instructions with direction words and familiar street landmarks.",
  "guide": {
    "title": "Запитати й пояснити дорогу",
    "intro": "Вивчіть короткі вказівки для маршруту: спочатку задайте послідовність, потім назвіть напрямок і орієнтир.",
    "rules": [
      {
        "title": "Zuerst: спочатку",
        "detail": "Zuerst може стояти на початку речення. Відмінюване дієслово залишається на другому місці, а підмет іде після нього.",
        "formula": "Zuerst gehen Sie geradeaus. · Zuerst fährst du bis zur Ampel.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Zuerst"
              },
              {
                "role": "verb",
                "text": "gehen"
              },
              {
                "role": "middle",
                "text": "Sie geradeaus"
              }
            ]
          ]
        }
      },
      {
        "title": "Праворуч, ліворуч і прямо",
        "detail": "Nach rechts і nach links називають напрямок; geradeaus означає рух прямо.",
        "formula": "Gehen Sie geradeaus. · Biegen Sie nach rechts ab.",
        "visual": {
          "pictures": [
            {
              "picture": "up-arrow",
              "word": "geradeaus"
            },
            {
              "picture": "right-arrow",
              "word": "nach rechts"
            },
            {
              "picture": "left-arrow",
              "word": "nach links"
            }
          ]
        }
      },
      {
        "title": "Відокремлюване abbiegen",
        "detail": "У головному реченні відмінюється biegen, а префікс ab стоїть наприкінці. В інфінітиві слово пишеться разом: abbiegen.",
        "formula": "Sie biegen links ab. · Sie müssen links abbiegen.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Sie"
              },
              {
                "role": "verb",
                "text": "biegen"
              },
              {
                "role": "middle",
                "text": "links"
              },
              {
                "role": "end",
                "text": "ab"
              }
            ]
          ]
        }
      },
      {
        "title": "Орієнтири та відмінки",
        "detail": "An der Kreuzung і an der Ampel позначають місце. Bis zur Ampel означає рух до світлофора; von керує Dativ, а zur — це скорочення zu der.",
        "formula": "an der Kreuzung · bis zur Ampel · in der Nähe von einem Park"
      }
    ]
  },
  "id": "giving-directions",
  "catalog": {"title":"Як пояснити дорогу","germanTitle":"Den Weg beschreiben","outcome":"Пояснювати прості маршрути й розташування знайомих місць у місті.","className":"Лексика","level":"A1"},
  cards,
  stages: [
    {
      "id": "directions-instructions-learn",
      "title": "Вивчення: пояснення дороги",
      "objective": "Пояснюйте простий маршрут за допомогою слів послідовності, напрямків і дієслів руху.",
      "mode": "learn",
      "chapter": "Пояснення дороги",
      "phase": "Вивчення",
      "progressId": "directions-instructions-learn",
      cards: selectCards(cardsByKey, [
        ["directions-zuerst-1",{"promptText":"спочатку"}],
        ["directions-zuerst-2",{"promptText":"спочатку"}],
        ["directions-zuerst-3",{"promptText":"спочатку"}],
        ["directions-geradeaus-1",{"promptText":"прямо"}],
        ["directions-geradeaus-2",{"promptText":"прямо"}],
        ["directions-geradeaus-3",{"promptText":"прямо"}],
        ["directions-nach-rechts-1",{"promptText":"праворуч"}],
        ["directions-nach-rechts-2",{"promptText":"праворуч"}],
        ["directions-nach-rechts-3",{"promptText":"праворуч"}],
        ["directions-nach-links-1",{"promptText":"ліворуч"}],
        ["directions-nach-links-2",{"promptText":"ліворуч"}],
        ["directions-nach-links-3",{"promptText":"ліворуч"}],
        ["directions-abbiegen-1",{"promptText":"повертати"}],
        ["directions-abbiegen-2",{"promptText":"повертати"}],
        ["directions-abbiegen-3",{"promptText":"повертати"}],
        ["directions-wenden-1",{"promptText":"розвертатися"}],
        ["directions-wenden-2",{"promptText":"розвертатися"}],
        ["directions-wenden-3",{"promptText":"розвертатися"}],
        ["directions-zurueck-1",{"promptText":"назад"}],
        ["directions-zurueck-2",{"promptText":"назад"}],
        ["directions-zurueck-3",{"promptText":"назад"}]
      ]),
    },
    {
      "id": "directions-instructions-recall",
      "title": "Практика: пояснення дороги",
      "objective": "Напишіть відповідь німецькою за українським значенням. Пояснюйте простий маршрут за допомогою слів послідовності, напрямків і дієслів руху.",
      "mode": "input",
      "chapter": "Пояснення дороги",
      "phase": "Практика",
      "progressId": "directions-instructions-recall",
      cards: selectCards(cardsByKey, [
        ["directions-zuerst-1",{"promptText":"спочатку"}],
        ["directions-zuerst-2",{"promptText":"спочатку"}],
        ["directions-zuerst-3",{"promptText":"спочатку"}],
        ["directions-geradeaus-1",{"promptText":"прямо"}],
        ["directions-geradeaus-2",{"promptText":"прямо"}],
        ["directions-geradeaus-3",{"promptText":"прямо"}],
        ["directions-nach-rechts-1",{"promptText":"праворуч"}],
        ["directions-nach-rechts-2",{"promptText":"праворуч"}],
        ["directions-nach-rechts-3",{"promptText":"праворуч"}],
        ["directions-nach-links-1",{"promptText":"ліворуч"}],
        ["directions-nach-links-2",{"promptText":"ліворуч"}],
        ["directions-nach-links-3",{"promptText":"ліворуч"}],
        ["directions-abbiegen-1",{"promptText":"повертати"}],
        ["directions-abbiegen-2",{"promptText":"повертати"}],
        ["directions-abbiegen-3",{"promptText":"повертати"}],
        ["directions-wenden-1",{"promptText":"розвертатися"}],
        ["directions-wenden-2",{"promptText":"розвертатися"}],
        ["directions-wenden-3",{"promptText":"розвертатися"}],
        ["directions-zurueck-1",{"promptText":"назад"}],
        ["directions-zurueck-2",{"promptText":"назад"}],
        ["directions-zurueck-3",{"promptText":"назад"}]
      ]),
    },
    {
      "id": "directions-landmarks-learn",
      "title": "Вивчення: вуличні орієнтири",
      "objective": "Описуйте розташування місць і маршрути через перехрестя, світлофори й вулиці.",
      "mode": "learn",
      "chapter": "Вуличні орієнтири",
      "phase": "Вивчення",
      "progressId": "directions-landmarks-learn",
      cards: selectCards(cardsByKey, [
        ["directions-kreuzung-1",{"promptText":"на перехресті"}],
        ["directions-kreuzung-2",{"promptText":"на перехресті"}],
        ["directions-kreuzung-3",{"promptText":"на перехресті"}],
        ["directions-naehe-1",{"promptText":"неподалік від"}],
        ["directions-naehe-2",{"promptText":"неподалік від"}],
        ["directions-naehe-3",{"promptText":"неподалік від"}],
        ["directions-bis-ampel-1",{"promptText":"до світлофора"}],
        ["directions-bis-ampel-2",{"promptText":"до світлофора"}],
        ["directions-bis-ampel-3",{"promptText":"до світлофора"}],
        ["directions-an-ampel-1",{"promptText":"на світлофорі"}],
        ["directions-an-ampel-2",{"promptText":"на світлофорі"}],
        ["directions-an-ampel-3",{"promptText":"на світлофорі"}],
        ["directions-erste-strasse-1",{"promptText":"перша вулиця ліворуч"}],
        ["directions-erste-strasse-2",{"promptText":"перша вулиця ліворуч"}],
        ["directions-erste-strasse-3",{"promptText":"перша вулиця ліворуч"}],
        ["directions-ueber-die-strasse-1",{"promptText":"переходити вулицю"}],
        ["directions-ueber-die-strasse-2",{"promptText":"переходити вулицю"}],
        ["directions-ueber-die-strasse-3",{"promptText":"переходити вулицю"}]
      ]),
    },
    {
      "id": "directions-landmarks-recall",
      "title": "Практика: вуличні орієнтири",
      "objective": "Напишіть відповідь німецькою за українським значенням. Описуйте розташування місць і маршрути через перехрестя, світлофори й вулиці.",
      "mode": "input",
      "chapter": "Вуличні орієнтири",
      "phase": "Практика",
      "progressId": "directions-landmarks-recall",
      cards: selectCards(cardsByKey, [
        ["directions-kreuzung-1",{"promptText":"на перехресті"}],
        ["directions-kreuzung-2",{"promptText":"на перехресті"}],
        ["directions-kreuzung-3",{"promptText":"на перехресті"}],
        ["directions-naehe-1",{"promptText":"неподалік від"}],
        ["directions-naehe-2",{"promptText":"неподалік від"}],
        ["directions-naehe-3",{"promptText":"неподалік від"}],
        ["directions-bis-ampel-1",{"promptText":"до світлофора"}],
        ["directions-bis-ampel-2",{"promptText":"до світлофора"}],
        ["directions-bis-ampel-3",{"promptText":"до світлофора"}],
        ["directions-an-ampel-1",{"promptText":"на світлофорі"}],
        ["directions-an-ampel-2",{"promptText":"на світлофорі"}],
        ["directions-an-ampel-3",{"promptText":"на світлофорі"}],
        ["directions-erste-strasse-1",{"promptText":"перша вулиця ліворуч"}],
        ["directions-erste-strasse-2",{"promptText":"перша вулиця ліворуч"}],
        ["directions-erste-strasse-3",{"promptText":"перша вулиця ліворуч"}],
        ["directions-ueber-die-strasse-1",{"promptText":"переходити вулицю"}],
        ["directions-ueber-die-strasse-2",{"promptText":"переходити вулицю"}],
        ["directions-ueber-die-strasse-3",{"promptText":"переходити вулицю"}]
      ]),
    },
  ],
};
