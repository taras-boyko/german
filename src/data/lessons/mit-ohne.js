import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"phrase","accepted":["mit dem"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"word","accepted":["mit"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"phrase","accepted":["ohne den"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"word","accepted":["ohne"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = [{"label":"der","gender":"masculine"},{"label":"das","gender":"neuter"},{"label":"die","gender":"feminine"},{"label":"Plural","gender":"plural"}];
const shared_5 = ["mit-begleitung-meiner","mit-begleitung-unserem","mit-begleitung-seinem-hund","mit-begleitung-seinen-eltern","mit-mittel-auto","mit-mittel-bahn","mit-mittel-flugzeug","mit-mittel-rad","mit-art-und-weise-spass","mit-art-und-weise-liebe","mit-art-und-weise-geduld","mit-zutat-milch","mit-zutat-zitrone","mit-zutat-pilze","mit-pronomen-dir","mit-pronomen-mir","mit-pronomen-ihm","mit-pronomen-uns"];
const shared_6 = ["ohne-artikel-mantel","ohne-artikel-schluessel","ohne-artikel-milch","ohne-artikel-auto","ohne-possessiv-schirm","ohne-possessiv-tasche","ohne-possessiv-kinder","ohne-possessiv-handy","ohne-indefinit-hut","ohne-indefinit-jacke","ohne-indefinit-wort","ohne-ohne-artikel-kaese","ohne-ohne-artikel-zucker","ohne-ohne-artikel-dressing","ohne-pronomen-mich","ohne-pronomen-dich","ohne-pronomen-ihn","ohne-pronomen-sie"];
const shared_7 = ["mit-ohne-wahl-begleitung-anna","mit-ohne-wahl-begleitung-tom","mit-ohne-wahl-begleitung-tennis","mit-ohne-wahl-zutat-brot","mit-ohne-wahl-zutat-kuchen","mit-ohne-wahl-zutat-tee","mit-ohne-wahl-hilfe-aufgabe","mit-ohne-wahl-hilfe-regal","mit-ohne-wahl-hilfe-schwimmbad","mit-ohne-wahl-zahlung-karte","mit-ohne-wahl-zahlung-geld","mit-ohne-wahl-zahlung-bargeld","mit-ohne-wahl-gefuehl-tanz","mit-ohne-wahl-gefuehl-angst","mit-ohne-wahl-gefuehl-arbeit"];
const shared_8 = ["satzbau-mit-bus","satzbau-mit-freunde","satzbau-mit-bahn","satzbau-ohne-urlaub","satzbau-ohne-bruder","satzbau-ohne-stress"];

const cards = [
  {"id":"mit-begleitung-meiner","targetId":"mit-begleitung","type":"cloze","word":"mit meiner","promptText":"Ich gehe ___ Freundin ins Kino.","support":"Я іду в кіно з моєю подругою.","translation":"Я іду в кіно з моєю подругою.","example":"Ich gehe mit meiner Freundin ins Kino.","explanation":"Freundin — жіночий рід. Після mit — Dativ: mit meiner.","category":"MIT + DATIV · BEGLEITUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit meiner"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-begleitung-unserem","targetId":"mit-begleitung","type":"cloze","word":"mit unserem","promptText":"Wir fahren ___ Bruder nach Berlin.","support":"Ми їдемо до Берліна з нашим братом.","translation":"Ми їдемо до Берліна з нашим братом.","example":"Wir fahren mit unserem Bruder nach Berlin.","explanation":"Bruder — чоловічий рід. Після mit — Dativ: mit unserem.","category":"MIT + DATIV · BEGLEITUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit unserem"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-begleitung-seinem-hund","targetId":"mit-begleitung","type":"cloze","word":"mit seinem","promptText":"Er geht ___ Hund spazieren.","support":"Він гуляє зі своїм псом.","translation":"Він гуляє зі своїм псом.","example":"Er geht mit seinem Hund spazieren.","explanation":"Hund — чоловічий рід: sein → seinem після mit. «Свій» вказує на er.","category":"MIT + DATIV · BEGLEITUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit seinem"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-begleitung-seinen-eltern","targetId":"mit-begleitung","type":"cloze","word":"mit seinen","promptText":"Er wohnt ___ Eltern in Wien.","support":"Він живе разом зі своїми батьками у Відні.","translation":"Він живе разом зі своїми батьками у Відні.","example":"Er wohnt mit seinen Eltern in Wien.","explanation":"Eltern — множина. У Dativ множини присвійний — seinen, а іменник уже має -n.","category":"MIT + DATIV · BEGLEITUNG","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit seinen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-mittel-auto","targetId":"mit-mittel","type":"cloze","word":"mit dem","promptText":"Ich fahre ___ Auto zur Arbeit.","support":"Я їду на роботу автомобілем.","translation":"Я їду на роботу автомобілем.","example":"Ich fahre mit dem Auto zur Arbeit.","explanation":"Auto — середній рід: das → dem. Транспорт як засіб після mit: mit dem Auto.","category":"MIT + DATIV · MITTEL","practiceVariants":false,"response":shared_0},
  {"id":"mit-mittel-bahn","targetId":"mit-mittel","type":"cloze","word":"mit der","promptText":"Sie kommt ___ Bahn.","support":"Вона приїжджає потягом.","translation":"Вона приїжджає потягом.","example":"Sie kommt mit der Bahn.","explanation":"Bahn — жіночий рід: die → der після mit.","category":"MIT + DATIV · MITTEL","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit der"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-mittel-flugzeug","targetId":"mit-mittel","type":"cloze","word":"mit dem","promptText":"Wir fliegen ___ Flugzeug nach Wien.","support":"Ми летимо до Відня літаком.","translation":"Ми летимо до Відня літаком.","example":"Wir fliegen mit dem Flugzeug nach Wien.","explanation":"Flugzeug — середній рід: das → dem після mit.","category":"MIT + DATIV · MITTEL","practiceVariants":false,"response":shared_0},
  {"id":"mit-mittel-rad","targetId":"mit-mittel","type":"cloze","word":"mit dem","promptText":"Wir fahren ___ Rad an den See.","support":"Ми їдемо до озера на велосипеді.","translation":"Ми їдемо до озера на велосипеді.","example":"Wir fahren mit dem Rad an den See.","explanation":"Rad — середній рід: das → dem після mit. Велосипед — засіб: mit dem Rad.","category":"MIT + DATIV · MITTEL","practiceVariants":false,"response":shared_0},
  {"id":"mit-art-und-weise-spass","targetId":"mit-art-und-weise","type":"cloze","word":"mit","promptText":"Er macht das ___ Spaß.","support":"Він робить це із задоволенням.","translation":"Він робить це із задоволенням.","example":"Er macht das mit Spaß.","explanation":"Спосіб дії: mit + іменник без артикля — mit Spaß, mit Liebe, mit Geduld.","category":"MIT + DATIV · ART UND WEISE","practiceVariants":false,"response":shared_1},
  {"id":"mit-art-und-weise-liebe","targetId":"mit-art-und-weise","type":"cloze","word":"mit","promptText":"Sie kocht ___ Liebe.","support":"Вона готує з любов’ю.","translation":"Вона готує з любов’ю.","example":"Sie kocht mit Liebe.","explanation":"Mit Liebe — спосіб дії без артикля.","category":"MIT + DATIV · ART UND WEISE","practiceVariants":false,"response":shared_1},
  {"id":"mit-art-und-weise-geduld","targetId":"mit-art-und-weise","type":"cloze","word":"mit","promptText":"Wir lernen Deutsch ___ Geduld.","support":"Ми вивчаємо німецьку з терпінням.","translation":"Ми вивчаємо німецьку з терпінням.","example":"Wir lernen Deutsch mit Geduld.","explanation":"Mit Geduld — спосіб дії без артикля: Wir lernen Deutsch mit Geduld.","category":"MIT + DATIV · ART UND WEISE","practiceVariants":false,"response":shared_1},
  {"id":"mit-zutat-milch","targetId":"mit-zutat","type":"cloze","word":"mit","promptText":"Ich trinke Kaffee ___ Milch.","support":"Я п’ю каву з молоком.","translation":"Я п’ю каву з молоком.","example":"Ich trinke Kaffee mit Milch.","explanation":"Milch — без артикля після mit: Kaffee mit Milch. Інгредієнт стоїть без артикля.","category":"MIT + DATIV · ZUTAT","practiceVariants":false,"response":shared_1},
  {"id":"mit-zutat-zitrone","targetId":"mit-zutat","type":"cloze","word":"mit","promptText":"Ich trinke Tee ___ Zitrone.","support":"Я п’ю чай з лимоном.","translation":"Я п’ю чай з лимоном.","example":"Ich trinke Tee mit Zitrone.","explanation":"Zitrone — без артикля після mit: Tee mit Zitrone.","category":"MIT + DATIV · ZUTAT","practiceVariants":false,"response":shared_1},
  {"id":"mit-zutat-pilze","targetId":"mit-zutat","type":"cloze","word":"mit","promptText":"Ich esse Pizza ___ Pilzen.","support":"Я їм піцу з грибами.","translation":"Я їм піцу з грибами.","example":"Ich esse Pizza mit Pilzen.","explanation":"Pilze — множина; у Dativ множини додається -n: mit Pilzen.","category":"MIT + DATIV · ZUTAT","practiceVariants":false,"response":shared_1},
  {"id":"mit-pronomen-dir","targetId":"mit-pronomen","type":"cloze","word":"mit dir","promptText":"Am Samstag fahre ich ___ an den See.","support":"У суботу я їду з тобою на озеро.","translation":"У суботу я їду з тобою на озеро.","example":"Am Samstag fahre ich mit dir an den See.","explanation":"Після mit — Dativ: du → dir. Mit dir — «з тобою».","category":"MIT + DATIV · PRONOMEN","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit dir"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-pronomen-mir","targetId":"mit-pronomen","type":"cloze","word":"mit mir","promptText":"Kommst du heute ___ ins Kino?","support":"Ти сьогодні йдеш зі мною в кіно?","translation":"Ти сьогодні йдеш зі мною в кіно?","example":"Kommst du heute mit mir ins Kino?","explanation":"Після mit — Dativ: ich → mir. Mit mir — «зі мною».","category":"MIT + DATIV · PRONOMEN","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit mir"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-pronomen-ihm","targetId":"mit-pronomen","type":"cloze","word":"mit ihm","promptText":"Ich spreche ___ über den Film.","support":"Я розмовляю з ним про фільм.","translation":"Я розмовляю з ним про фільм.","example":"Ich spreche mit ihm über den Film.","explanation":"Після mit — Dativ: er → ihm, а не ihn. Mit ihm — «з ним».","category":"MIT + DATIV · PRONOMEN","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit ihm"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-pronomen-uns","targetId":"mit-pronomen","type":"cloze","word":"mit uns","promptText":"Die Lehrerin spricht ___ über das Thema.","support":"Учителька говорить з нами на цю тему.","translation":"Учителька говорить з нами на цю тему.","example":"Die Lehrerin spricht mit uns über das Thema.","explanation":"Після mit — Dativ: wir → uns. Mit uns — «з нами».","category":"MIT + DATIV · PRONOMEN","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["mit uns"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-artikel-mantel","targetId":"ohne-artikel","type":"cloze","word":"ohne den","promptText":"Der Mantel hängt im Flur. Ich gehe ___ Mantel nach draußen.","support":"Пальто висить у передпокої. Я виходжу на вулицю без нього.","translation":"Пальто висить у передпокої. Я виходжу на вулицю без нього.","example":"Der Mantel hängt im Flur. Ich gehe ohne den Mantel nach draußen.","explanation":"Mantel — чоловічий рід: der → den після ohne. Вже згаданий предмет має означений артикль.","category":"OHNE + AKKUSATIV · ARTIKEL","practiceVariants":false,"response":shared_2},
  {"id":"ohne-artikel-schluessel","targetId":"ohne-artikel","type":"cloze","word":"ohne den","promptText":"Der Schlüssel liegt auf dem Tisch. Er geht ___ Schlüssel aus dem Haus.","support":"Ключ лежить на столі. Він виходить з дому без нього.","translation":"Ключ лежить на столі. Він виходить з дому без нього.","example":"Der Schlüssel liegt auf dem Tisch. Er geht ohne den Schlüssel aus dem Haus.","explanation":"Schlüssel — чоловічий рід: der → den після ohne.","category":"OHNE + AKKUSATIV · ARTIKEL","practiceVariants":false,"response":shared_2},
  {"id":"ohne-artikel-milch","targetId":"ohne-artikel","type":"cloze","word":"ohne die","promptText":"Auf dem Tisch steht die Milch. Ich trinke den Tee ___ Milch.","support":"Молоко стоїть на столі. Я п’ю чай без нього.","translation":"Молоко стоїть на столі. Я п’ю чай без нього.","example":"Auf dem Tisch steht die Milch. Ich trinke den Tee ohne die Milch.","explanation":"Milch — жіночий рід: у Akkusativ die не змінюється. Молоко вже відоме, тому артикль лишається.","category":"OHNE + AKKUSATIV · ARTIKEL","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne die"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-artikel-auto","targetId":"ohne-artikel","type":"cloze","word":"ohne das","promptText":"Das Auto steht vor dem Haus. Wir fahren ___ Auto in die Stadt.","support":"Машина стоїть перед будинком. Ми їдемо до міста без неї.","translation":"Машина стоїть перед будинком. Ми їдемо до міста без неї.","example":"Das Auto steht vor dem Haus. Wir fahren ohne das Auto in die Stadt.","explanation":"Auto — середній рід: у Akkusativ das не змінюється, на відміну від der → den.","category":"OHNE + AKKUSATIV · ARTIKEL","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne das"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-possessiv-schirm","targetId":"ohne-possessiv","type":"cloze","word":"ohne seinen","promptText":"Er verlässt das Haus ___ Schirm.","support":"Він виходить з дому без свого зонта.","translation":"Він виходить з дому без свого зонта.","example":"Er verlässt das Haus ohne seinen Schirm.","explanation":"Schirm — чоловічий рід: sein → seinen після ohne (Akkusativ).","category":"OHNE + AKKUSATIV · POSSESSIV","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne seinen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-possessiv-tasche","targetId":"ohne-possessiv","type":"cloze","word":"ohne deine","promptText":"Du gehst ___ Tasche ins Büro?","support":"Ти йдеш в офіс без своєї сумки?","translation":"Ти йдеш в офіс без своєї сумки?","example":"Du gehst ohne deine Tasche ins Büro?","explanation":"Tasche — жіночий рід: dein → deine. У Akkusativ жіночий присвійний такий самий, як у Nominativ.","category":"OHNE + AKKUSATIV · POSSESSIV","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne deine"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-possessiv-kinder","targetId":"ohne-possessiv","type":"cloze","word":"ohne unsere","promptText":"Wir reisen ___ Kinder nach Spanien.","support":"Ми подорожуємо до Іспанії без наших дітей.","translation":"Ми подорожуємо до Іспанії без наших дітей.","example":"Wir reisen ohne unsere Kinder nach Spanien.","explanation":"Kinder — множина: unsere в Akkusativ, як і в Nominativ.","category":"OHNE + AKKUSATIV · POSSESSIV","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne unsere"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-possessiv-handy","targetId":"ohne-possessiv","type":"cloze","word":"ohne mein","promptText":"Ich fahre nie ___ Handy in den Urlaub.","support":"Я ніколи не їжджу у відпустку без свого телефона.","translation":"Я ніколи не їжджу у відпустку без свого телефона.","example":"Ich fahre nie ohne mein Handy in den Urlaub.","explanation":"Handy — середній рід: mein у Akkusativ не змінюється, як і в Nominativ.","category":"OHNE + AKKUSATIV · POSSESSIV","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne mein"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-indefinit-hut","targetId":"ohne-indefinit","type":"cloze","word":"ohne einen","promptText":"Der Mann geht ___ Hut in die Kirche.","support":"Чоловік іде до церкви без жодного капелюха.","translation":"Чоловік іде до церкви без жодного капелюха.","example":"Der Mann geht ohne einen Hut in die Kirche.","explanation":"Hut — чоловічий рід: ein → einen після ohne. «Жодного» — неозначена форма.","category":"OHNE + AKKUSATIV · UNBESTIMMTER ARTIKEL","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne einen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-indefinit-jacke","targetId":"ohne-indefinit","type":"cloze","word":"ohne eine","promptText":"Sie geht ___ Jacke nach draußen.","support":"Вона виходить на вулицю без жодної куртки.","translation":"Вона виходить на вулицю без жодної куртки.","example":"Sie geht ohne eine Jacke nach draußen.","explanation":"Jacke — жіночий рід: ein → eine після ohne. Ohne eine Jacke — «без жодної куртки».","category":"OHNE + AKKUSATIV · UNBESTIMMTER ARTIKEL","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne eine"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-indefinit-wort","targetId":"ohne-indefinit","type":"cloze","word":"ohne ein","promptText":"Er verlässt das Zimmer ___ Wort.","support":"Він виходить з кімнати без жодного слова.","translation":"Він виходить з кімнати без жодного слова.","example":"Er verlässt das Zimmer ohne ein Wort.","explanation":"Wort — середній рід: ein у Akkusativ не змінюється. Ohne ein Wort — усталений вираз.","category":"OHNE + AKKUSATIV · UNBESTIMMTER ARTIKEL","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne ein"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-ohne-artikel-kaese","targetId":"ohne-ohne-artikel","type":"cloze","word":"ohne","promptText":"Ich esse Pizza ___ Käse.","support":"Я їм піцу без сиру.","translation":"Я їм піцу без сиру.","example":"Ich esse Pizza ohne Käse.","explanation":"Käse — без артикля: ohne стоїть одразу перед іменником, коли мова про загальне поняття.","category":"OHNE + AKKUSATIV · OHNE ARTIKEL","practiceVariants":false,"response":shared_3},
  {"id":"ohne-ohne-artikel-zucker","targetId":"ohne-ohne-artikel","type":"cloze","word":"ohne","promptText":"Ich trinke Tee ___ Zucker.","support":"Я п’ю чай без цукру.","translation":"Я п’ю чай без цукру.","example":"Ich trinke Tee ohne Zucker.","explanation":"Zucker — без артикля, бо мова про загальне поняття: ohne Zucker.","category":"OHNE + AKKUSATIV · OHNE ARTIKEL","practiceVariants":false,"response":shared_3},
  {"id":"ohne-ohne-artikel-dressing","targetId":"ohne-ohne-artikel","type":"cloze","word":"ohne","promptText":"Ich esse den Salat ___ Dressing.","support":"Я їм салат без заправки.","translation":"Я їм салат без заправки.","example":"Ich esse den Salat ohne Dressing.","explanation":"Dressing — без артикля: ohne Dressing, бо йдеться про загальне поняття.","category":"OHNE + AKKUSATIV · OHNE ARTIKEL","practiceVariants":false,"response":shared_3},
  {"id":"ohne-pronomen-mich","targetId":"ohne-pronomen","type":"cloze","word":"ohne mich","promptText":"Er geht nie ___ ins Kino.","support":"Він ніколи не ходить у кіно без мене.","translation":"Він ніколи не ходить у кіно без мене.","example":"Er geht nie ohne mich ins Kino.","explanation":"Після ohne — Akkusativ: ich → mich. Ohne mich — «без мене».","category":"OHNE + AKKUSATIV · PRONOMEN","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne mich"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-pronomen-dich","targetId":"ohne-pronomen","type":"cloze","word":"ohne dich","promptText":"Wir fahren nicht ___ in den Urlaub.","support":"Ми не їдемо у відпустку без тебе.","translation":"Ми не їдемо у відпустку без тебе.","example":"Wir fahren nicht ohne dich in den Urlaub.","explanation":"Після ohne — Akkusativ: du → dich, а не dir. Ohne dich — «без тебе».","category":"OHNE + AKKUSATIV · PRONOMEN","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne dich"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-pronomen-ihn","targetId":"ohne-pronomen","type":"cloze","word":"ohne ihn","promptText":"Ich kann nicht ___ leben.","support":"Я не можу жити без нього.","translation":"Я не можу жити без нього.","example":"Ich kann nicht ohne ihn leben.","explanation":"Після ohne — Akkusativ: er → ihn, а не ihm. Ohne ihn — «без нього».","category":"OHNE + AKKUSATIV · PRONOMEN","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne ihn"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"ohne-pronomen-sie","targetId":"ohne-pronomen","type":"cloze","word":"ohne sie","promptText":"Er kommt nie ___ zur Party.","support":"Він ніколи не приходить на вечірку без неї.","translation":"Він ніколи не приходить на вечірку без неї.","example":"Er kommt nie ohne sie zur Party.","explanation":"Після ohne — Akkusativ: sie (вона) → sie. Ohne sie — «без неї».","category":"OHNE + AKKUSATIV · PRONOMEN","practiceVariants":false,"response":{"mode":"text","scope":"phrase","accepted":["ohne sie"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"mit-ohne-wahl-begleitung-anna","targetId":"mit-ohne-wahl-begleitung","type":"cloze","word":"mit","promptText":"Ich gehe heute Abend ___ Anna ins Kino.","support":"Я йду сьогодні ввечері в кіно з Анною.","translation":"Я йду сьогодні ввечері в кіно з Анною.","example":"Ich gehe heute Abend mit Anna ins Kino.","explanation":"Anna іде разом — mit + Dativ. Ім’я після mit не змінюється.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_1},
  {"id":"mit-ohne-wahl-begleitung-tom","targetId":"mit-ohne-wahl-begleitung","type":"cloze","word":"ohne","promptText":"Wir fahren morgen ___ Tom nach Berlin.","support":"Ми завтра їдемо до Берліна без Тома.","translation":"Ми завтра їдемо до Берліна без Тома.","example":"Wir fahren morgen ohne Tom nach Berlin.","explanation":"Tom не їде — ohne + Akkusativ. Ім’я після ohne не змінюється.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_3},
  {"id":"mit-ohne-wahl-begleitung-tennis","targetId":"mit-ohne-wahl-begleitung","type":"cloze","word":"mit","promptText":"Er spielt Tennis ___ Anna.","support":"Він грає в теніс з Анною.","translation":"Він грає в теніс з Анною.","example":"Er spielt Tennis mit Anna.","explanation":"Anna грає разом — mit + Dativ: mit Anna.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_1},
  {"id":"mit-ohne-wahl-zutat-brot","targetId":"mit-ohne-wahl-zutat","type":"cloze","word":"mit","promptText":"Ich esse Brot ___ Butter.","support":"Я їм хліб з маслом.","translation":"Я їм хліб з маслом.","example":"Ich esse Brot mit Butter.","explanation":"Масло є — mit + Dativ: mit Butter.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_1},
  {"id":"mit-ohne-wahl-zutat-kuchen","targetId":"mit-ohne-wahl-zutat","type":"cloze","word":"ohne","promptText":"Wir essen den Kuchen ___ Sahne.","support":"Ми їмо торт без вершків.","translation":"Ми їмо торт без вершків.","example":"Wir essen den Kuchen ohne Sahne.","explanation":"Сметани немає — ohne + Akkusativ: ohne Sahne.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_3},
  {"id":"mit-ohne-wahl-zutat-tee","targetId":"mit-ohne-wahl-zutat","type":"cloze","word":"mit","promptText":"Ich trinke den Tee ___ Honig.","support":"Я п’ю чай з медом.","translation":"Я п’ю чай з медом.","example":"Ich trinke den Tee mit Honig.","explanation":"Мед є — mit + Dativ: mit Honig.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_1},
  {"id":"mit-ohne-wahl-hilfe-aufgabe","targetId":"mit-ohne-wahl-hilfe","type":"cloze","word":"ohne","promptText":"Er löst die Aufgabe ___ Hilfe.","support":"Він розв’язує завдання сам, без допомоги.","translation":"Він розв’язує завдання сам, без допомоги.","example":"Er löst die Aufgabe ohne Hilfe.","explanation":"Допомоги немає — ohne + Akkusativ: ohne Hilfe.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_3},
  {"id":"mit-ohne-wahl-hilfe-regal","targetId":"mit-ohne-wahl-hilfe","type":"cloze","word":"mit","promptText":"Wir bauen das Regal ___ Hilfe.","support":"Ми будуємо полицю за допомогою.","translation":"Ми будуємо полицю за допомогою.","example":"Wir bauen das Regal mit Hilfe.","explanation":"Допомога є — mit + Dativ: mit Hilfe.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_1},
  {"id":"mit-ohne-wahl-hilfe-schwimmbad","targetId":"mit-ohne-wahl-hilfe","type":"cloze","word":"ohne","promptText":"Kinder dürfen nicht ___ Begleitung von Erwachsenen ins Schwimmbad.","support":"Дітям не можна в басейн без супроводу дорослих.","translation":"Дітям не можна в басейн без супроводу дорослих.","example":"Kinder dürfen nicht ohne Begleitung von Erwachsenen ins Schwimmbad.","explanation":"Супроводу немає — ohne + Akkusativ: ohne Begleitung.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_3},
  {"id":"mit-ohne-wahl-zahlung-karte","targetId":"mit-ohne-wahl-zahlung","type":"cloze","word":"mit","promptText":"Ich bezahle ___ Karte.","support":"Я плачу карткою.","translation":"Я плачу карткою.","example":"Ich bezahle mit Karte.","explanation":"Оплата карткою — засіб: mit + Dativ: mit Karte.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_1},
  {"id":"mit-ohne-wahl-zahlung-geld","targetId":"mit-ohne-wahl-zahlung","type":"cloze","word":"ohne","promptText":"Er geht ___ Geld in die Stadt.","support":"Він іде до міста без грошей.","translation":"Він іде до міста без грошей.","example":"Er geht ohne Geld in die Stadt.","explanation":"Грошей немає — ohne + Akkusativ: ohne Geld.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_3},
  {"id":"mit-ohne-wahl-zahlung-bargeld","targetId":"mit-ohne-wahl-zahlung","type":"cloze","word":"mit","promptText":"Wir zahlen ___ Bargeld.","support":"Ми платимо готівкою.","translation":"Ми платимо готівкою.","example":"Wir zahlen mit Bargeld.","explanation":"Оплата готівкою — засіб: mit + Dativ: mit Bargeld.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_1},
  {"id":"mit-ohne-wahl-gefuehl-tanz","targetId":"mit-ohne-wahl-gefuehl","type":"cloze","word":"mit","promptText":"Sie tanzt ___ Freude.","support":"Вона танцює з радістю.","translation":"Вона танцює з радістю.","example":"Sie tanzt mit Freude.","explanation":"Радість є — mit + Dativ: mit Freude.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_1},
  {"id":"mit-ohne-wahl-gefuehl-angst","targetId":"mit-ohne-wahl-gefuehl","type":"cloze","word":"ohne","promptText":"Lisa geht ___ Angst in die Prüfung.","support":"Ліза йде на іспит без страху.","translation":"Ліза йде на іспит без страху.","example":"Lisa geht ohne Angst in die Prüfung.","explanation":"Страху немає — ohne + Akkusativ: ohne Angst.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_3},
  {"id":"mit-ohne-wahl-gefuehl-arbeit","targetId":"mit-ohne-wahl-gefuehl","type":"cloze","word":"ohne","promptText":"Er macht die Arbeit ___ Freude.","support":"Він робить роботу без радості.","translation":"Він робить роботу без радості.","example":"Er macht die Arbeit ohne Freude.","explanation":"Радості немає — ohne + Akkusativ: ohne Freude.","category":"MIT ODER OHNE · BEDEUTUNG","practiceVariants":false,"response":shared_3},
  {"id":"satzbau-mit-bus","targetId":"satzbau-mit","type":"sentence-build","word":"Ich fahre heute mit dem Bus zur Arbeit.","promptText":"mit dem Bus / ich / fahren / heute / zur Arbeit","support":"Сьогодні я їду на роботу автобусом.","translation":"Сьогодні я їду на роботу автобусом.","example":"Heute fahre ich mit dem Bus zur Arbeit.","exampleTranslation":"Сьогодні я їду на роботу автобусом.","explanation":"Fahre стоїть на другому місці. Mit dem Bus стоїть перед напрямком zur Arbeit. Heute на початку теж правильно.","category":"MIT + DATIV · SATZBAU","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"fahre"},{"role":"middle","text":"heute mit dem Bus"},{"role":"end","text":"zur Arbeit"}]],"response":{"mode":"text","scope":"sentence","accepted":["Ich fahre heute mit dem Bus zur Arbeit.","Heute fahre ich mit dem Bus zur Arbeit."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"satzbau-mit-freunde","targetId":"satzbau-mit","type":"sentence-build","word":"Wir gehen am Abend mit unseren Freunden ins Kino.","promptText":"ins Kino / wir / mit unseren Freunden / am Abend / gehen","support":"Увечері ми йдемо в кіно з нашими друзями.","translation":"Увечері ми йдемо в кіно з нашими друзями.","example":"Am Abend gehen wir mit unseren Freunden ins Kino.","exampleTranslation":"Увечері ми йдемо в кіно з нашими друзями.","explanation":"Gehen стоїть на другому місці. Mit unseren Freunden — Dativ множини. Am Abend на початку теж правильно.","category":"MIT + DATIV · SATZBAU","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"gehen"},{"role":"middle","text":"am Abend mit unseren Freunden"},{"role":"end","text":"ins Kino"}]],"response":{"mode":"text","scope":"sentence","accepted":["Wir gehen am Abend mit unseren Freunden ins Kino.","Am Abend gehen wir mit unseren Freunden ins Kino."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"satzbau-mit-bahn","targetId":"satzbau-mit","type":"sentence-build","word":"Sie kommt mit der Bahn in die Stadt.","promptText":"in die Stadt / sie / mit der Bahn / kommen","support":"Вона приїжджає до міста потягом.","translation":"Вона приїжджає до міста потягом.","example":"In die Stadt kommt sie mit der Bahn.","exampleTranslation":"Вона приїжджає до міста потягом.","explanation":"Kommt стоїть на другому місці. Засіб mit der Bahn стоїть перед напрямком in die Stadt.","category":"MIT + DATIV · SATZBAU","structure":[[{"role":"first","text":"Sie"},{"role":"verb","text":"kommt"},{"role":"middle","text":"mit der Bahn in die Stadt"}]],"response":{"mode":"text","scope":"sentence","accepted":["Sie kommt mit der Bahn in die Stadt.","In die Stadt kommt sie mit der Bahn."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"satzbau-ohne-urlaub","targetId":"satzbau-ohne","type":"sentence-build","word":"Wir fahren im Sommer ohne Auto in den Urlaub.","promptText":"in den Urlaub / wir / ohne Auto / im Sommer / fahren","support":"Влітку ми їдемо у відпустку без машини.","translation":"Влітку ми їдемо у відпустку без машини.","example":"Im Sommer fahren wir ohne Auto in den Urlaub.","exampleTranslation":"Влітку ми їдемо у відпустку без машини.","explanation":"Fahren стоїть на другому місці. Ohne Auto — без артикля, стоїть після часу й перед напрямком in den Urlaub.","category":"OHNE + AKKUSATIV · SATZBAU","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"fahren"},{"role":"middle","text":"im Sommer ohne Auto"},{"role":"end","text":"in den Urlaub"}]],"response":{"mode":"text","scope":"sentence","accepted":["Wir fahren im Sommer ohne Auto in den Urlaub.","Im Sommer fahren wir ohne Auto in den Urlaub."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"satzbau-ohne-bruder","targetId":"satzbau-ohne","type":"sentence-build","word":"Er kommt heute ohne seinen Bruder zur Party.","promptText":"ohne seinen Bruder / er / heute / zur Party / kommen","support":"Сьогодні він приходить на вечірку без свого брата.","translation":"Сьогодні він приходить на вечірку без свого брата.","example":"Heute kommt er ohne seinen Bruder zur Party.","exampleTranslation":"Сьогодні він приходить на вечірку без свого брата.","explanation":"Kommt стоїть на другому місці. Ohne seinen Bruder — Akkusativ: seinen для чоловічого роду.","category":"OHNE + AKKUSATIV · SATZBAU","structure":[[{"role":"first","text":"Er"},{"role":"verb","text":"kommt"},{"role":"middle","text":"heute ohne seinen Bruder"},{"role":"end","text":"zur Party"}]],"response":{"mode":"text","scope":"sentence","accepted":["Er kommt heute ohne seinen Bruder zur Party.","Heute kommt er ohne seinen Bruder zur Party."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"satzbau-ohne-stress","targetId":"satzbau-ohne","type":"sentence-build","word":"Der Student lernt für die Prüfung ohne Stress.","promptText":"ohne Stress / der Student / für die Prüfung / lernen","support":"Студент готується до іспиту без стресу.","translation":"Студент готується до іспиту без стресу.","example":"Für die Prüfung lernt der Student ohne Stress.","exampleTranslation":"Студент готується до іспиту без стресу.","explanation":"Lernt стоїть на другому місці. Ohne Stress — без артикля, стоїть наприкінці.","category":"OHNE + AKKUSATIV · SATZBAU","structure":[[{"role":"first","text":"Der Student"},{"role":"verb","text":"lernt"},{"role":"middle","text":"für die Prüfung ohne Stress"}]],"response":{"mode":"text","scope":"sentence","accepted":["Der Student lernt für die Prüfung ohne Stress.","Für die Prüfung lernt der Student ohne Stress."],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Прийменники mit і ohne",
  "label": "Прийменники mit і ohne",
  "badge": "mit",
  "tip": "Спочатку визнач, чи є предмет — mit або ohne, — потім відмінок: mit + Dativ, ohne + Akkusativ.",
  "guide": {
    "title": "Прийменники mit і ohne",
    "intro": "Mit означає «з» і вимагає Dativ. Ohne означає «без» і вимагає Akkusativ. Вивчайте обидва прийменники разом з артиклем, присвійним займенником, займенником або без артикля.",
    "rules": [
      {
        "title": "Mit + Dativ: супровід і засіб",
        "detail": "Mit показує, з ким щось робимо або чим щось робимо. Після mit завжди Dativ.",
        "formula": "mit meiner Freundin · mit dem Bus"
      },
      {
        "title": "Артиклі після mit",
        "detail": "Колонки — рід іменника. Після mit усі артиклі змінюються: der → dem, die → der, das → dem, die (мн.) → den.",
        "table": {
          "columns": shared_4,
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
              "label": "Dat.",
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
          "note": "Виділено зміни порівняно з Nominativ: після mit змінюється кожен артикль."
        }
      },
      {
        "title": "Mit без артикля",
        "detail": "Спосіб дії та інгредієнти часто стоять без артикля: mit Spaß, mit Liebe, Kaffee mit Milch.",
        "formula": "mit Spaß · Kaffee mit Milch"
      },
      {
        "title": "Ohne + Akkusativ: без чогось",
        "detail": "Ohne означає «без» і вимагає Akkusativ. Змінюється лише der → den. Die, das і die (мн.) не змінюються.",
        "formula": "ohne den Mantel · ohne Milch"
      },
      {
        "title": "Артиклі після ohne",
        "detail": "У Akkusativ змінюється лише чоловічий рід: der → den. Середній і жіночий рід та множина лишаються такими самими.",
        "table": {
          "columns": shared_4,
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
              "label": "Akk.",
              "title": "ohne + Akkusativ",
              "cells": [
                "den",
                "das",
                "die",
                "die"
              ]
            }
          ],
          "highlights": [
            {
              "row": 1,
              "column": 0
            }
          ],
          "note": "Виділено єдину зміну порівняно з Nominativ: der → den."
        }
      },
      {
        "title": "Присвійні після ohne",
        "detail": "Присвійні займенники після ohne змінюються як артиклі в Akkusativ: seinen, meinen, unsere.",
        "formula": "ohne seinen Schirm · ohne unsere Kinder"
      },
      {
        "title": "Займенники після mit і ohne",
        "detail": "Після mit стоїть Dativ: mir, dir, ihm, ihr, uns, euch, ihnen. Після ohne стоїть Akkusativ: mich, dich, ihn, sie, uns, euch.",
        "formula": "mit dir · ohne dich"
      },
      {
        "title": "Неозначений артикль після ohne",
        "detail": "Ein змінюється як у Akkusativ: einen для чоловічого роду, eine для жіночого, ein для середнього. Значення — «жодного».",
        "formula": "ohne einen Hut · ohne eine Jacke · ohne ein Wort"
      },
      {
        "title": "Mit чи ohne за змістом",
        "detail": "Якщо є людина, їжа, допомога, гроші чи засіб — mit, якщо цього немає — ohne. Порівняйте: Brot mit Butter (з маслом) і Brot ohne Butter (без масла).",
        "formula": "Brot mit Butter ↔ Brot ohne Butter"
      },
      {
        "title": "Вираз з mit або ohne на початку речення",
        "detail": "Фраза з mit або ohne може стояти на першому місці. Відмінюване дієслово лишається другим, підмет — після нього.",
        "formula": "Mit dem Bus fahre ich zur Arbeit.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Mit dem Bus"
              },
              {
                "role": "verb",
                "text": "fahre"
              },
              {
                "role": "middle",
                "text": "ich"
              },
              {
                "role": "end",
                "text": "zur Arbeit"
              }
            ]
          ]
        }
      }
    ]
  },
  "id": "mit-ohne",
  "catalog": {"title":"Прийменники mit і ohne","germanTitle":"Präpositionen mit und ohne","outcome":"Казати, з ким, чим або як щось відбувається і чого немає: mit + Dativ, ohne + Akkusativ.","className":"Граматика","level":"A1"},
  cards,
  stages: [
    {
      "id": "mit-learn",
      "title": "Вивчення: mit + Dativ",
      "objective": "Вивчіть mit (з) з Dativ: супровід, засіб, спосіб дії, інгредієнт і займенник. Після mit усі артиклі змінюються, присвійні отримують закінчення Dativ, а займенники — mir, dir, ihm, uns.",
      "mode": "learn",
      "chapter": "Mit · з Dativ",
      "phase": "Вивчення",
      "progressId": "mit-learn",
      cards: selectCards(cardsByKey, [
        "mit-begleitung-meiner",
        "mit-begleitung-unserem",
        "mit-begleitung-seinem-hund",
        "mit-begleitung-seinen-eltern",
        "mit-mittel-auto",
        "mit-mittel-bahn",
        "mit-mittel-flugzeug",
        "mit-mittel-rad",
        "mit-art-und-weise-spass",
        "mit-art-und-weise-liebe",
        "mit-art-und-weise-geduld",
        "mit-zutat-milch",
        "mit-zutat-zitrone",
        "mit-zutat-pilze",
        "mit-pronomen-dir",
        "mit-pronomen-mir",
        "mit-pronomen-ihm",
        "mit-pronomen-uns"
      ]),
    },
    {
      "id": "mit-practice",
      "title": "Практика: mit + Dativ",
      "objective": "Впишіть mit з артиклем, присвійним займенником або займенником у Dativ. Рід іменника, множина або зміст речення підкажуть форму.",
      "mode": "input",
      "chapter": "Mit · з Dativ",
      "phase": "Практика",
      "progressId": "mit-practice",
      "categoryBeforeCheck": "MIT ODER OHNE",
      cards: selectCards(cardsByKey, [
        "mit-begleitung-meiner",
        "mit-begleitung-unserem",
        "mit-begleitung-seinem-hund",
        "mit-begleitung-seinen-eltern",
        "mit-mittel-auto",
        "mit-mittel-bahn",
        "mit-mittel-flugzeug",
        "mit-mittel-rad",
        "mit-art-und-weise-spass",
        "mit-art-und-weise-liebe",
        "mit-art-und-weise-geduld",
        "mit-zutat-milch",
        "mit-zutat-zitrone",
        "mit-zutat-pilze",
        "mit-pronomen-dir",
        "mit-pronomen-mir",
        "mit-pronomen-ihm",
        "mit-pronomen-uns"
      ]),
    },
    {
      "id": "ohne-learn",
      "title": "Вивчення: ohne + Akkusativ",
      "objective": "Вивчіть ohne (без) з Akkusativ: змінюється лише der → den, присвійні та ein-форми — як артиклі, займенники — mich, dich, ihn, sie. Без артикля іменник стоїть просто після ohne.",
      "mode": "learn",
      "chapter": "Ohne · без Akkusativ",
      "phase": "Вивчення",
      "progressId": "ohne-learn",
      cards: selectCards(cardsByKey, [
        "ohne-artikel-mantel",
        "ohne-artikel-schluessel",
        "ohne-artikel-milch",
        "ohne-artikel-auto",
        "ohne-possessiv-schirm",
        "ohne-possessiv-tasche",
        "ohne-possessiv-kinder",
        "ohne-possessiv-handy",
        "ohne-indefinit-hut",
        "ohne-indefinit-jacke",
        "ohne-indefinit-wort",
        "ohne-ohne-artikel-kaese",
        "ohne-ohne-artikel-zucker",
        "ohne-ohne-artikel-dressing",
        "ohne-pronomen-mich",
        "ohne-pronomen-dich",
        "ohne-pronomen-ihn",
        "ohne-pronomen-sie"
      ]),
    },
    {
      "id": "ohne-practice",
      "title": "Практика: ohne + Akkusativ",
      "objective": "Впишіть ohne з артиклем, присвійним займенником, неозначеним артиклем, займенником або без артикля — залежно від іменника чи займенника.",
      "mode": "input",
      "chapter": "Ohne · без Akkusativ",
      "phase": "Практика",
      "progressId": "ohne-practice",
      "categoryBeforeCheck": "MIT ODER OHNE",
      cards: selectCards(cardsByKey, [
        "ohne-artikel-mantel",
        "ohne-artikel-schluessel",
        "ohne-artikel-milch",
        "ohne-artikel-auto",
        "ohne-possessiv-schirm",
        "ohne-possessiv-tasche",
        "ohne-possessiv-kinder",
        "ohne-possessiv-handy",
        "ohne-indefinit-hut",
        "ohne-indefinit-jacke",
        "ohne-indefinit-wort",
        "ohne-ohne-artikel-kaese",
        "ohne-ohne-artikel-zucker",
        "ohne-ohne-artikel-dressing",
        "ohne-pronomen-mich",
        "ohne-pronomen-dich",
        "ohne-pronomen-ihn",
        "ohne-pronomen-sie"
      ]),
    },
    {
      "id": "choice-learn",
      "title": "Вивчення: mit чи ohne",
      "objective": "Порівняйте mit і ohne: якщо є людина, їжа, допомога, гроші чи засіб — mit, якщо цього немає — ohne.",
      "mode": "learn",
      "chapter": "Mit або ohne",
      "phase": "Вивчення",
      "progressId": "choice-learn",
      cards: selectCards(cardsByKey, [
        "mit-ohne-wahl-begleitung-anna",
        "mit-ohne-wahl-begleitung-tom",
        "mit-ohne-wahl-begleitung-tennis",
        "mit-ohne-wahl-zutat-brot",
        "mit-ohne-wahl-zutat-kuchen",
        "mit-ohne-wahl-zutat-tee",
        "mit-ohne-wahl-hilfe-aufgabe",
        "mit-ohne-wahl-hilfe-regal",
        "mit-ohne-wahl-hilfe-schwimmbad",
        "mit-ohne-wahl-zahlung-karte",
        "mit-ohne-wahl-zahlung-geld",
        "mit-ohne-wahl-zahlung-bargeld",
        "mit-ohne-wahl-gefuehl-tanz",
        "mit-ohne-wahl-gefuehl-angst",
        "mit-ohne-wahl-gefuehl-arbeit"
      ]),
    },
    {
      "id": "choice-practice",
      "title": "Практика: mit чи ohne",
      "objective": "Оберіть mit або ohne за змістом речення: спершу визначте, чи є людина, їжа, засіб або допомога.",
      "mode": "input",
      "chapter": "Mit або ohne",
      "phase": "Практика",
      "progressId": "choice-practice",
      "categoryBeforeCheck": "MIT ODER OHNE",
      cards: selectCards(cardsByKey, [
        "mit-ohne-wahl-begleitung-anna",
        "mit-ohne-wahl-begleitung-tom",
        "mit-ohne-wahl-begleitung-tennis",
        "mit-ohne-wahl-zutat-brot",
        "mit-ohne-wahl-zutat-kuchen",
        "mit-ohne-wahl-zutat-tee",
        "mit-ohne-wahl-hilfe-aufgabe",
        "mit-ohne-wahl-hilfe-regal",
        "mit-ohne-wahl-hilfe-schwimmbad",
        "mit-ohne-wahl-zahlung-karte",
        "mit-ohne-wahl-zahlung-geld",
        "mit-ohne-wahl-zahlung-bargeld",
        "mit-ohne-wahl-gefuehl-tanz",
        "mit-ohne-wahl-gefuehl-angst",
        "mit-ohne-wahl-gefuehl-arbeit"
      ]),
    },
    {
      "id": "satzbau-learn",
      "title": "Вивчення: речення з mit і ohne",
      "objective": "Подивіться, де стоїть фраза з mit або ohne. Відмінюване дієслово завжди лишається на другому місці.",
      "mode": "learn",
      "chapter": "Речення з mit і ohne",
      "phase": "Вивчення",
      "progressId": "satzbau-learn",
      cards: selectCards(cardsByKey, [
        "satzbau-mit-bus",
        "satzbau-mit-freunde",
        "satzbau-mit-bahn",
        "satzbau-ohne-urlaub",
        "satzbau-ohne-bruder",
        "satzbau-ohne-stress"
      ]),
    },
    {
      "id": "satzbau-practice",
      "title": "Побудова речень з mit і ohne",
      "objective": "Складіть повне речення з фрагментів: поставте дієслово на друге місце, а фразу з mit або ohne — на її місце.",
      "mode": "input",
      "chapter": "Речення з mit і ohne",
      "phase": "Практика",
      "progressId": "satzbau-practice",
      cards: selectCards(cardsByKey, [
        "satzbau-mit-bus",
        "satzbau-mit-freunde",
        "satzbau-mit-bahn",
        "satzbau-ohne-urlaub",
        "satzbau-ohne-bruder",
        "satzbau-ohne-stress"
      ]),
    },
  ],
};
