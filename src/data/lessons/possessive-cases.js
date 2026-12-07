import { selectCards } from "../shared.js";

const shared_0 = [{"label":"der","gender":"masculine"},{"label":"das","gender":"neuter"},{"label":"die","gender":"feminine"},{"label":"Plural","gender":"plural"}];
const shared_1 = [{"stem":"mein","ending":""},{"stem":"mein","ending":""},{"stem":"mein","ending":"e"},{"stem":"mein","ending":"e"}];
const shared_2 = {"label":"Nom.","title":"Nominativ","cells":shared_1};
const shared_3 = [{"stem":"mein","ending":"en"},{"stem":"mein","ending":""},{"stem":"mein","ending":"e"},{"stem":"mein","ending":"e"}];
const shared_4 = {"label":"Akk.","title":"Akkusativ","cells":shared_3};
const shared_5 = [{"stem":"mein","ending":"em"},{"stem":"mein","ending":"em"},{"stem":"mein","ending":"er"},{"stem":"mein","ending":"en"}];
const shared_6 = {"label":"Dat.","title":"Dativ","cells":shared_5};
const shared_7 = [shared_2,shared_4,shared_6];
const shared_8 = {"mode":"text","scope":"word","accepted":["deinen"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = [{"stem":"dein","ending":""},{"stem":"dein","ending":""},{"stem":"dein","ending":"e"},{"stem":"dein","ending":"e"}];
const shared_10 = {"label":"Nom.","title":"Nominativ","cells":shared_9};
const shared_11 = [{"stem":"dein","ending":"en"},{"stem":"dein","ending":""},{"stem":"dein","ending":"e"},{"stem":"dein","ending":"e"}];
const shared_12 = {"label":"Akk.","title":"Akkusativ","cells":shared_11};
const shared_13 = [{"stem":"dein","ending":"em"},{"stem":"dein","ending":"em"},{"stem":"dein","ending":"er"},{"stem":"dein","ending":"en"}];
const shared_14 = {"label":"Dat.","title":"Dativ","cells":shared_13};
const shared_15 = [shared_10,shared_12,shared_14];
const shared_16 = {"mode":"text","scope":"word","accepted":["ihren"],"caseSensitive":true,"punctuationSensitive":false};
const shared_17 = [{"stem":"ihr","ending":""},{"stem":"ihr","ending":""},{"stem":"ihr","ending":"e"},{"stem":"ihr","ending":"e"}];
const shared_18 = {"label":"Nom.","title":"Nominativ","cells":shared_17};
const shared_19 = [{"stem":"ihr","ending":"en"},{"stem":"ihr","ending":""},{"stem":"ihr","ending":"e"},{"stem":"ihr","ending":"e"}];
const shared_20 = {"label":"Akk.","title":"Akkusativ","cells":shared_19};
const shared_21 = [{"stem":"ihr","ending":"em"},{"stem":"ihr","ending":"em"},{"stem":"ihr","ending":"er"},{"stem":"ihr","ending":"en"}];
const shared_22 = {"label":"Dat.","title":"Dativ","cells":shared_21};
const shared_23 = [shared_18,shared_20,shared_22];
const shared_24 = {"mode":"text","scope":"word","accepted":["euren","eueren"],"caseSensitive":false,"punctuationSensitive":false};
const shared_25 = [{"stem":"euer","ending":""},{"stem":"euer","ending":""},{"stem":"eur","ending":"e"},{"stem":"eur","ending":"e"}];
const shared_26 = {"label":"Nom.","title":"Nominativ","cells":shared_25};
const shared_27 = [{"stem":"eur","ending":"en"},{"stem":"euer","ending":""},{"stem":"eur","ending":"e"},{"stem":"eur","ending":"e"}];
const shared_28 = {"label":"Akk.","title":"Akkusativ","cells":shared_27};
const shared_29 = [{"stem":"eur","ending":"em"},{"stem":"eur","ending":"em"},{"stem":"eur","ending":"er"},{"stem":"eur","ending":"en"}];
const shared_30 = {"label":"Dat.","title":"Dativ","cells":shared_29};
const shared_31 = [shared_26,shared_28,shared_30];
const shared_32 = {"mode":"text","scope":"word","accepted":["Ihren"],"caseSensitive":true,"punctuationSensitive":false};
const shared_33 = [{"stem":"Ihr","ending":""},{"stem":"Ihr","ending":""},{"stem":"Ihr","ending":"e"},{"stem":"Ihr","ending":"e"}];
const shared_34 = {"label":"Nom.","title":"Nominativ","cells":shared_33};
const shared_35 = [{"stem":"Ihr","ending":"en"},{"stem":"Ihr","ending":""},{"stem":"Ihr","ending":"e"},{"stem":"Ihr","ending":"e"}];
const shared_36 = {"label":"Akk.","title":"Akkusativ","cells":shared_35};
const shared_37 = [{"stem":"Ihr","ending":"em"},{"stem":"Ihr","ending":"em"},{"stem":"Ihr","ending":"er"},{"stem":"Ihr","ending":"en"}];
const shared_38 = {"label":"Dat.","title":"Dativ","cells":shared_37};
const shared_39 = [shared_34,shared_36,shared_38];
const shared_40 = [{"stem":"unser","ending":""},{"stem":"unser","ending":""},{"stem":"unser","ending":"e"},{"stem":"unser","ending":"e"}];
const shared_41 = {"label":"Nom.","title":"Nominativ","cells":shared_40};
const shared_42 = [{"stem":"unser","ending":"en"},{"stem":"unser","ending":""},{"stem":"unser","ending":"e"},{"stem":"unser","ending":"e"}];
const shared_43 = {"label":"Akk.","title":"Akkusativ","cells":shared_42};
const shared_44 = [{"stem":"unser","ending":"em"},{"stem":"unser","ending":"em"},{"stem":"unser","ending":"er"},{"stem":"unser","ending":"en"}];
const shared_45 = {"label":"Dat.","title":"Dativ","cells":shared_44};
const shared_46 = [shared_41,shared_43,shared_45];
const shared_47 = [{"stem":"sein","ending":""},{"stem":"sein","ending":""},{"stem":"sein","ending":"e"},{"stem":"sein","ending":"e"}];
const shared_48 = {"label":"Nom.","title":"Nominativ","cells":shared_47};
const shared_49 = [{"stem":"sein","ending":"en"},{"stem":"sein","ending":""},{"stem":"sein","ending":"e"},{"stem":"sein","ending":"e"}];
const shared_50 = {"label":"Akk.","title":"Akkusativ","cells":shared_49};
const shared_51 = [{"stem":"sein","ending":"em"},{"stem":"sein","ending":"em"},{"stem":"sein","ending":"er"},{"stem":"sein","ending":"en"}];
const shared_52 = {"label":"Dat.","title":"Dativ","cells":shared_51};
const shared_53 = [shared_48,shared_50,shared_52];
const shared_54 = {"mode":"text","scope":"word","accepted":["ihre"],"caseSensitive":true,"punctuationSensitive":false};
const shared_55 = {"mode":"text","scope":"word","accepted":["eure","euere"],"caseSensitive":false,"punctuationSensitive":false};
const shared_56 = {"mode":"text","scope":"word","accepted":["Ihre"],"caseSensitive":true,"punctuationSensitive":false};
const shared_57 = {"mode":"text","scope":"word","accepted":["ihrem"],"caseSensitive":true,"punctuationSensitive":false};
const shared_58 = {"mode":"text","scope":"word","accepted":["eurem","euerem"],"caseSensitive":false,"punctuationSensitive":false};
const shared_59 = {"mode":"text","scope":"word","accepted":["Ihrem"],"caseSensitive":true,"punctuationSensitive":false};
const shared_60 = ["possessive-accusative-masculine-brother","possessive-accusative-masculine-key","possessive-accusative-masculine-her-father","possessive-accusative-masculine-your-dog","possessive-accusative-masculine-formal-passport","possessive-accusative-neuter-our-car","possessive-accusative-neuter-his-book","possessive-accusative-neuter-their-child","possessive-accusative-neuter-your-house","possessive-accusative-neuter-formal-ticket","possessive-accusative-feminine-my-bag","possessive-accusative-feminine-his-sister","possessive-accusative-feminine-her-mother","possessive-accusative-feminine-your-apartment","possessive-accusative-feminine-formal-address","possessive-accusative-plural-your-shoes","possessive-accusative-plural-our-friends","possessive-accusative-plural-their-children","possessive-accusative-plural-your-parents","possessive-accusative-plural-formal-bags"];
const shared_61 = ["possessive-dative-masculine-brother","possessive-dative-masculine-your-father","possessive-dative-masculine-her-father","possessive-dative-masculine-your-dog","possessive-dative-masculine-formal-husband","possessive-dative-neuter-our-car","possessive-dative-neuter-his-child","possessive-dative-neuter-their-child","possessive-dative-neuter-your-house","possessive-dative-neuter-formal-car","possessive-dative-feminine-my-sister","possessive-dative-feminine-his-mother","possessive-dative-feminine-her-bag","possessive-dative-feminine-your-apartment","possessive-dative-feminine-formal-daughter","possessive-dative-plural-your-friends","possessive-dative-plural-our-children","possessive-dative-plural-their-cars","possessive-dative-plural-your-parents","possessive-dative-plural-formal-children"];
const shared_62 = [["possessive-accusative-masculine-brother",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-masculine-key",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-masculine-her-father",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-masculine-your-dog",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-masculine-formal-passport",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-neuter-our-car",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-neuter-his-book",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-neuter-their-child",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-neuter-your-house",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-neuter-formal-ticket",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-feminine-my-bag",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-feminine-his-sister",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-feminine-her-mother",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-feminine-your-apartment",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-feminine-formal-address",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-plural-your-shoes",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-plural-our-friends",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-plural-their-children",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-plural-your-parents",{"category":"POSSESSIVE ENDING"}],["possessive-accusative-plural-formal-bags",{"category":"POSSESSIVE ENDING"}],["possessive-dative-masculine-brother",{"category":"POSSESSIVE ENDING"}],["possessive-dative-masculine-your-father",{"category":"POSSESSIVE ENDING"}],["possessive-dative-masculine-her-father",{"category":"POSSESSIVE ENDING"}],["possessive-dative-masculine-your-dog",{"category":"POSSESSIVE ENDING"}],["possessive-dative-masculine-formal-husband",{"category":"POSSESSIVE ENDING"}],["possessive-dative-neuter-our-car",{"category":"POSSESSIVE ENDING"}],["possessive-dative-neuter-his-child",{"category":"POSSESSIVE ENDING"}],["possessive-dative-neuter-their-child",{"category":"POSSESSIVE ENDING"}],["possessive-dative-neuter-your-house",{"category":"POSSESSIVE ENDING"}],["possessive-dative-neuter-formal-car",{"category":"POSSESSIVE ENDING"}],["possessive-dative-feminine-my-sister",{"category":"POSSESSIVE ENDING"}],["possessive-dative-feminine-his-mother",{"category":"POSSESSIVE ENDING"}],["possessive-dative-feminine-her-bag",{"category":"POSSESSIVE ENDING"}],["possessive-dative-feminine-your-apartment",{"category":"POSSESSIVE ENDING"}],["possessive-dative-feminine-formal-daughter",{"category":"POSSESSIVE ENDING"}],["possessive-dative-plural-your-friends",{"category":"POSSESSIVE ENDING"}],["possessive-dative-plural-our-children",{"category":"POSSESSIVE ENDING"}],["possessive-dative-plural-their-cars",{"category":"POSSESSIVE ENDING"}],["possessive-dative-plural-your-parents",{"category":"POSSESSIVE ENDING"}],["possessive-dative-plural-formal-children",{"category":"POSSESSIVE ENDING"}]];

const cards = [
  {"id":"possessive-accusative-masculine-brother","targetId":"possessive-accusative-masculine","type":"cloze","word":"meinen","promptText":"Ich besuche ___ Bruder.","support":"Я відвідую свого брата. Іменник: der Bruder; власник: ich (я).","translation":"Я відвідую свого брата.","studyTranslation":"Akkusativ · der Bruder · мій","example":"Ich besuche meinen Bruder.","explanation":"Besuchen вимагає Akkusativ. Der Bruder — чоловічий рід: mein + -en → meinen.","category":"POSSESSIVE ENDING · AKKUSATIV · MASKULINUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["meinen"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"der","word":"Bruder","gender":"masculine","exampleWord":"Bruder"},"answerParts":{"stem":"mein","ending":"en"},"paradigm":{"title":"mein + закінчення","columns":shared_0,"rows":shared_7,"active":{"row":1,"column":0}}},
  {"id":"possessive-accusative-masculine-key","targetId":"possessive-accusative-masculine","type":"cloze","word":"deinen","promptText":"Suchst du ___ Schlüssel?","support":"Ти шукаєш свій ключ? Іменник: der Schlüssel; власник: du (ти).","translation":"Ти шукаєш свій ключ?","studyTranslation":"Akkusativ · der Schlüssel · твій","example":"Suchst du deinen Schlüssel?","explanation":"Suchen вимагає Akkusativ. Der Schlüssel — чоловічий рід: dein + -en → deinen.","category":"POSSESSIVE ENDING · AKKUSATIV · MASKULINUM","practiceVariants":false,"response":shared_8,"noun":{"article":"der","word":"Schlüssel","gender":"masculine","exampleWord":"Schlüssel"},"answerParts":{"stem":"dein","ending":"en"},"paradigm":{"title":"dein + закінчення","columns":shared_0,"rows":shared_15,"active":{"row":1,"column":0}}},
  {"id":"possessive-accusative-masculine-her-father","targetId":"possessive-accusative-masculine","type":"cloze","word":"ihren","promptText":"Wir sehen ___ Vater im Park.","support":"Ми бачимо її тата в парку. Іменник: der Vater; власниця: sie (вона).","translation":"Ми бачимо її тата в парку.","studyTranslation":"Akkusativ · der Vater · її","example":"Wir sehen ihren Vater im Park.","explanation":"Sehen вимагає Akkusativ. Der Vater — чоловічий рід: ihr + -en → ihren. «Її» пишемо з малої літери.","category":"POSSESSIVE ENDING · AKKUSATIV · MASKULINUM","practiceVariants":false,"response":shared_16,"noun":{"article":"der","word":"Vater","gender":"masculine","exampleWord":"Vater"},"answerParts":{"stem":"ihr","ending":"en"},"paradigm":{"title":"ihr + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":1,"column":0}}},
  {"id":"possessive-accusative-masculine-your-dog","targetId":"possessive-accusative-masculine","type":"cloze","word":"euren","promptText":"Ich höre ___ Hund.","support":"Я чую вашого собаку. Іменник: der Hund; власники: ihr (ви, неформально, кілька людей).","translation":"Я чую вашого собаку.","studyTranslation":"Akkusativ · der Hund · ваш (неформально)","example":"Ich höre euren Hund.","explanation":"Hören вимагає Akkusativ. Der Hund — чоловічий рід: euer + -en → euren (також eueren). Зазвичай внутрішнє e випадає.","category":"POSSESSIVE ENDING · AKKUSATIV · MASKULINUM","practiceVariants":false,"response":shared_24,"noun":{"article":"der","word":"Hund","gender":"masculine","exampleWord":"Hund"},"answerParts":{"stem":"eur","ending":"en"},"paradigm":{"title":"euer + закінчення","columns":shared_0,"rows":shared_31,"active":{"row":1,"column":0}}},
  {"id":"possessive-accusative-masculine-formal-passport","targetId":"possessive-accusative-masculine","type":"cloze","word":"Ihren","promptText":"Haben Sie ___ Pass dabei?","support":"У Вас із собою Ваш паспорт? Іменник: der Pass; власник: Sie (Ви, ввічливо).","translation":"У Вас із собою Ваш паспорт?","studyTranslation":"Akkusativ · der Pass · Ваш (ввічливо)","example":"Haben Sie Ihren Pass dabei?","explanation":"Haben вимагає Akkusativ. Der Pass — чоловічий рід: Ihr + -en → Ihren. Ввічливе «Ваш» завжди пишемо з великої літери.","category":"POSSESSIVE ENDING · AKKUSATIV · MASKULINUM","practiceVariants":false,"response":shared_32,"noun":{"article":"der","word":"Pass","gender":"masculine","exampleWord":"Pass"},"answerParts":{"stem":"Ihr","ending":"en"},"paradigm":{"title":"Ihr + закінчення","columns":shared_0,"rows":shared_39,"active":{"row":1,"column":0}}},
  {"id":"possessive-accusative-neuter-our-car","targetId":"possessive-accusative-neuter","type":"cloze","word":"unser","promptText":"Wir verkaufen ___ Auto.","support":"Ми продаємо свій автомобіль. Іменник: das Auto; власники: wir (ми).","translation":"Ми продаємо свій автомобіль.","studyTranslation":"Akkusativ · das Auto · наш","example":"Wir verkaufen unser Auto.","explanation":"Verkaufen вимагає Akkusativ. Das Auto — середній рід, тому без закінчення: unser Auto, а не unseren Auto.","category":"POSSESSIVE ENDING · AKKUSATIV · NEUTRUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["unser"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"das","word":"Auto","gender":"neuter","exampleWord":"Auto"},"answerParts":{"stem":"unser","ending":""},"paradigm":{"title":"unser + закінчення","columns":shared_0,"rows":shared_46,"active":{"row":1,"column":1}}},
  {"id":"possessive-accusative-neuter-his-book","targetId":"possessive-accusative-neuter","type":"cloze","word":"sein","promptText":"Anna liest ___ Buch.","support":"Анна читає його книжку. Іменник: das Buch; власник: er (він).","translation":"Анна читає його книжку.","studyTranslation":"Akkusativ · das Buch · його","example":"Anna liest sein Buch.","explanation":"Lesen вимагає Akkusativ. Das Buch — середній рід: sein без закінчення. Власник er визначає основу, а не рід книжки.","category":"POSSESSIVE ENDING · AKKUSATIV · NEUTRUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["sein"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"das","word":"Buch","gender":"neuter","exampleWord":"Buch"},"answerParts":{"stem":"sein","ending":""},"paradigm":{"title":"sein + закінчення","columns":shared_0,"rows":shared_53,"active":{"row":1,"column":1}}},
  {"id":"possessive-accusative-neuter-their-child","targetId":"possessive-accusative-neuter","type":"cloze","word":"ihr","promptText":"Ich kenne ___ Kind.","support":"Я знаю їхню дитину. Іменник: das Kind; власники: sie (вони).","translation":"Я знаю їхню дитину.","studyTranslation":"Akkusativ · das Kind · їхній","example":"Ich kenne ihr Kind.","explanation":"Kennen вимагає Akkusativ. Das Kind — середній рід у німецькій, тому ihr без закінчення. «Їхній» пишемо з малої літери.","category":"POSSESSIVE ENDING · AKKUSATIV · NEUTRUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["ihr"],"caseSensitive":true,"punctuationSensitive":false},"noun":{"article":"das","word":"Kind","gender":"neuter","exampleWord":"Kind"},"answerParts":{"stem":"ihr","ending":""},"paradigm":{"title":"ihr + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":1,"column":1}}},
  {"id":"possessive-accusative-neuter-your-house","targetId":"possessive-accusative-neuter","type":"cloze","word":"euer","promptText":"Wir gehen in ___ Haus.","support":"Ми йдемо у ваш будинок. Іменник: das Haus; власники: ihr (ви, неформально, кілька людей).","translation":"Ми йдемо у ваш будинок.","studyTranslation":"Akkusativ · das Haus · ваш (неформально)","example":"Wir gehen in euer Haus.","explanation":"In описує напрямок (Wohin?), тому Akkusativ. Das Haus — середній рід: euer без закінчення; внутрішнє e зберігається.","category":"POSSESSIVE ENDING · AKKUSATIV · NEUTRUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["euer"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"answerParts":{"stem":"euer","ending":""},"paradigm":{"title":"euer + закінчення","columns":shared_0,"rows":shared_31,"active":{"row":1,"column":1}}},
  {"id":"possessive-accusative-neuter-formal-ticket","targetId":"possessive-accusative-neuter","type":"cloze","word":"Ihr","promptText":"Zeigen Sie bitte ___ Ticket.","support":"Покажіть, будь ласка, Ваш квиток. Іменник: das Ticket; власник: Sie (Ви, ввічливо).","translation":"Покажіть, будь ласка, Ваш квиток.","studyTranslation":"Akkusativ · das Ticket · Ваш (ввічливо)","example":"Zeigen Sie bitte Ihr Ticket.","explanation":"Предмет, який показують, стоїть в Akkusativ. Das Ticket — середній рід: Ihr без закінчення, з великої літери.","category":"POSSESSIVE ENDING · AKKUSATIV · NEUTRUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["Ihr"],"caseSensitive":true,"punctuationSensitive":false},"noun":{"article":"das","word":"Ticket","gender":"neuter","exampleWord":"Ticket"},"answerParts":{"stem":"Ihr","ending":""},"paradigm":{"title":"Ihr + закінчення","columns":shared_0,"rows":shared_39,"active":{"row":1,"column":1}}},
  {"id":"possessive-accusative-feminine-my-bag","targetId":"possessive-accusative-feminine","type":"cloze","word":"meine","promptText":"Ich suche ___ Tasche.","support":"Я шукаю свою сумку. Іменник: die Tasche; власник: ich (я).","translation":"Я шукаю свою сумку.","studyTranslation":"Akkusativ · die Tasche · моя","example":"Ich suche meine Tasche.","explanation":"Suchen вимагає Akkusativ. Die Tasche — жіночий рід: mein + -e → meine, як у Nominativ.","category":"POSSESSIVE ENDING · AKKUSATIV · FEMININUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["meine"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"answerParts":{"stem":"mein","ending":"e"},"paradigm":{"title":"mein + закінчення","columns":shared_0,"rows":shared_7,"active":{"row":1,"column":2}}},
  {"id":"possessive-accusative-feminine-his-sister","targetId":"possessive-accusative-feminine","type":"cloze","word":"seine","promptText":"Wir besuchen ___ Schwester.","support":"Ми відвідуємо його сестру. Іменник: die Schwester; власник: er (він).","translation":"Ми відвідуємо його сестру.","studyTranslation":"Akkusativ · die Schwester · його","example":"Wir besuchen seine Schwester.","explanation":"Besuchen вимагає Akkusativ. Die Schwester — жіночий рід: sein + -e → seine. Er визначає основу sein, Schwester — закінчення -e.","category":"POSSESSIVE ENDING · AKKUSATIV · FEMININUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["seine"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"die","word":"Schwester","gender":"feminine","exampleWord":"Schwester"},"answerParts":{"stem":"sein","ending":"e"},"paradigm":{"title":"sein + закінчення","columns":shared_0,"rows":shared_53,"active":{"row":1,"column":2}}},
  {"id":"possessive-accusative-feminine-her-mother","targetId":"possessive-accusative-feminine","type":"cloze","word":"ihre","promptText":"Das Geschenk ist für ___ Mutter.","support":"Подарунок для її мами. Іменник: die Mutter; власниця: sie (вона).","translation":"Подарунок для її мами.","studyTranslation":"Akkusativ · die Mutter · її","example":"Das Geschenk ist für ihre Mutter.","explanation":"Für завжди вимагає Akkusativ. Die Mutter — жіночий рід: ihr + -e → ihre. «Її» пишемо з малої літери.","category":"POSSESSIVE ENDING · AKKUSATIV · FEMININUM","practiceVariants":false,"response":shared_54,"noun":{"article":"die","word":"Mutter","gender":"feminine","exampleWord":"Mutter"},"answerParts":{"stem":"ihr","ending":"e"},"paradigm":{"title":"ihr + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":1,"column":2}}},
  {"id":"possessive-accusative-feminine-your-apartment","targetId":"possessive-accusative-feminine","type":"cloze","word":"eure","promptText":"Mögt ihr ___ Wohnung?","support":"Вам подобається ваша квартира? Іменник: die Wohnung; власники: ihr (ви, неформально, кілька людей).","translation":"Вам подобається ваша квартира?","studyTranslation":"Akkusativ · die Wohnung · ваша (неформально)","example":"Mögt ihr eure Wohnung?","explanation":"Mögen вимагає Akkusativ. Die Wohnung — жіночий рід: euer + -e → eure (також euere). Зазвичай внутрішнє e випадає.","category":"POSSESSIVE ENDING · AKKUSATIV · FEMININUM","practiceVariants":false,"response":shared_55,"noun":{"article":"die","word":"Wohnung","gender":"feminine","exampleWord":"Wohnung"},"answerParts":{"stem":"eur","ending":"e"},"paradigm":{"title":"euer + закінчення","columns":shared_0,"rows":shared_31,"active":{"row":1,"column":2}}},
  {"id":"possessive-accusative-feminine-formal-address","targetId":"possessive-accusative-feminine","type":"cloze","word":"Ihre","promptText":"Ich brauche ___ Adresse.","support":"Мені потрібна Ваша адреса. Іменник: die Adresse; власник: Sie (Ви, ввічливо).","translation":"Мені потрібна Ваша адреса.","studyTranslation":"Akkusativ · die Adresse · Ваша (ввічливо)","example":"Ich brauche Ihre Adresse.","explanation":"Brauchen вимагає Akkusativ. Die Adresse — жіночий рід: Ihr + -e → Ihre. Ввічливе «Ваша» пишемо з великої літери.","category":"POSSESSIVE ENDING · AKKUSATIV · FEMININUM","practiceVariants":false,"response":shared_56,"noun":{"article":"die","word":"Adresse","gender":"feminine","exampleWord":"Adresse"},"answerParts":{"stem":"Ihr","ending":"e"},"paradigm":{"title":"Ihr + закінчення","columns":shared_0,"rows":shared_39,"active":{"row":1,"column":2}}},
  {"id":"possessive-accusative-plural-your-shoes","targetId":"possessive-accusative-plural","type":"cloze","word":"deine","promptText":"Wo kaufst du ___ Schuhe?","support":"Де ти купуєш своє взуття? Іменник: die Schuhe (множина); власник: du (ти).","translation":"Де ти купуєш своє взуття?","studyTranslation":"Akkusativ · die Schuhe · твої","example":"Wo kaufst du deine Schuhe?","explanation":"Kaufen вимагає Akkusativ. Schuhe — множина: dein + -e → deine. Wo питає про місце покупки, але відмінок взуття визначає kaufen.","category":"POSSESSIVE ENDING · AKKUSATIV · PLURAL","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["deine"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"die","word":"Schuhe","gender":"plural","exampleWord":"Schuhe"},"answerParts":{"stem":"dein","ending":"e"},"paradigm":{"title":"dein + закінчення","columns":shared_0,"rows":shared_15,"active":{"row":1,"column":3}}},
  {"id":"possessive-accusative-plural-our-friends","targetId":"possessive-accusative-plural","type":"cloze","word":"unsere","promptText":"Wir treffen ___ Freunde heute.","support":"Ми зустрічаємо своїх друзів сьогодні. Іменник: die Freunde (множина); власники: wir (ми).","translation":"Ми зустрічаємо своїх друзів сьогодні.","studyTranslation":"Akkusativ · die Freunde · наші","example":"Wir treffen unsere Freunde heute.","explanation":"Treffen вимагає Akkusativ. Freunde — множина: unser + -e → unsere. -er у слові unser є частиною основи.","category":"POSSESSIVE ENDING · AKKUSATIV · PLURAL","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["unsere","unsre"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"die","word":"Freunde","gender":"plural","exampleWord":"Freunde"},"answerParts":{"stem":"unser","ending":"e"},"paradigm":{"title":"unser + закінчення","columns":shared_0,"rows":shared_46,"active":{"row":1,"column":3}}},
  {"id":"possessive-accusative-plural-their-children","targetId":"possessive-accusative-plural","type":"cloze","word":"ihre","promptText":"Ich sehe ___ Kinder.","support":"Я бачу їхніх дітей. Іменник: die Kinder (множина); власники: sie (вони).","translation":"Я бачу їхніх дітей.","studyTranslation":"Akkusativ · die Kinder · їхні","example":"Ich sehe ihre Kinder.","explanation":"Sehen вимагає Akkusativ. Kinder — множина: ihr + -e → ihre. «Їхні» пишемо з малої літери, не як ввічливе Ihre.","category":"POSSESSIVE ENDING · AKKUSATIV · PLURAL","practiceVariants":false,"response":shared_54,"noun":{"article":"die","word":"Kinder","gender":"plural","exampleWord":"Kinder"},"answerParts":{"stem":"ihr","ending":"e"},"paradigm":{"title":"ihr + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":1,"column":3}}},
  {"id":"possessive-accusative-plural-your-parents","targetId":"possessive-accusative-plural","type":"cloze","word":"eure","promptText":"Ruft ihr ___ Eltern an?","support":"Ви телефонуєте своїм батькам? Іменник: die Eltern (множина); власники: ihr (ви, неформально, кілька людей).","translation":"Ви телефонуєте своїм батькам?","studyTranslation":"Akkusativ · die Eltern · ваші (неформально)","example":"Ruft ihr eure Eltern an?","explanation":"Anrufen вимагає Akkusativ, хоча українською «телефонувати кому». Eltern — множина: euer + -e → eure (також euere).","category":"POSSESSIVE ENDING · AKKUSATIV · PLURAL","practiceVariants":false,"response":shared_55,"noun":{"article":"die","word":"Eltern","gender":"plural","exampleWord":"Eltern"},"answerParts":{"stem":"eur","ending":"e"},"paradigm":{"title":"euer + закінчення","columns":shared_0,"rows":shared_31,"active":{"row":1,"column":3}}},
  {"id":"possessive-accusative-plural-formal-bags","targetId":"possessive-accusative-plural","type":"cloze","word":"Ihre","promptText":"Haben Sie ___ Taschen dabei?","support":"У Вас із собою Ваші сумки? Іменник: die Taschen (множина); власник: Sie (Ви, ввічливо).","translation":"У Вас із собою Ваші сумки?","studyTranslation":"Akkusativ · die Taschen · Ваші (ввічливо)","example":"Haben Sie Ihre Taschen dabei?","explanation":"Haben вимагає Akkusativ. Taschen — множина: Ihr + -e → Ihre. Ввічливе «Ваші» завжди пишемо з великої літери.","category":"POSSESSIVE ENDING · AKKUSATIV · PLURAL","practiceVariants":false,"response":shared_56,"noun":{"article":"die","word":"Taschen","gender":"plural","exampleWord":"Taschen"},"answerParts":{"stem":"Ihr","ending":"e"},"paradigm":{"title":"Ihr + закінчення","columns":shared_0,"rows":shared_39,"active":{"row":1,"column":3}}},
  {"id":"possessive-dative-masculine-brother","targetId":"possessive-dative-masculine","type":"cloze","word":"meinem","promptText":"Ich helfe ___ Bruder.","support":"Я допомагаю своєму братові. Іменник: der Bruder; власник: ich (я).","translation":"Я допомагаю своєму братові.","studyTranslation":"Dativ · der Bruder · мій","example":"Ich helfe meinem Bruder.","explanation":"Helfen вимагає Dativ. Der Bruder — чоловічий рід: mein + -em → meinem, а не meinen.","category":"POSSESSIVE ENDING · DATIV · MASKULINUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["meinem"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"der","word":"Bruder","gender":"masculine","exampleWord":"Bruder"},"answerParts":{"stem":"mein","ending":"em"},"paradigm":{"title":"mein + закінчення","columns":shared_0,"rows":shared_7,"active":{"row":2,"column":0}}},
  {"id":"possessive-dative-masculine-your-father","targetId":"possessive-dative-masculine","type":"cloze","word":"deinem","promptText":"Sprichst du mit ___ Vater?","support":"Ти розмовляєш зі своїм татом? Іменник: der Vater; власник: du (ти).","translation":"Ти розмовляєш зі своїм татом?","studyTranslation":"Dativ · der Vater · твій","example":"Sprichst du mit deinem Vater?","explanation":"Mit завжди вимагає Dativ. Der Vater — чоловічий рід: dein + -em → deinem.","category":"POSSESSIVE ENDING · DATIV · MASKULINUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["deinem"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"der","word":"Vater","gender":"masculine","exampleWord":"Vater"},"answerParts":{"stem":"dein","ending":"em"},"paradigm":{"title":"dein + закінчення","columns":shared_0,"rows":shared_15,"active":{"row":2,"column":0}}},
  {"id":"possessive-dative-masculine-her-father","targetId":"possessive-dative-masculine","type":"cloze","word":"ihrem","promptText":"Wir danken ___ Vater.","support":"Ми дякуємо її татові. Іменник: der Vater; власниця: sie (вона).","translation":"Ми дякуємо її татові.","studyTranslation":"Dativ · der Vater · її","example":"Wir danken ihrem Vater.","explanation":"Danken вимагає Dativ. Der Vater — чоловічий рід: ihr + -em → ihrem. «Її» пишемо з малої літери.","category":"POSSESSIVE ENDING · DATIV · MASKULINUM","practiceVariants":false,"response":shared_57,"noun":{"article":"der","word":"Vater","gender":"masculine","exampleWord":"Vater"},"answerParts":{"stem":"ihr","ending":"em"},"paradigm":{"title":"ihr + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":2,"column":0}}},
  {"id":"possessive-dative-masculine-your-dog","targetId":"possessive-dative-masculine","type":"cloze","word":"eurem","promptText":"Ich gehe mit ___ Hund spazieren.","support":"Я гуляю з вашим собакою. Іменник: der Hund; власники: ihr (ви, неформально, кілька людей).","translation":"Я гуляю з вашим собакою.","studyTranslation":"Dativ · der Hund · ваш (неформально)","example":"Ich gehe mit eurem Hund spazieren.","explanation":"Mit вимагає Dativ. Der Hund — чоловічий рід: euer + -em → eurem (також euerem). Не плутай з euren в Akkusativ.","category":"POSSESSIVE ENDING · DATIV · MASKULINUM","practiceVariants":false,"response":shared_58,"noun":{"article":"der","word":"Hund","gender":"masculine","exampleWord":"Hund"},"answerParts":{"stem":"eur","ending":"em"},"paradigm":{"title":"euer + закінчення","columns":shared_0,"rows":shared_31,"active":{"row":2,"column":0}}},
  {"id":"possessive-dative-masculine-formal-husband","targetId":"possessive-dative-masculine","type":"cloze","word":"Ihrem","promptText":"Kommen Sie mit ___ Mann?","support":"Ви прийдете зі своїм чоловіком? Іменник: der Mann; власник: Sie (Ви, ввічливо).","translation":"Ви прийдете зі своїм чоловіком?","studyTranslation":"Dativ · der Mann · Ваш (ввічливо)","example":"Kommen Sie mit Ihrem Mann?","explanation":"Mit вимагає Dativ. Der Mann — чоловічий рід: Ihr + -em → Ihrem. Ввічливе «Ваш» пишемо з великої літери.","category":"POSSESSIVE ENDING · DATIV · MASKULINUM","practiceVariants":false,"response":shared_59,"noun":{"article":"der","word":"Mann","gender":"masculine","exampleWord":"Mann"},"answerParts":{"stem":"Ihr","ending":"em"},"paradigm":{"title":"Ihr + закінчення","columns":shared_0,"rows":shared_39,"active":{"row":2,"column":0}}},
  {"id":"possessive-dative-neuter-our-car","targetId":"possessive-dative-neuter","type":"cloze","word":"unserem","promptText":"Wir fahren mit ___ Auto.","support":"Ми їдемо своїм автомобілем. Іменник: das Auto; власники: wir (ми).","translation":"Ми їдемо своїм автомобілем.","studyTranslation":"Dativ · das Auto · наш","example":"Wir fahren mit unserem Auto.","explanation":"Mit вимагає Dativ. Das Auto — середній рід: unser + -em → unserem. У Dativ чоловічий і середній рід мають -em.","category":"POSSESSIVE ENDING · DATIV · NEUTRUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["unserem","unsrem"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"das","word":"Auto","gender":"neuter","exampleWord":"Auto"},"answerParts":{"stem":"unser","ending":"em"},"paradigm":{"title":"unser + закінчення","columns":shared_0,"rows":shared_46,"active":{"row":2,"column":1}}},
  {"id":"possessive-dative-neuter-his-child","targetId":"possessive-dative-neuter","type":"cloze","word":"seinem","promptText":"Anna gibt ___ Kind ein Buch.","support":"Анна дає його дитині книжку. Іменник: das Kind; власник: er (він).","translation":"Анна дає його дитині книжку.","studyTranslation":"Dativ · das Kind · його","example":"Anna gibt seinem Kind ein Buch.","explanation":"З geben одержувач стоїть у Dativ. Das Kind — середній рід у німецькій: sein + -em → seinem. Ein Buch — предмет в Akkusativ.","category":"POSSESSIVE ENDING · DATIV · NEUTRUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["seinem"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"das","word":"Kind","gender":"neuter","exampleWord":"Kind"},"answerParts":{"stem":"sein","ending":"em"},"paradigm":{"title":"sein + закінчення","columns":shared_0,"rows":shared_53,"active":{"row":2,"column":1}}},
  {"id":"possessive-dative-neuter-their-child","targetId":"possessive-dative-neuter","type":"cloze","word":"ihrem","promptText":"Ich spiele mit ___ Kind.","support":"Я граюся з їхньою дитиною. Іменник: das Kind; власники: sie (вони).","translation":"Я граюся з їхньою дитиною.","studyTranslation":"Dativ · das Kind · їхній","example":"Ich spiele mit ihrem Kind.","explanation":"Mit вимагає Dativ. Das Kind — середній рід: ihr + -em → ihrem. «Їхній» пишемо з малої літери.","category":"POSSESSIVE ENDING · DATIV · NEUTRUM","practiceVariants":false,"response":shared_57,"noun":{"article":"das","word":"Kind","gender":"neuter","exampleWord":"Kind"},"answerParts":{"stem":"ihr","ending":"em"},"paradigm":{"title":"ihr + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":2,"column":1}}},
  {"id":"possessive-dative-neuter-your-house","targetId":"possessive-dative-neuter","type":"cloze","word":"eurem","promptText":"Wir wohnen in ___ Haus.","support":"Ми живемо у вашому будинку. Іменник: das Haus; власники: ihr (ви, неформально, кілька людей).","translation":"Ми живемо у вашому будинку.","studyTranslation":"Dativ · das Haus · ваш (неформально)","example":"Wir wohnen in eurem Haus.","explanation":"In описує розташування (Wo?), тому Dativ. Das Haus — середній рід: euer + -em → eurem (також euerem).","category":"POSSESSIVE ENDING · DATIV · NEUTRUM","practiceVariants":false,"response":shared_58,"noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"answerParts":{"stem":"eur","ending":"em"},"paradigm":{"title":"euer + закінчення","columns":shared_0,"rows":shared_31,"active":{"row":2,"column":1}}},
  {"id":"possessive-dative-neuter-formal-car","targetId":"possessive-dative-neuter","type":"cloze","word":"Ihrem","promptText":"Fahren Sie mit ___ Auto?","support":"Ви їдете своїм автомобілем? Іменник: das Auto; власник: Sie (Ви, ввічливо).","translation":"Ви їдете своїм автомобілем?","studyTranslation":"Dativ · das Auto · Ваш (ввічливо)","example":"Fahren Sie mit Ihrem Auto?","explanation":"Mit завжди вимагає Dativ, навіть під час руху. Das Auto — середній рід: Ihr + -em → Ihrem, з великої літери.","category":"POSSESSIVE ENDING · DATIV · NEUTRUM","practiceVariants":false,"response":shared_59,"noun":{"article":"das","word":"Auto","gender":"neuter","exampleWord":"Auto"},"answerParts":{"stem":"Ihr","ending":"em"},"paradigm":{"title":"Ihr + закінчення","columns":shared_0,"rows":shared_39,"active":{"row":2,"column":1}}},
  {"id":"possessive-dative-feminine-my-sister","targetId":"possessive-dative-feminine","type":"cloze","word":"meiner","promptText":"Ich helfe ___ Schwester.","support":"Я допомагаю своїй сестрі. Іменник: die Schwester; власник: ich (я).","translation":"Я допомагаю своїй сестрі.","studyTranslation":"Dativ · die Schwester · моя","example":"Ich helfe meiner Schwester.","explanation":"Helfen вимагає Dativ. Die Schwester — жіночий рід: mein + -er → meiner, а не meine.","category":"POSSESSIVE ENDING · DATIV · FEMININUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["meiner"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"die","word":"Schwester","gender":"feminine","exampleWord":"Schwester"},"answerParts":{"stem":"mein","ending":"er"},"paradigm":{"title":"mein + закінчення","columns":shared_0,"rows":shared_7,"active":{"row":2,"column":2}}},
  {"id":"possessive-dative-feminine-his-mother","targetId":"possessive-dative-feminine","type":"cloze","word":"seiner","promptText":"Wir sprechen mit ___ Mutter.","support":"Ми розмовляємо з його мамою. Іменник: die Mutter; власник: er (він).","translation":"Ми розмовляємо з його мамою.","studyTranslation":"Dativ · die Mutter · його","example":"Wir sprechen mit seiner Mutter.","explanation":"Mit вимагає Dativ. Die Mutter — жіночий рід: sein + -er → seiner. Власник er визначає основу, Mutter — закінчення.","category":"POSSESSIVE ENDING · DATIV · FEMININUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["seiner"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"die","word":"Mutter","gender":"feminine","exampleWord":"Mutter"},"answerParts":{"stem":"sein","ending":"er"},"paradigm":{"title":"sein + закінчення","columns":shared_0,"rows":shared_53,"active":{"row":2,"column":2}}},
  {"id":"possessive-dative-feminine-her-bag","targetId":"possessive-dative-feminine","type":"cloze","word":"ihrer","promptText":"Der Schlüssel liegt in ___ Tasche.","support":"Ключ лежить у її сумці. Іменник: die Tasche; власниця: sie (вона).","translation":"Ключ лежить у її сумці.","studyTranslation":"Dativ · die Tasche · її","example":"Der Schlüssel liegt in ihrer Tasche.","explanation":"In описує місце (Wo?), тому Dativ. Die Tasche — жіночий рід: ihr + -er → ihrer. «Її» пишемо з малої літери.","category":"POSSESSIVE ENDING · DATIV · FEMININUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["ihrer"],"caseSensitive":true,"punctuationSensitive":false},"noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"answerParts":{"stem":"ihr","ending":"er"},"paradigm":{"title":"ihr + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":2,"column":2}}},
  {"id":"possessive-dative-feminine-your-apartment","targetId":"possessive-dative-feminine","type":"cloze","word":"eurer","promptText":"Seid ihr in ___ Wohnung?","support":"Ви у своїй квартирі? Іменник: die Wohnung; власники: ihr (ви, неформально, кілька людей).","translation":"Ви у своїй квартирі?","studyTranslation":"Dativ · die Wohnung · ваша (неформально)","example":"Seid ihr in eurer Wohnung?","explanation":"In описує місце (Wo?), тому Dativ. Die Wohnung — жіночий рід: euer + -er → eurer (також euerer). Не плутай з eure в Akkusativ.","category":"POSSESSIVE ENDING · DATIV · FEMININUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["eurer","euerer"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"die","word":"Wohnung","gender":"feminine","exampleWord":"Wohnung"},"answerParts":{"stem":"eur","ending":"er"},"paradigm":{"title":"euer + закінчення","columns":shared_0,"rows":shared_31,"active":{"row":2,"column":2}}},
  {"id":"possessive-dative-feminine-formal-daughter","targetId":"possessive-dative-feminine","type":"cloze","word":"Ihrer","promptText":"Ich antworte ___ Tochter.","support":"Я відповідаю Вашій доньці. Іменник: die Tochter; власник: Sie (Ви, ввічливо).","translation":"Я відповідаю Вашій доньці.","studyTranslation":"Dativ · die Tochter · Ваша (ввічливо)","example":"Ich antworte Ihrer Tochter.","explanation":"Antworten вимагає Dativ. Die Tochter — жіночий рід: Ihr + -er → Ihrer. Ввічливе «Ваша» пишемо з великої літери.","category":"POSSESSIVE ENDING · DATIV · FEMININUM","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["Ihrer"],"caseSensitive":true,"punctuationSensitive":false},"noun":{"article":"die","word":"Tochter","gender":"feminine","exampleWord":"Tochter"},"answerParts":{"stem":"Ihr","ending":"er"},"paradigm":{"title":"Ihr + закінчення","columns":shared_0,"rows":shared_39,"active":{"row":2,"column":2}}},
  {"id":"possessive-dative-plural-your-friends","targetId":"possessive-dative-plural","type":"cloze","word":"deinen","promptText":"Lernst du mit ___ Freunden?","support":"Ти вчишся зі своїми друзями? Іменник: die Freunde (множина); власник: du (ти).","translation":"Ти вчишся зі своїми друзями?","studyTranslation":"Dativ · die Freunde → Freunden · твої","example":"Lernst du mit deinen Freunden?","explanation":"Mit вимагає Dativ. Множина: dein + -en → deinen; іменник також отримує -n: Freunde → Freunden.","category":"POSSESSIVE ENDING · DATIV · PLURAL","practiceVariants":false,"response":shared_8,"noun":{"article":"die","word":"Freunde","gender":"plural","exampleWord":"Freunden"},"answerParts":{"stem":"dein","ending":"en"},"paradigm":{"title":"dein + закінчення","columns":shared_0,"rows":shared_15,"active":{"row":2,"column":3}}},
  {"id":"possessive-dative-plural-our-children","targetId":"possessive-dative-plural","type":"cloze","word":"unseren","promptText":"Wir helfen ___ Kindern.","support":"Ми допомагаємо своїм дітям. Іменник: die Kinder (множина); власники: wir (ми).","translation":"Ми допомагаємо своїм дітям.","studyTranslation":"Dativ · die Kinder → Kindern · наші","example":"Wir helfen unseren Kindern.","explanation":"Helfen вимагає Dativ. Множина: unser + -en → unseren (також unsren); Kinder отримує -n: Kindern.","category":"POSSESSIVE ENDING · DATIV · PLURAL","practiceVariants":false,"response":{"mode":"text","scope":"word","accepted":["unseren","unsren"],"caseSensitive":false,"punctuationSensitive":false},"noun":{"article":"die","word":"Kinder","gender":"plural","exampleWord":"Kindern"},"answerParts":{"stem":"unser","ending":"en"},"paradigm":{"title":"unser + закінчення","columns":shared_0,"rows":shared_46,"active":{"row":2,"column":3}}},
  {"id":"possessive-dative-plural-their-cars","targetId":"possessive-dative-plural","type":"cloze","word":"ihren","promptText":"Sie fahren mit ___ Autos.","support":"Вони їдуть своїми автомобілями. Іменник: die Autos (множина); власники: sie (вони).","translation":"Вони їдуть своїми автомобілями.","studyTranslation":"Dativ · die Autos · їхні","example":"Sie fahren mit ihren Autos.","explanation":"Mit вимагає Dativ. Множина: ihr + -en → ihren. До множини на -s не додаємо -n: Autos. «Їхні» пишемо з малої літери.","category":"POSSESSIVE ENDING · DATIV · PLURAL","practiceVariants":false,"response":shared_16,"noun":{"article":"die","word":"Autos","gender":"plural","exampleWord":"Autos"},"answerParts":{"stem":"ihr","ending":"en"},"paradigm":{"title":"ihr + закінчення","columns":shared_0,"rows":shared_23,"active":{"row":2,"column":3}}},
  {"id":"possessive-dative-plural-your-parents","targetId":"possessive-dative-plural","type":"cloze","word":"euren","promptText":"Wohnt ihr bei ___ Eltern?","support":"Ви живете у своїх батьків? Іменник: die Eltern (множина); власники: ihr (ви, неформально, кілька людей).","translation":"Ви живете у своїх батьків?","studyTranslation":"Dativ · die Eltern · ваші (неформально)","example":"Wohnt ihr bei euren Eltern?","explanation":"Bei вимагає Dativ. Множина: euer + -en → euren (також eueren). Eltern уже закінчується на -n, тому ще одне -n не додаємо.","category":"POSSESSIVE ENDING · DATIV · PLURAL","practiceVariants":false,"response":shared_24,"noun":{"article":"die","word":"Eltern","gender":"plural","exampleWord":"Eltern"},"answerParts":{"stem":"eur","ending":"en"},"paradigm":{"title":"euer + закінчення","columns":shared_0,"rows":shared_31,"active":{"row":2,"column":3}}},
  {"id":"possessive-dative-plural-formal-children","targetId":"possessive-dative-plural","type":"cloze","word":"Ihren","promptText":"Ich gebe ___ Kindern die Bücher.","support":"Я даю Вашим дітям книжки. Іменник: die Kinder (множина); власник: Sie (Ви, ввічливо).","translation":"Я даю Вашим дітям книжки.","studyTranslation":"Dativ · die Kinder → Kindern · Ваші (ввічливо)","example":"Ich gebe Ihren Kindern die Bücher.","explanation":"З geben одержувачі стоять у Dativ. Множина: Ihr + -en → Ihren, з великої літери; Kinder → Kindern. Die Bücher — предмет в Akkusativ.","category":"POSSESSIVE ENDING · DATIV · PLURAL","practiceVariants":false,"response":shared_32,"noun":{"article":"die","word":"Kinder","gender":"plural","exampleWord":"Kindern"},"answerParts":{"stem":"Ihr","ending":"en"},"paradigm":{"title":"Ihr + закінчення","columns":shared_0,"rows":shared_39,"active":{"row":2,"column":3}}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Присвійні артиклі: Akkusativ і Dativ",
  "label": "Присвійні артиклі: Akkusativ і Dativ",
  "badge": "-em",
  "tip": "Спочатку визнач відмінок, потім основу за власником і закінчення за німецьким родом або множиною іменника.",
  "guide": {
    "title": "Присвійні артиклі: Akkusativ і Dativ",
    "intro": "Повторіть основи в уроці «Присвійні займенники». Тут вивчайте чотири моделі роду й числа в кожному відмінку. Присвійний артикль стоїть перед іменником; у відповідь вводьте лише артикль.",
    "rules": [
      {
        "title": "Власник визначає основу",
        "detail": "Ich → mein, du → dein, er/es → sein, sie (вона) → ihr, wir → unser, ihr (ви, неформально) → euer, sie (вони) → ihr, Sie (ввічливо) → Ihr. Закінчення визначає не власник, а іменник після артикля."
      },
      {
        "title": "Таблиця закінчень за родом і відмінком",
        "detail": "Колонки за родом іменника: der — Maskulinum, das — Neutrum, die — Femininum, далі Plural. Позначка «—» означає відсутність закінчення.",
        "table": {
          "columns": shared_0,
          "rows": [
            {
              "label": "Nom.",
              "title": "Nominativ",
              "cells": [
                "—",
                "—",
                "-e",
                "-e"
              ]
            },
            {
              "label": "Akk.",
              "title": "Akkusativ",
              "cells": [
                "-en",
                "—",
                "-e",
                "-e"
              ]
            },
            {
              "label": "Dat.",
              "title": "Dativ",
              "cells": [
                "-em",
                "-em",
                "-er",
                "-en"
              ]
            }
          ],
          "highlights": [
            {
              "row": 1,
              "column": 0
            }
          ],
          "note": "Від Nominativ до Akkusativ змінюється лише der: додається -en. Das, die і Plural не змінюються."
        }
      },
      {
        "title": "Akkusativ визначає дієслово або прийменник",
        "detail": "Besuchen, sehen, suchen, haben і brauchen вимагають Akkusativ; після für також завжди Akkusativ. У порівнянні з Nominativ змінюється лише чоловічий рід.",
        "formula": "Akkusativ: -en · — · -e · -e"
      },
      {
        "title": "Dativ: кому? або після mit і bei",
        "detail": "Helfen, danken і antworten вимагають Dativ. З geben одержувач стоїть у Dativ, а предмет — в Akkusativ. Mit і bei завжди мають Dativ, навіть під час руху.",
        "formula": "Dativ: -em · -em · -er · -en"
      },
      {
        "title": "Дві зміни в Dativ множини",
        "detail": "Присвійний артикль отримує -en; іменник зазвичай також отримує -n. Не додавайте -n, якщо множина вже закінчується на -n або -s.",
        "formula": "mit meinen Freunden · mit meinen Kindern · bei meinen Eltern · mit meinen Autos"
      },
      {
        "title": "Euer і ввічливе Ihr",
        "detail": "Без закінчення пишемо euer; з закінченням зазвичай випадає внутрішнє e: eure, euren, eurem, eurer. Повні форми euere, eueren, euerem, euerer теж правильні. Ввічливе Ihr та його форми завжди мають велику літеру."
      },
      {
        "title": "Не переносьте український відмінок",
        "detail": "Anrufen має Akkusativ, хоча українською «телефонувати кому». Das Kind має середній рід, хоча «дитина» — жіночий. З in і neben місце (Wo?) має Dativ, напрямок (Wohin?) — Akkusativ."
      }
    ]
  },
  "id": "possessive-cases",
  "catalog": {"title":"Присвійні артиклі: Akkusativ і Dativ","germanTitle":"Possessivartikel: Akkusativ und Dativ","outcome":"Уживати присвійні артиклі в обох відмінках за родом і числом іменника, включно з euer та ввічливим Ihr.","className":"Морфологія","level":"A1"},
  cards,
  stages: [
    {
      "id": "possessive-cases-accusative-learn",
      "title": "Вивчення присвійних артиклів в Akkusativ",
      "objective": "Вивчіть чотири моделі: чоловічий рід -en, середній без закінчення, жіночий і множина -e.",
      "mode": "learn",
      "chapter": "Присвійні артиклі · Akkusativ",
      "phase": "Вивчення",
      "progressId": "possessive-cases-accusative-learn",
      cards: selectCards(cardsByKey, [
        "possessive-accusative-masculine-brother",
        "possessive-accusative-masculine-key",
        "possessive-accusative-masculine-her-father",
        "possessive-accusative-masculine-your-dog",
        "possessive-accusative-masculine-formal-passport",
        "possessive-accusative-neuter-our-car",
        "possessive-accusative-neuter-his-book",
        "possessive-accusative-neuter-their-child",
        "possessive-accusative-neuter-your-house",
        "possessive-accusative-neuter-formal-ticket",
        "possessive-accusative-feminine-my-bag",
        "possessive-accusative-feminine-his-sister",
        "possessive-accusative-feminine-her-mother",
        "possessive-accusative-feminine-your-apartment",
        "possessive-accusative-feminine-formal-address",
        "possessive-accusative-plural-your-shoes",
        "possessive-accusative-plural-our-friends",
        "possessive-accusative-plural-their-children",
        "possessive-accusative-plural-your-parents",
        "possessive-accusative-plural-formal-bags"
      ]),
    },
    {
      "id": "possessive-cases-accusative-practice",
      "title": "Практика присвійних артиклів в Akkusativ",
      "objective": "Доповніть речення одним присвійним артиклем. Власник визначає основу, а німецький рід або множина — закінчення.",
      "mode": "input",
      "chapter": "Присвійні артиклі · Akkusativ",
      "phase": "Практика",
      "progressId": "possessive-cases-accusative-practice",
      cards: selectCards(cardsByKey, [
        "possessive-accusative-masculine-brother",
        "possessive-accusative-masculine-key",
        "possessive-accusative-masculine-her-father",
        "possessive-accusative-masculine-your-dog",
        "possessive-accusative-masculine-formal-passport",
        "possessive-accusative-neuter-our-car",
        "possessive-accusative-neuter-his-book",
        "possessive-accusative-neuter-their-child",
        "possessive-accusative-neuter-your-house",
        "possessive-accusative-neuter-formal-ticket",
        "possessive-accusative-feminine-my-bag",
        "possessive-accusative-feminine-his-sister",
        "possessive-accusative-feminine-her-mother",
        "possessive-accusative-feminine-your-apartment",
        "possessive-accusative-feminine-formal-address",
        "possessive-accusative-plural-your-shoes",
        "possessive-accusative-plural-our-friends",
        "possessive-accusative-plural-their-children",
        "possessive-accusative-plural-your-parents",
        "possessive-accusative-plural-formal-bags"
      ]),
    },
    {
      "id": "possessive-cases-dative-learn",
      "title": "Вивчення присвійних артиклів у Dativ",
      "objective": "Вивчіть чотири моделі: чоловічий і середній рід -em, жіночий -er, множина -en. Зверніть увагу на -n в іменнику множини.",
      "mode": "learn",
      "chapter": "Присвійні артиклі · Dativ",
      "phase": "Вивчення",
      "progressId": "possessive-cases-dative-learn",
      cards: selectCards(cardsByKey, [
        "possessive-dative-masculine-brother",
        "possessive-dative-masculine-your-father",
        "possessive-dative-masculine-her-father",
        "possessive-dative-masculine-your-dog",
        "possessive-dative-masculine-formal-husband",
        "possessive-dative-neuter-our-car",
        "possessive-dative-neuter-his-child",
        "possessive-dative-neuter-their-child",
        "possessive-dative-neuter-your-house",
        "possessive-dative-neuter-formal-car",
        "possessive-dative-feminine-my-sister",
        "possessive-dative-feminine-his-mother",
        "possessive-dative-feminine-her-bag",
        "possessive-dative-feminine-your-apartment",
        "possessive-dative-feminine-formal-daughter",
        "possessive-dative-plural-your-friends",
        "possessive-dative-plural-our-children",
        "possessive-dative-plural-their-cars",
        "possessive-dative-plural-your-parents",
        "possessive-dative-plural-formal-children"
      ]),
    },
    {
      "id": "possessive-cases-dative-practice",
      "title": "Практика присвійних артиклів у Dativ",
      "objective": "Доповніть речення одним присвійним артиклем. Після mit і bei, з helfen і danken та для одержувача з geben потрібен Dativ.",
      "mode": "input",
      "chapter": "Присвійні артиклі · Dativ",
      "phase": "Практика",
      "progressId": "possessive-cases-dative-practice",
      cards: selectCards(cardsByKey, [
        "possessive-dative-masculine-brother",
        "possessive-dative-masculine-your-father",
        "possessive-dative-masculine-her-father",
        "possessive-dative-masculine-your-dog",
        "possessive-dative-masculine-formal-husband",
        "possessive-dative-neuter-our-car",
        "possessive-dative-neuter-his-child",
        "possessive-dative-neuter-their-child",
        "possessive-dative-neuter-your-house",
        "possessive-dative-neuter-formal-car",
        "possessive-dative-feminine-my-sister",
        "possessive-dative-feminine-his-mother",
        "possessive-dative-feminine-her-bag",
        "possessive-dative-feminine-your-apartment",
        "possessive-dative-feminine-formal-daughter",
        "possessive-dative-plural-your-friends",
        "possessive-dative-plural-our-children",
        "possessive-dative-plural-their-cars",
        "possessive-dative-plural-your-parents",
        "possessive-dative-plural-formal-children"
      ]),
    },
    {
      "id": "possessive-cases-mixed-learn",
      "title": "Порівняння присвійних артиклів у двох відмінках",
      "objective": "Порівняйте вісім моделей у контексті. Спочатку визначте відмінок за дієсловом або прийменником, потім власника й рід іменника.",
      "mode": "learn",
      "chapter": "Akkusativ чи Dativ?",
      "phase": "Вивчення",
      "progressId": "possessive-cases-mixed-learn",
      cards: selectCards(cardsByKey, [
        ["possessive-accusative-masculine-brother",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-masculine-key",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-masculine-her-father",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-masculine-your-dog",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-masculine-formal-passport",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-our-car",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-his-book",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-their-child",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-your-house",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-formal-ticket",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-my-bag",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-his-sister",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-her-mother",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-your-apartment",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-formal-address",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-your-shoes",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-our-friends",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-their-children",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-your-parents",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-formal-bags",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-brother",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-your-father",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-her-father",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-your-dog",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-formal-husband",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-our-car",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-his-child",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-their-child",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-your-house",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-formal-car",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-my-sister",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-his-mother",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-her-bag",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-your-apartment",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-formal-daughter",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-your-friends",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-our-children",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-their-cars",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-your-parents",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-formal-children",{"category":"POSSESSIVE ENDING"}]
      ]),
    },
    {
      "id": "possessive-cases-mixed-practice",
      "title": "Змішана практика присвійних артиклів",
      "objective": "Самостійно визначте Akkusativ чи Dativ та введіть один присвійний артикль. Розрізняйте euer з закінченням і ввічливе Ihr.",
      "mode": "input",
      "chapter": "Akkusativ чи Dativ?",
      "phase": "Практика",
      "progressId": "possessive-cases-mixed-practice",
      cards: selectCards(cardsByKey, [
        ["possessive-accusative-masculine-brother",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-masculine-key",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-masculine-her-father",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-masculine-your-dog",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-masculine-formal-passport",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-our-car",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-his-book",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-their-child",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-your-house",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-neuter-formal-ticket",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-my-bag",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-his-sister",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-her-mother",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-your-apartment",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-feminine-formal-address",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-your-shoes",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-our-friends",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-their-children",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-your-parents",{"category":"POSSESSIVE ENDING"}],
        ["possessive-accusative-plural-formal-bags",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-brother",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-your-father",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-her-father",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-your-dog",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-masculine-formal-husband",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-our-car",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-his-child",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-their-child",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-your-house",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-neuter-formal-car",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-my-sister",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-his-mother",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-her-bag",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-your-apartment",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-feminine-formal-daughter",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-your-friends",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-our-children",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-their-cars",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-your-parents",{"category":"POSSESSIVE ENDING"}],
        ["possessive-dative-plural-formal-children",{"category":"POSSESSIVE ENDING"}]
      ]),
    },
  ],
};
