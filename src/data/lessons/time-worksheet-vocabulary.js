import { selectCards } from "../shared.js";

const shared_0 = {"article":"der","word":"Baum","gender":"masculine","plural":{"article":"die","word":"Bäume","exampleWord":"Bäumen"}};
const shared_1 = {"article":"das","word":"Blatt","gender":"neuter","plural":{"article":"die","word":"Blätter","exampleWord":"Blätter"}};
const shared_2 = {"article":"der","word":"Weihnachtsmann","gender":"masculine","exampleWord":"Weihnachtsmann"};
const shared_3 = {"article":"der","word":"Pilz","gender":"masculine","plural":{"article":"die","word":"Pilze","exampleWord":"Pilze"}};
const shared_4 = {"article":"der","word":"Vogel","gender":"masculine","plural":{"article":"die","word":"Vögel","exampleWord":"Vögel"}};

const cardsByKey = {
  "time-worksheet-vocabulary-learn:der-baum-die-baume:1t1ve86:recall:1e7qqwn": {"word":"der Baum / die Bäume","translation":"дерево / дерева","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Herbst fallen die Blätter von den Bäumen.","exampleTranslation":"Восени листя опадає з дерев.","noun":shared_0,"picture":"deciduous-tree","id":"time-worksheet-vocabulary-learn:der-baum-die-baume:1t1ve86:recall:1e7qqwn","targetId":"time-worksheet-vocabulary-learn:der-baum-die-baume:1t1ve86","type":"recall","promptText":"дерево / дерева","response":{"mode":"text","scope":"phrase","accepted":["der Baum / die Bäume"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:das-blatt-die-blatter:1bhdrfs:recall:3u9wia": {"word":"das Blatt / die Blätter","translation":"листок / листя","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Herbst fallen die Blätter von den Bäumen.","exampleTranslation":"Восени листя опадає з дерев.","noun":shared_1,"picture":"leaf-fluttering-in-wind","id":"time-worksheet-vocabulary-learn:das-blatt-die-blatter:1bhdrfs:recall:3u9wia","targetId":"time-worksheet-vocabulary-learn:das-blatt-die-blatter:1bhdrfs","type":"recall","promptText":"листок / листя","response":{"mode":"text","scope":"phrase","accepted":["das Blatt / die Blätter"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:fallen:fc97ui:recall:1uju5ln": {"word":"fallen","translation":"падати / опадати","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Herbst fallen die Blätter von den Bäumen.","exampleTranslation":"Восени листя опадає з дерев.","id":"time-worksheet-vocabulary-learn:fallen:fc97ui:recall:1uju5ln","targetId":"time-worksheet-vocabulary-learn:fallen:fc97ui","type":"recall","promptText":"падати / опадати","response":{"mode":"text","scope":"word","accepted":["fallen"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:die-kirche:opewj8:recall:18o039l": {"word":"die Kirche","translation":"церква","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Am Sonntag gehen wir in die Kirche.","exampleTranslation":"У неділю ми йдемо до церкви.","noun":{"article":"die","word":"Kirche","gender":"feminine","exampleWord":"Kirche"},"picture":"church","id":"time-worksheet-vocabulary-learn:die-kirche:opewj8:recall:18o039l","targetId":"time-worksheet-vocabulary-learn:die-kirche:opewj8","type":"recall","promptText":"церква","response":{"mode":"text","scope":"phrase","accepted":["die Kirche"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:das-restaurant:dchb0x:recall:19wmyuy": {"word":"das Restaurant","translation":"ресторан","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Wir treffen uns vor dem Restaurant.","exampleTranslation":"Ми зустрічаємося перед рестораном.","noun":{"article":"das","word":"Restaurant","gender":"neuter","exampleWord":"Restaurant"},"picture":"fork-and-knife-with-plate","id":"time-worksheet-vocabulary-learn:das-restaurant:dchb0x:recall:19wmyuy","targetId":"time-worksheet-vocabulary-learn:das-restaurant:dchb0x","type":"recall","promptText":"ресторан","response":{"mode":"text","scope":"phrase","accepted":["das Restaurant"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:der-weihnachtsmann:1pgux38:recall:jytdws": {"word":"der Weihnachtsmann","translation":"Санта-Клаус","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Der Weihnachtsmann kommt zu den Kindern.","exampleTranslation":"Санта-Клаус приходить до дітей.","noun":shared_2,"picture":"santa-claus","id":"time-worksheet-vocabulary-learn:der-weihnachtsmann:1pgux38:recall:jytdws","targetId":"time-worksheet-vocabulary-learn:der-weihnachtsmann:1pgux38","type":"recall","promptText":"Санта-Клаус","response":{"mode":"text","scope":"phrase","accepted":["der Weihnachtsmann"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:die-sekunde:l4ki4e:recall:1yqqm9w": {"word":"die Sekunde","translation":"секунда","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Eine Minute hat sechzig Sekunden.","exampleTranslation":"Одна хвилина має шістдесят секунд.","noun":{"article":"die","word":"Sekunde","gender":"feminine"},"id":"time-worksheet-vocabulary-learn:die-sekunde:l4ki4e:recall:1yqqm9w","targetId":"time-worksheet-vocabulary-learn:die-sekunde:l4ki4e","type":"recall","promptText":"секунда","response":{"mode":"text","scope":"phrase","accepted":["die Sekunde"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:die-minute:mnfqtm:recall:oq8ctz": {"word":"die Minute","translation":"хвилина","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Eine Minute hat sechzig Sekunden.","exampleTranslation":"Одна хвилина має шістдесят секунд.","noun":{"article":"die","word":"Minute","gender":"feminine","exampleWord":"Minute"},"id":"time-worksheet-vocabulary-learn:die-minute:mnfqtm:recall:oq8ctz","targetId":"time-worksheet-vocabulary-learn:die-minute:mnfqtm","type":"recall","promptText":"хвилина","response":{"mode":"text","scope":"phrase","accepted":["die Minute"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:bluhen:5ze1gz:recall:dll8y8": {"word":"blühen","translation":"цвісти","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Frühling blühen die Blumen.","exampleTranslation":"Навесні квітнуть квіти.","picture":"blossom","id":"time-worksheet-vocabulary-learn:bluhen:5ze1gz:recall:dll8y8","targetId":"time-worksheet-vocabulary-learn:bluhen:5ze1gz","type":"recall","promptText":"цвісти","response":{"mode":"text","scope":"word","accepted":["blühen"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:der-pilz-die-pilze:1l0wijn:recall:15wa7xq": {"word":"der Pilz / die Pilze","translation":"гриб / гриби","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Herbst sammeln wir viele Pilze.","exampleTranslation":"Восени ми збираємо багато грибів.","noun":shared_3,"picture":"mushroom","id":"time-worksheet-vocabulary-learn:der-pilz-die-pilze:1l0wijn:recall:15wa7xq","targetId":"time-worksheet-vocabulary-learn:der-pilz-die-pilze:1l0wijn","type":"recall","promptText":"гриб / гриби","response":{"mode":"text","scope":"phrase","accepted":["der Pilz / die Pilze"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:das-fitnessstudio:fe215z:recall:c6cw5y": {"word":"das Fitnessstudio","translation":"фітнес-центр / спортзал","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Am Abend gehe ich ins Fitnessstudio.","exampleTranslation":"Увечері я йду до фітнес-центру.","noun":{"article":"das","word":"Fitnessstudio","gender":"neuter","exampleWord":"Fitnessstudio"},"picture":"person-lifting-weights","id":"time-worksheet-vocabulary-learn:das-fitnessstudio:fe215z:recall:c6cw5y","targetId":"time-worksheet-vocabulary-learn:das-fitnessstudio:fe215z","type":"recall","promptText":"фітнес-центр / спортзал","response":{"mode":"text","scope":"phrase","accepted":["das Fitnessstudio"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:die-warme:1esqfji:recall:13f6rzb": {"word":"die Wärme","translation":"тепло","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Winter fliegen die Vögel in die Wärme.","exampleTranslation":"Узимку птахи відлітають у теплі краї.","noun":{"article":"die","word":"Wärme","gender":"feminine","exampleWord":"Wärme"},"picture":"sun","id":"time-worksheet-vocabulary-learn:die-warme:1esqfji:recall:13f6rzb","targetId":"time-worksheet-vocabulary-learn:die-warme:1esqfji","type":"recall","promptText":"тепло","response":{"mode":"text","scope":"phrase","accepted":["die Wärme"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:der-vogel-die-vogel:2k7atu:recall:cu0kgd": {"word":"der Vogel / die Vögel","translation":"птах / птахи","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Winter fliegen die Vögel in die Wärme.","exampleTranslation":"Узимку птахи відлітають у теплі краї.","noun":shared_4,"picture":"bird","id":"time-worksheet-vocabulary-learn:der-vogel-die-vogel:2k7atu:recall:cu0kgd","targetId":"time-worksheet-vocabulary-learn:der-vogel-die-vogel:2k7atu","type":"recall","promptText":"птах / птахи","response":{"mode":"text","scope":"phrase","accepted":["der Vogel / die Vögel"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:verbringen:595n2h:recall:14n1etz": {"word":"verbringen","translation":"проводити (час)","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Sommer verbringen wir zusammen Urlaub.","exampleTranslation":"Улітку ми разом проводимо відпустку.","id":"time-worksheet-vocabulary-learn:verbringen:595n2h:recall:14n1etz","targetId":"time-worksheet-vocabulary-learn:verbringen:595n2h","type":"recall","promptText":"проводити (час)","response":{"mode":"text","scope":"word","accepted":["verbringen"],"caseSensitive":false,"punctuationSensitive":false}},
  "time-worksheet-vocabulary-learn:genie-en:4nwt6h:recall:y4tp2d": {"word":"genießen","translation":"насолоджуватися","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Frühling genieße ich jeden Morgen Kaffee.","exampleTranslation":"Навесні я щоранку насолоджуюся кавою.","id":"time-worksheet-vocabulary-learn:genie-en:4nwt6h:recall:y4tp2d","targetId":"time-worksheet-vocabulary-learn:genie-en:4nwt6h","type":"recall","promptText":"насолоджуватися","response":{"mode":"text","scope":"word","accepted":["genießen"],"caseSensitive":false,"punctuationSensitive":false}},
};

const cards = [
  {"word":"der Baum / die Bäume","translation":"дерево / дерева","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Herbst fallen die Blätter von den Bäumen.","exampleTranslation":"Восени листя опадає з дерев.","noun":shared_0,"picture":"deciduous-tree"},
  {"word":"das Blatt / die Blätter","translation":"листок / листя","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Herbst fallen die Blätter von den Bäumen.","exampleTranslation":"Восени листя опадає з дерев.","noun":shared_1,"picture":"leaf-fluttering-in-wind"},
  {"word":"fallen","translation":"падати / опадати","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Herbst fallen die Blätter von den Bäumen.","exampleTranslation":"Восени листя опадає з дерев."},
  {"word":"die Kirche","translation":"церква","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Am Sonntag gehen wir in die Kirche.","exampleTranslation":"У неділю ми йдемо до церкви.","noun":{"article":"die","word":"Kirche","gender":"feminine","exampleWord":"Kirche"},"picture":"church"},
  {"word":"das Restaurant","translation":"ресторан","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Wir treffen uns vor dem Restaurant.","exampleTranslation":"Ми зустрічаємося перед рестораном.","noun":{"article":"das","word":"Restaurant","gender":"neuter","exampleWord":"Restaurant"},"picture":"fork-and-knife-with-plate"},
  {"word":"der Weihnachtsmann","translation":"Санта-Клаус","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Der Weihnachtsmann kommt zu den Kindern.","exampleTranslation":"Санта-Клаус приходить до дітей.","noun":shared_2,"picture":"santa-claus"},
  {"word":"die Sekunde","translation":"секунда","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Eine Minute hat sechzig Sekunden.","exampleTranslation":"Одна хвилина має шістдесят секунд.","noun":{"article":"die","word":"Sekunde","gender":"feminine"}},
  {"word":"die Minute","translation":"хвилина","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Eine Minute hat sechzig Sekunden.","exampleTranslation":"Одна хвилина має шістдесят секунд.","noun":{"article":"die","word":"Minute","gender":"feminine","exampleWord":"Minute"}},
  {"word":"blühen","translation":"цвісти","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Frühling blühen die Blumen.","exampleTranslation":"Навесні квітнуть квіти.","picture":"blossom"},
  {"word":"der Pilz / die Pilze","translation":"гриб / гриби","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Herbst sammeln wir viele Pilze.","exampleTranslation":"Восени ми збираємо багато грибів.","noun":shared_3,"picture":"mushroom"},
  {"word":"das Fitnessstudio","translation":"фітнес-центр / спортзал","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Am Abend gehe ich ins Fitnessstudio.","exampleTranslation":"Увечері я йду до фітнес-центру.","noun":{"article":"das","word":"Fitnessstudio","gender":"neuter","exampleWord":"Fitnessstudio"},"picture":"person-lifting-weights"},
  {"word":"die Wärme","translation":"тепло","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Winter fliegen die Vögel in die Wärme.","exampleTranslation":"Узимку птахи відлітають у теплі краї.","noun":{"article":"die","word":"Wärme","gender":"feminine","exampleWord":"Wärme"},"picture":"sun"},
  {"word":"der Vogel / die Vögel","translation":"птах / птахи","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Winter fliegen die Vögel in die Wärme.","exampleTranslation":"Узимку птахи відлітають у теплі краї.","noun":shared_4,"picture":"bird"},
  {"word":"verbringen","translation":"проводити (час)","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Sommer verbringen wir zusammen Urlaub.","exampleTranslation":"Улітку ми разом проводимо відпустку."},
  {"word":"genießen","translation":"насолоджуватися","category":"ZEIT-ARBEITSBLATT · WORTSCHATZ","example":"Im Frühling genieße ich jeden Morgen Kaffee.","exampleTranslation":"Навесні я щоранку насолоджуюся кавою."}
];

export default {
  "title": "Пори року й розпорядок дня",
  "label": "Пори року й розпорядок дня",
  "badge": "Zeit",
  "tip": "Learn each new word with the seasonal or daily-routine context from the worksheet.",
  "guide": {
    "title": "Словник: час і пори року",
    "intro": "У цьому уроці зібрано лише нові слова з аркуша про час. Вивчайте іменники разом з артиклем і формою множини, а дієслова — у короткому реченні.",
    "rules": [
      {
        "detail": "Вивчайте іменники з артиклем: der Baum, die Kirche, das Restaurant.",
        "visual": {
          "pictures": [
            {
              "picture": "deciduous-tree",
              "noun": {
                "article": "der",
                "word": "Baum",
                "gender": "masculine",
                "exampleWord": "Baum"
              }
            },
            {
              "picture": "church",
              "noun": {
                "article": "die",
                "word": "Kirche",
                "gender": "feminine",
                "exampleWord": "Kirche"
              }
            },
            {
              "picture": "fork-and-knife-with-plate",
              "noun": {
                "article": "das",
                "word": "Restaurant",
                "gender": "neuter",
                "exampleWord": "Restaurant"
              }
            }
          ]
        }
      },
      "Форма множини наведена там, де вона є в аркуші: die Bäume, die Blätter, die Pilze, die Vögel.",
      "Дієслова fallen, blühen, verbringen і genießen найкраще запам'ятовувати разом із сезонним контекстом."
    ]
  },
  "id": "time-worksheet-vocabulary",
  "catalog": {"title":"Пори року й розпорядок дня","germanTitle":"Jahreszeiten und Tagesablauf","outcome":"Уживати лексику про пори року та розпорядок дня в контексті.","className":"Лексика"},
  cards,
  stages: [
    {
      "id": "time-worksheet-vocabulary-learn",
      "title": "Вивчення: пори року й розпорядок дня",
      "objective": "Вивчіть лексику про пори року й щоденні справи з матеріалу про часові вирази.",
      "mode": "learn",
      "chapter": "Пори року й розпорядок дня",
      "phase": "Вивчення",
      "progressId": "time-worksheet-vocabulary-learn",
      cards: selectCards(cardsByKey, [
        "time-worksheet-vocabulary-learn:der-baum-die-baume:1t1ve86:recall:1e7qqwn",
        "time-worksheet-vocabulary-learn:das-blatt-die-blatter:1bhdrfs:recall:3u9wia",
        "time-worksheet-vocabulary-learn:fallen:fc97ui:recall:1uju5ln",
        "time-worksheet-vocabulary-learn:die-kirche:opewj8:recall:18o039l",
        "time-worksheet-vocabulary-learn:das-restaurant:dchb0x:recall:19wmyuy",
        "time-worksheet-vocabulary-learn:der-weihnachtsmann:1pgux38:recall:jytdws",
        "time-worksheet-vocabulary-learn:die-sekunde:l4ki4e:recall:1yqqm9w",
        "time-worksheet-vocabulary-learn:die-minute:mnfqtm:recall:oq8ctz",
        "time-worksheet-vocabulary-learn:bluhen:5ze1gz:recall:dll8y8",
        "time-worksheet-vocabulary-learn:der-pilz-die-pilze:1l0wijn:recall:15wa7xq",
        "time-worksheet-vocabulary-learn:das-fitnessstudio:fe215z:recall:c6cw5y",
        "time-worksheet-vocabulary-learn:die-warme:1esqfji:recall:13f6rzb",
        "time-worksheet-vocabulary-learn:der-vogel-die-vogel:2k7atu:recall:cu0kgd",
        "time-worksheet-vocabulary-learn:verbringen:595n2h:recall:14n1etz",
        "time-worksheet-vocabulary-learn:genie-en:4nwt6h:recall:y4tp2d"
      ]),
    },
    {
      "id": "time-worksheet-vocabulary-recall",
      "title": "Практика: пори року й розпорядок дня",
      "objective": "Напишіть відповідь німецькою за українським значенням. Вивчіть лексику про пори року й щоденні справи з матеріалу про часові вирази.",
      "mode": "input",
      "chapter": "Пори року й розпорядок дня",
      "phase": "Практика",
      "progressId": "time-worksheet-vocabulary-recall",
      cards: selectCards(cardsByKey, [
        ["time-worksheet-vocabulary-learn:der-baum-die-baume:1t1ve86:recall:1e7qqwn",{"id":"time-worksheet-vocabulary-recall:der-baum-die-baume:1t1ve86:recall:1e7qqwn","targetId":"time-worksheet-vocabulary-recall:der-baum-die-baume:1t1ve86"}],
        ["time-worksheet-vocabulary-learn:das-blatt-die-blatter:1bhdrfs:recall:3u9wia",{"id":"time-worksheet-vocabulary-recall:das-blatt-die-blatter:1bhdrfs:recall:3u9wia","targetId":"time-worksheet-vocabulary-recall:das-blatt-die-blatter:1bhdrfs"}],
        ["time-worksheet-vocabulary-learn:fallen:fc97ui:recall:1uju5ln",{"id":"time-worksheet-vocabulary-recall:fallen:fc97ui:recall:1uju5ln","targetId":"time-worksheet-vocabulary-recall:fallen:fc97ui"}],
        ["time-worksheet-vocabulary-learn:die-kirche:opewj8:recall:18o039l",{"id":"time-worksheet-vocabulary-recall:die-kirche:opewj8:recall:18o039l","targetId":"time-worksheet-vocabulary-recall:die-kirche:opewj8"}],
        ["time-worksheet-vocabulary-learn:das-restaurant:dchb0x:recall:19wmyuy",{"id":"time-worksheet-vocabulary-recall:das-restaurant:dchb0x:recall:19wmyuy","targetId":"time-worksheet-vocabulary-recall:das-restaurant:dchb0x"}],
        ["time-worksheet-vocabulary-learn:der-weihnachtsmann:1pgux38:recall:jytdws",{"id":"time-worksheet-vocabulary-recall:der-weihnachtsmann:1pgux38:recall:jytdws","targetId":"time-worksheet-vocabulary-recall:der-weihnachtsmann:1pgux38"}],
        ["time-worksheet-vocabulary-learn:die-sekunde:l4ki4e:recall:1yqqm9w",{"id":"time-worksheet-vocabulary-recall:die-sekunde:l4ki4e:recall:1yqqm9w","targetId":"time-worksheet-vocabulary-recall:die-sekunde:l4ki4e"}],
        ["time-worksheet-vocabulary-learn:die-minute:mnfqtm:recall:oq8ctz",{"id":"time-worksheet-vocabulary-recall:die-minute:mnfqtm:recall:oq8ctz","targetId":"time-worksheet-vocabulary-recall:die-minute:mnfqtm"}],
        ["time-worksheet-vocabulary-learn:bluhen:5ze1gz:recall:dll8y8",{"id":"time-worksheet-vocabulary-recall:bluhen:5ze1gz:recall:dll8y8","targetId":"time-worksheet-vocabulary-recall:bluhen:5ze1gz"}],
        ["time-worksheet-vocabulary-learn:der-pilz-die-pilze:1l0wijn:recall:15wa7xq",{"id":"time-worksheet-vocabulary-recall:der-pilz-die-pilze:1l0wijn:recall:15wa7xq","targetId":"time-worksheet-vocabulary-recall:der-pilz-die-pilze:1l0wijn"}],
        ["time-worksheet-vocabulary-learn:das-fitnessstudio:fe215z:recall:c6cw5y",{"id":"time-worksheet-vocabulary-recall:das-fitnessstudio:fe215z:recall:c6cw5y","targetId":"time-worksheet-vocabulary-recall:das-fitnessstudio:fe215z"}],
        ["time-worksheet-vocabulary-learn:die-warme:1esqfji:recall:13f6rzb",{"id":"time-worksheet-vocabulary-recall:die-warme:1esqfji:recall:13f6rzb","targetId":"time-worksheet-vocabulary-recall:die-warme:1esqfji"}],
        ["time-worksheet-vocabulary-learn:der-vogel-die-vogel:2k7atu:recall:cu0kgd",{"id":"time-worksheet-vocabulary-recall:der-vogel-die-vogel:2k7atu:recall:cu0kgd","targetId":"time-worksheet-vocabulary-recall:der-vogel-die-vogel:2k7atu"}],
        ["time-worksheet-vocabulary-learn:verbringen:595n2h:recall:14n1etz",{"id":"time-worksheet-vocabulary-recall:verbringen:595n2h:recall:14n1etz","targetId":"time-worksheet-vocabulary-recall:verbringen:595n2h"}],
        ["time-worksheet-vocabulary-learn:genie-en:4nwt6h:recall:y4tp2d",{"id":"time-worksheet-vocabulary-recall:genie-en:4nwt6h:recall:y4tp2d","targetId":"time-worksheet-vocabulary-recall:genie-en:4nwt6h"}]
      ]),
    },
  ],
};
