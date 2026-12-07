import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"phrase","accepted":["Warten Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"phrase","accepted":["Nehmen Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"phrase","accepted":["Seien Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"phrase","accepted":["Haben Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = {"mode":"text","scope":"phrase","accepted":["Werden Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"mode":"text","scope":"phrase","accepted":["Setzen Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_6 = {"mode":"text","scope":"phrase","accepted":["Gehen Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"mode":"text","scope":"phrase","accepted":["Machen Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_8 = {"mode":"text","scope":"phrase","accepted":["Probieren Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = {"mode":"text","scope":"phrase","accepted":["Zeigen Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"mode":"text","scope":"phrase","accepted":["Füllen Sie"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = [{"role":"verb","text":"Warten Sie"},{"role":"middle","text":"bitte"},{"role":"end","text":"einen Moment"}];
const shared_12 = [shared_11];
const shared_13 = ["imperativ-sie-warten-moment","imperativ-sie-warten-arzt","imperativ-sie-warten-kasse","imperativ-sie-nehmen-platz","imperativ-sie-nehmen-bus","imperativ-sie-nehmen-tabletten","imperativ-sie-sein-puenktlich","imperativ-sie-sein-vorsichtig","imperativ-sie-sein-ehrlich","imperativ-sie-haben-geduld","imperativ-sie-haben-angst","imperativ-sie-haben-tag","imperativ-sie-werden-gesund","imperativ-sie-werden-boese","imperativ-sie-werden-laut","imperativ-sie-setzen-sich","imperativ-sie-setzen-klein","imperativ-sie-setzen-gast"];
const shared_14 = ["imperativ-sie-directions-geradeaus","imperativ-sie-directions-links","imperativ-sie-directions-minuten","imperativ-sie-doctor-mund","imperativ-sie-doctor-oberkoerper","imperativ-sie-doctor-tuer","imperativ-sie-shop-anprobe","imperativ-sie-shop-kleid","imperativ-sie-shop-schuhe","imperativ-sie-hotel-pass","imperativ-sie-hotel-plan","imperativ-sie-hotel-weg","imperativ-sie-office-formular","imperativ-sie-office-felder","imperativ-sie-office-daten","imperativ-sie-class-aufgabe","imperativ-sie-class-uebung","imperativ-sie-class-augen"];
const shared_15 = ["imperativ-sie-order-warten","imperativ-sie-order-sprechen","imperativ-sie-order-zeigen","imperativ-sie-order-unterlagen","imperativ-sie-order-strasse","imperativ-sie-order-treppe","imperativ-sie-order-doch-kommen","imperativ-sie-order-doch-tee","imperativ-sie-order-doch-kuchen","imperativ-sie-order-bitte-warten","imperativ-sie-order-bitte-kommen","imperativ-sie-order-bitte-bleiben","imperativ-sie-order-nicht-parken","imperativ-sie-order-nicht-laut","imperativ-sie-order-nicht-rauchen","imperativ-sie-order-licht","imperativ-sie-order-name","imperativ-sie-order-tisch","imperativ-sie-order-kugelschreiber","imperativ-sie-order-erklaeren","imperativ-sie-order-adresse"];

const cards = [
  {"id":"imperativ-sie-warten-moment","targetId":"imperativ-sie-regular","type":"cloze","word":"Warten Sie","translation":"Зачекайте, будь ласка, хвилинку!","promptText":"___ bitte einen Moment!","support":"Ввічлива вказівка одній людині.","example":"Warten Sie bitte einen Moment!","exampleTranslation":"Зачекайте, будь ласка, хвилинку!","explanation":"Для Sie беремо інфінітив і ставимо Sie після нього: warten → Warten Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_0},
  {"id":"imperativ-sie-warten-arzt","targetId":"imperativ-sie-regular","type":"cloze","word":"Warten Sie","translation":"Зачекайте тут, лікар прийде зараз.","promptText":"___ bitte hier, der Arzt kommt gleich.","support":"Вказівка в поліклініці.","example":"Warten Sie bitte hier, der Arzt kommt gleich.","exampleTranslation":"Зачекайте тут, лікар прийде зараз.","explanation":"Для Sie беремо інфінітив і ставимо Sie після нього: warten → Warten Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_0},
  {"id":"imperativ-sie-warten-kasse","targetId":"imperativ-sie-regular","type":"cloze","word":"Warten Sie","translation":"Зачекайте, будь ласка, на касі, я зараз прийду.","promptText":"___ bitte an der Kasse, ich komme gleich.","support":"Вказівка продавцю.","example":"Warten Sie bitte an der Kasse, ich komme gleich.","exampleTranslation":"Зачекайте, будь ласка, на касі, я зараз прийду.","explanation":"Для Sie беремо інфінітив і ставимо Sie після нього: warten → Warten Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_0},
  {"id":"imperativ-sie-nehmen-platz","targetId":"imperativ-sie-no-vowel-change","type":"cloze","word":"Nehmen Sie","translation":"Сідайте, будь ласка.","promptText":"___ bitte Platz.","support":"Запрошення сісти.","example":"Nehmen Sie bitte Platz.","exampleTranslation":"Сідайте, будь ласка.","explanation":"Для Sie голосний не змінюється, навіть якщо в du він змінюється: nehmen → Nehmen Sie, а не nimm.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_1},
  {"id":"imperativ-sie-nehmen-bus","targetId":"imperativ-sie-no-vowel-change","type":"cloze","word":"Nehmen Sie","translation":"Їдьте автобусом до вокзалу.","promptText":"___ den Bus zum Bahnhof.","support":"Порада, як дістатися.","example":"Nehmen Sie den Bus zum Bahnhof.","exampleTranslation":"Їдьте автобусом до вокзалу.","explanation":"Для Sie голосний не змінюється, навіть якщо в du він змінюється: nehmen → Nehmen Sie, а не nimm.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_1},
  {"id":"imperativ-sie-nehmen-tabletten","targetId":"imperativ-sie-no-vowel-change","type":"cloze","word":"Nehmen Sie","translation":"Приймайте ці таблетки двічі на день.","promptText":"___ diese Tabletten zweimal am Tag.","support":"Вказівка лікаря.","example":"Nehmen Sie diese Tabletten zweimal am Tag.","exampleTranslation":"Приймайте ці таблетки двічі на день.","explanation":"Для Sie голосний не змінюється, навіть якщо в du він змінюється: nehmen → Nehmen Sie, а не nimm.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_1},
  {"id":"imperativ-sie-sein-puenktlich","targetId":"imperativ-sie-sein","type":"cloze","word":"Seien Sie","translation":"Будьте, будь ласка, пунктуальні!","promptText":"___ bitte pünktlich!","support":"Ввічлива вимога.","example":"Seien Sie bitte pünktlich!","exampleTranslation":"Будьте, будь ласка, пунктуальні!","explanation":"Sein має особливу форму для Sie: Seien Sie, а не Sein Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_2},
  {"id":"imperativ-sie-sein-vorsichtig","targetId":"imperativ-sie-sein","type":"cloze","word":"Seien Sie","translation":"Будьте обережні за кермом!","promptText":"___ beim Fahren vorsichtig!","support":"Порада водієві.","example":"Seien Sie beim Fahren vorsichtig!","exampleTranslation":"Будьте обережні за кермом!","explanation":"Sein має особливу форму для Sie: Seien Sie, а не Sein Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_2},
  {"id":"imperativ-sie-sein-ehrlich","targetId":"imperativ-sie-sein","type":"cloze","word":"Seien Sie","translation":"Будьте, будь ласка, чесні зі мною.","promptText":"___ bitte ehrlich zu mir.","support":"Прохання до співрозмовника.","example":"Seien Sie bitte ehrlich zu mir.","exampleTranslation":"Будьте, будь ласка, чесні зі мною.","explanation":"Sein має особливу форму для Sie: Seien Sie, а не Sein Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_2},
  {"id":"imperativ-sie-haben-geduld","targetId":"imperativ-sie-haben","type":"cloze","word":"Haben Sie","translation":"Майте, будь ласка, терпіння.","promptText":"___ bitte Geduld.","support":"Заспокійлива порада.","example":"Haben Sie bitte Geduld.","exampleTranslation":"Майте, будь ласка, терпіння.","explanation":"Для Sie форма haben збігається з інфінітивом: Haben Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_3},
  {"id":"imperativ-sie-haben-angst","targetId":"imperativ-sie-haben","type":"cloze","word":"Haben Sie","translation":"Не хвилюйтеся, все гаразд.","promptText":"___ keine Angst, es ist alles in Ordnung.","support":"Підбадьорення.","example":"Haben Sie keine Angst, es ist alles in Ordnung.","exampleTranslation":"Не хвилюйтеся, все гаразд.","explanation":"Для Sie форма haben збігається з інфінітивом: Haben Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_3},
  {"id":"imperativ-sie-haben-tag","targetId":"imperativ-sie-haben","type":"cloze","word":"Haben Sie","translation":"Гарного вам дня!","promptText":"___ einen schönen Tag!","support":"Побажання на прощання.","example":"Haben Sie einen schönen Tag!","exampleTranslation":"Гарного вам дня!","explanation":"Для Sie форма haben збігається з інфінітивом: Haben Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_3},
  {"id":"imperativ-sie-werden-gesund","targetId":"imperativ-sie-werden","type":"cloze","word":"Werden Sie","translation":"Одужуйте швидше!","promptText":"___ bald wieder gesund!","support":"Побажання хворому.","example":"Werden Sie bald wieder gesund!","exampleTranslation":"Одужуйте швидше!","explanation":"Для Sie форма werden збігається з інфінітивом: Werden Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_4},
  {"id":"imperativ-sie-werden-boese","targetId":"imperativ-sie-werden","type":"cloze","word":"Werden Sie","translation":"Не сердьтеся, будь ласка!","promptText":"___ bitte nicht böse!","support":"Прохання заспокоїтися.","example":"Werden Sie bitte nicht böse!","exampleTranslation":"Не сердьтеся, будь ласка!","explanation":"Для Sie форма werden збігається з інфінітивом: Werden Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_4},
  {"id":"imperativ-sie-werden-laut","targetId":"imperativ-sie-werden","type":"cloze","word":"Werden Sie","translation":"Не шуміть, будь ласка!","promptText":"___ bitte nicht so laut!","support":"Прохання в коридорі.","example":"Werden Sie bitte nicht so laut!","exampleTranslation":"Не шуміть, будь ласка!","explanation":"Для Sie форма werden збігається з інфінітивом: Werden Sie.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_4},
  {"id":"imperativ-sie-setzen-sich","targetId":"imperativ-sie-setzen","type":"cloze","word":"Setzen Sie","translation":"Сідайте, будь ласка!","promptText":"___ sich bitte!","support":"Ввічливе запрошення сісти.","example":"Setzen Sie sich bitte!","exampleTranslation":"Сідайте, будь ласка!","explanation":"Для Sie беремо інфінітив setzen, а sich стоїть після Sie: Setzen Sie sich — ввічливе запрошення сісти.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_5},
  {"id":"imperativ-sie-setzen-klein","targetId":"imperativ-sie-setzen","type":"cloze","word":"Setzen Sie","translation":"Пані Кляйн, сідайте, будь ласка, біля вікна!","promptText":"Frau Klein, ___ sich bitte ans Fenster!","support":"Запрошення сісти одній людині на Sie.","example":"Frau Klein, Setzen Sie sich bitte ans Fenster!","exampleTranslation":"Пані Кляйн, сідайте, будь ласка, біля вікна!","explanation":"Для Sie беремо інфінітив setzen, а sich стоїть після Sie: Setzen Sie sich — ввічливе запрошення сісти.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_5},
  {"id":"imperativ-sie-setzen-gast","targetId":"imperativ-sie-setzen","type":"cloze","word":"Setzen Sie","translation":"Добрий день, сідайте, будь ласка, тут!","promptText":"Guten Tag, ___ sich bitte hier drüben!","support":"Запрошення гостя сісти.","example":"Guten Tag, Setzen Sie sich bitte hier drüben!","exampleTranslation":"Добрий день, сідайте, будь ласка, тут!","explanation":"Для Sie беремо інфінітив setzen, а sich стоїть після Sie: Setzen Sie sich — ввічливе запрошення сісти.","category":"IMPERATIV · SIE · FORMEN","practiceVariants":false,"response":shared_5},
  {"id":"imperativ-sie-directions-geradeaus","targetId":"imperativ-sie-situation-directions","type":"cloze","word":"Gehen Sie","translation":"Вибачте, де вокзал? Ідіть тут прямо.","promptText":"Entschuldigung, wo ist der Bahnhof? ___ hier geradeaus.","support":"Ввічливо покажіть дорогу незнайомцю.","example":"Entschuldigung, wo ist der Bahnhof? Gehen Sie hier geradeaus.","exampleTranslation":"Вибачте, де вокзал? Ідіть тут прямо.","explanation":"Для Sie беремо інфінітив gehen: Gehen Sie — ввічлива вказівка дороги.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"imperativ-sie-directions-links","targetId":"imperativ-sie-situation-directions","type":"cloze","word":"Gehen Sie","translation":"Де аптека? Ідіть до перехрестя і потім ліворуч.","promptText":"Wo ist die Apotheke? ___ bis zur Kreuzung und dann links.","support":"Вказівка на вулиці.","example":"Wo ist die Apotheke? Gehen Sie bis zur Kreuzung und dann links.","exampleTranslation":"Де аптека? Ідіть до перехрестя і потім ліворуч.","explanation":"Для Sie беремо інфінітив gehen: Gehen Sie — ввічлива вказівка дороги.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"imperativ-sie-directions-minuten","targetId":"imperativ-sie-situation-directions","type":"cloze","word":"Gehen Sie","translation":"Де банк? Ідіть дві хвилини до світлофора.","promptText":"Wo ist die Bank? ___ zwei Minuten bis zur Ampel.","support":"Вказівка на вулиці.","example":"Wo ist die Bank? Gehen Sie zwei Minuten bis zur Ampel.","exampleTranslation":"Де банк? Ідіть дві хвилини до світлофора.","explanation":"Для Sie беремо інфінітив gehen: Gehen Sie — ввічлива вказівка дороги.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_6},
  {"id":"imperativ-sie-doctor-mund","targetId":"imperativ-sie-situation-doctor","type":"cloze","word":"Machen Sie","translation":"Добрий день, пане Беккер. Відкрийте, будь ласка, рот.","promptText":"Guten Tag, Herr Becker. ___ bitte den Mund auf.","support":"Вказівка лікаря на прийомі.","example":"Guten Tag, Herr Becker. Machen Sie bitte den Mund auf.","exampleTranslation":"Добрий день, пане Беккер. Відкрийте, будь ласка, рот.","explanation":"Для Sie беремо інфінітив machen: Machen Sie — вказівка лікаря на прийомі.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-sie-doctor-oberkoerper","targetId":"imperativ-sie-situation-doctor","type":"cloze","word":"Machen Sie","translation":"Починаємо огляд. Оголіть, будь ласка, верхню частину тіла.","promptText":"Die Untersuchung beginnt jetzt. ___ bitte den Oberkörper frei.","support":"Вказівка перед оглядом.","example":"Die Untersuchung beginnt jetzt. Machen Sie bitte den Oberkörper frei.","exampleTranslation":"Починаємо огляд. Оголіть, будь ласка, верхню частину тіла.","explanation":"Для Sie беремо інфінітив machen: Machen Sie — вказівка лікаря на прийомі.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-sie-doctor-tuer","targetId":"imperativ-sie-situation-doctor","type":"cloze","word":"Machen Sie","translation":"Доброго ранку, пані Кляйн. Зачиніть, будь ласка, двері, тут протяг.","promptText":"Guten Morgen, Frau Klein. ___ bitte die Tür zu, es zieht.","support":"Вказівка в кабінеті.","example":"Guten Morgen, Frau Klein. Machen Sie bitte die Tür zu, es zieht.","exampleTranslation":"Доброго ранку, пані Кляйн. Зачиніть, будь ласка, двері, тут протяг.","explanation":"Для Sie беремо інфінітив machen: Machen Sie — вказівка лікаря на прийомі.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-sie-shop-anprobe","targetId":"imperativ-sie-situation-shop","type":"cloze","word":"Probieren Sie","translation":"Примірочна ззаду. Примірте, будь ласка, штани.","promptText":"Die Umkleide ist dort hinten. ___ die Hose bitte an.","support":"Вказівка продавця в магазині.","example":"Die Umkleide ist dort hinten. Probieren Sie die Hose bitte an.","exampleTranslation":"Примірочна ззаду. Примірте, будь ласка, штани.","explanation":"Для Sie беремо інфінітив probieren: Probieren Sie — ввічлива порада продавця.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_8},
  {"id":"imperativ-sie-shop-kleid","targetId":"imperativ-sie-situation-shop","type":"cloze","word":"Probieren Sie","translation":"Сукня гарна. Примірте її ж.","promptText":"Das Kleid ist schön. ___ es doch an.","support":"Порада продавця.","example":"Das Kleid ist schön. Probieren Sie es doch an.","exampleTranslation":"Сукня гарна. Примірте її ж.","explanation":"Для Sie беремо інфінітив probieren: Probieren Sie — ввічлива порада продавця.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_8},
  {"id":"imperativ-sie-shop-schuhe","targetId":"imperativ-sie-situation-shop","type":"cloze","word":"Probieren Sie","translation":"Ваш розмір 42. Примірте, будь ласка, взуття.","promptText":"Ihre Größe ist 42. ___ bitte die Schuhe an.","support":"Вказівка продавця.","example":"Ihre Größe ist 42. Probieren Sie bitte die Schuhe an.","exampleTranslation":"Ваш розмір 42. Примірте, будь ласка, взуття.","explanation":"Для Sie беремо інфінітив probieren: Probieren Sie — ввічлива порада продавця.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_8},
  {"id":"imperativ-sie-hotel-pass","targetId":"imperativ-sie-situation-hotel","type":"cloze","word":"Zeigen Sie","translation":"Добрий вечір. Покажіть мені, будь ласка, ваш паспорт.","promptText":"Guten Abend. ___ mir bitte Ihren Pass.","support":"Адміністратор готелю звертається до гостя.","example":"Guten Abend. Zeigen Sie mir bitte Ihren Pass.","exampleTranslation":"Добрий вечір. Покажіть мені, будь ласка, ваш паспорт.","explanation":"Для Sie беремо інфінітив zeigen: Zeigen Sie — прохання до персоналу готелю.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_9},
  {"id":"imperativ-sie-hotel-plan","targetId":"imperativ-sie-situation-hotel","type":"cloze","word":"Zeigen Sie","translation":"Я не можу знайти ресторан. Покажіть мені, будь ласка, це місце на плані.","promptText":"Ich finde das Restaurant nicht. ___ mir bitte die Stelle auf dem Plan.","support":"Гість просить допомоги персоналу.","example":"Ich finde das Restaurant nicht. Zeigen Sie mir bitte die Stelle auf dem Plan.","exampleTranslation":"Я не можу знайти ресторан. Покажіть мені, будь ласка, це місце на плані.","explanation":"Для Sie беремо інфінітив zeigen: Zeigen Sie — прохання до персоналу готелю.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_9},
  {"id":"imperativ-sie-hotel-weg","targetId":"imperativ-sie-situation-hotel","type":"cloze","word":"Zeigen Sie","translation":"Я не знаю, де ліфт. Покажіть мені, будь ласка, дорогу.","promptText":"Ich weiß nicht, wo der Fahrstuhl ist. ___ mir bitte den Weg.","support":"Гість просить допомоги персоналу.","example":"Ich weiß nicht, wo der Fahrstuhl ist. Zeigen Sie mir bitte den Weg.","exampleTranslation":"Я не знаю, де ліфт. Покажіть мені, будь ласка, дорогу.","explanation":"Для Sie беремо інфінітив zeigen: Zeigen Sie — прохання до персоналу готелю.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_9},
  {"id":"imperativ-sie-office-formular","targetId":"imperativ-sie-situation-office","type":"cloze","word":"Füllen Sie","translation":"Формуляр лежить там. Заповніть його, будь ласка.","promptText":"Das Formular liegt dort. ___ es bitte aus.","support":"Вказівка в офісі.","example":"Das Formular liegt dort. Füllen Sie es bitte aus.","exampleTranslation":"Формуляр лежить там. Заповніть його, будь ласка.","explanation":"Для Sie беремо інфінітив füllen: Füllen Sie — вказівка заповнити документ; aus стоїть у кінці.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_10},
  {"id":"imperativ-sie-office-felder","targetId":"imperativ-sie-situation-office","type":"cloze","word":"Füllen Sie","translation":"Реєстрація онлайн. Заповніть, будь ласка, усі поля.","promptText":"Die Anmeldung ist online. ___ bitte alle Felder aus.","support":"Вказівка на сайті або в офісі.","example":"Die Anmeldung ist online. Füllen Sie bitte alle Felder aus.","exampleTranslation":"Реєстрація онлайн. Заповніть, будь ласка, усі поля.","explanation":"Для Sie беремо інфінітив füllen: Füllen Sie — вказівка заповнити документ; aus стоїть у кінці.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_10},
  {"id":"imperativ-sie-office-daten","targetId":"imperativ-sie-situation-office","type":"cloze","word":"Füllen Sie","translation":"Мені потрібні ваші дані. Заповніть, будь ласка, реєстраційний формуляр.","promptText":"Ich brauche Ihre Daten. ___ bitte das Anmeldeformular aus.","support":"Вказівка адміністратора.","example":"Ich brauche Ihre Daten. Füllen Sie bitte das Anmeldeformular aus.","exampleTranslation":"Мені потрібні ваші дані. Заповніть, будь ласка, реєстраційний формуляр.","explanation":"Для Sie беремо інфінітив füllen: Füllen Sie — вказівка заповнити документ; aus стоїть у кінці.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_10},
  {"id":"imperativ-sie-class-aufgabe","targetId":"imperativ-sie-situation-class","type":"cloze","word":"Machen Sie","translation":"Завдання просте. Виконайте, будь ласка, це завдання!","promptText":"Die Aufgabe ist einfach. ___ diese Aufgabe bitte!","support":"Вказівка вчителя в класі.","example":"Die Aufgabe ist einfach. Machen Sie diese Aufgabe bitte!","exampleTranslation":"Завдання просте. Виконайте, будь ласка, це завдання!","explanation":"Для Sie беремо інфінітив machen: Machen Sie — вказівка вчителя в класі.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-sie-class-uebung","targetId":"imperativ-sie-situation-class","type":"cloze","word":"Machen Sie","translation":"Вправа вийшла не дуже. Виконайте, будь ласка, її ще раз!","promptText":"Die Übung war nicht gut. ___ die Übung bitte noch einmal!","support":"Вказівка вчителя в класі.","example":"Die Übung war nicht gut. Machen Sie die Übung bitte noch einmal!","exampleTranslation":"Вправа вийшла не дуже. Виконайте, будь ласка, її ще раз!","explanation":"Для Sie беремо інфінітив machen: Machen Sie — вказівка вчителя в класі.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-sie-class-augen","targetId":"imperativ-sie-situation-class","type":"cloze","word":"Machen Sie","translation":"Музика починається. Заплющте, будь ласка, очі!","promptText":"Die Musik beginnt jetzt. ___ bitte die Augen zu!","support":"Вказівка вчителя перед вправою.","example":"Die Musik beginnt jetzt. Machen Sie bitte die Augen zu!","exampleTranslation":"Музика починається. Заплющте, будь ласка, очі!","explanation":"Для Sie беремо інфінітив machen: Machen Sie — вказівка вчителя в класі.","category":"IMPERATIV · SIE · GEBRAUCH","practiceVariants":false,"response":shared_7},
  {"id":"imperativ-sie-order-warten","targetId":"imperativ-sie-order-verb-first","type":"sentence-build","word":"Warten Sie bitte einen Moment.","translation":"Зачекайте, будь ласка, хвилинку.","promptText":"einen Moment / bitte / Warten Sie","support":"Зачекайте, будь ласка, хвилинку. Почни з «Warten Sie».","example":"Warten Sie bitte einen Moment.","exampleTranslation":"Зачекайте, будь ласка, хвилинку.","explanation":"Дієслово стоїть на першому місці, Sie одразу за ним, а bitte йде після дієслова.","structure":shared_12,"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Warten Sie bitte einen Moment."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-sprechen","targetId":"imperativ-sie-order-verb-first","type":"sentence-build","word":"Sprechen Sie bitte langsamer.","translation":"Говоріть, будь ласка, повільніше.","promptText":"langsamer / bitte / Sprechen Sie","support":"Говоріть, будь ласка, повільніше. Почни з «Sprechen Sie».","example":"Sprechen Sie bitte langsamer.","exampleTranslation":"Говоріть, будь ласка, повільніше.","explanation":"Дієслово стоїть на першому місці, Sie одразу за ним, а bitte йде після дієслова.","structure":[[{"role":"verb","text":"Sprechen Sie"},{"role":"middle","text":"bitte"},{"role":"end","text":"langsamer"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Sprechen Sie bitte langsamer."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-zeigen","targetId":"imperativ-sie-order-verb-first","type":"sentence-build","word":"Zeigen Sie bitte Ihren Pass.","translation":"Покажіть, будь ласка, ваш паспорт.","promptText":"Ihren Pass / bitte / Zeigen Sie","support":"Покажіть, будь ласка, ваш паспорт. Почни з «Zeigen Sie».","example":"Zeigen Sie bitte Ihren Pass.","exampleTranslation":"Покажіть, будь ласка, ваш паспорт.","explanation":"Дієслово стоїть на першому місці, Sie одразу за ним, а bitte йде після дієслова.","structure":[[{"role":"verb","text":"Zeigen Sie"},{"role":"middle","text":"bitte"},{"role":"end","text":"Ihren Pass"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Zeigen Sie bitte Ihren Pass."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-unterlagen","targetId":"imperativ-sie-order-object-place","type":"sentence-build","word":"Legen Sie die Unterlagen auf den Tisch.","translation":"Покладіть документи на стіл.","promptText":"auf den Tisch / die Unterlagen / Legen Sie","support":"Покладіть документи на стіл. Почни з «Legen Sie».","example":"Legen Sie die Unterlagen auf den Tisch.","exampleTranslation":"Покладіть документи на стіл.","explanation":"Після дієслова стоїть доповнення (Unterlagen, Straße, Treppe), а місце — наприкінці речення.","structure":[[{"role":"verb","text":"Legen Sie"},{"role":"middle","text":"die Unterlagen"},{"role":"end","text":"auf den Tisch"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Legen Sie die Unterlagen auf den Tisch."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-strasse","targetId":"imperativ-sie-order-object-place","type":"sentence-build","word":"Nehmen Sie die zweite Straße links.","translation":"Поверніть ліворуч на другій вулиці.","promptText":"links / die zweite Straße / Nehmen Sie","support":"Поверніть ліворуч на другій вулиці. Почни з «Nehmen Sie».","example":"Nehmen Sie die zweite Straße links.","exampleTranslation":"Поверніть ліворуч на другій вулиці.","explanation":"Після дієслова стоїть доповнення (Unterlagen, Straße, Treppe), а місце — наприкінці речення.","structure":[[{"role":"verb","text":"Nehmen Sie"},{"role":"middle","text":"die zweite Straße"},{"role":"end","text":"links"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Nehmen Sie die zweite Straße links."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-treppe","targetId":"imperativ-sie-order-object-place","type":"sentence-build","word":"Gehen Sie die Treppe hinauf.","translation":"Ідіть сходами нагору.","promptText":"hinauf / die Treppe / Gehen Sie","support":"Ідіть сходами нагору. Почни з «Gehen Sie».","example":"Gehen Sie die Treppe hinauf.","exampleTranslation":"Ідіть сходами нагору.","explanation":"Після дієслова стоїть доповнення (Unterlagen, Straße, Treppe), а місце — наприкінці речення.","structure":[[{"role":"verb","text":"Gehen Sie"},{"role":"middle","text":"die Treppe"},{"role":"end","text":"hinauf"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Gehen Sie die Treppe hinauf."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-doch-kommen","targetId":"imperativ-sie-order-doch","type":"sentence-build","word":"Kommen Sie doch herein.","translation":"Заходьте ж.","promptText":"herein / doch / Kommen Sie","support":"Заходьте ж. Почни з «Kommen Sie».","example":"Kommen Sie doch herein.","exampleTranslation":"Заходьте ж.","explanation":"Doch стоїть після дієслова й робить вказівку м’якшою; доповнення йде за doch.","structure":[[{"role":"verb","text":"Kommen Sie"},{"role":"middle","text":"doch"},{"role":"end","text":"herein"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Kommen Sie doch herein."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-doch-tee","targetId":"imperativ-sie-order-doch","type":"sentence-build","word":"Trinken Sie doch noch einen Tee.","translation":"Вип’єте ж ще чаю.","promptText":"noch einen Tee / doch / Trinken Sie","support":"Вип’єте ж ще чаю. Почни з «Trinken Sie».","example":"Trinken Sie doch noch einen Tee.","exampleTranslation":"Вип’єте ж ще чаю.","explanation":"Doch стоїть після дієслова й робить вказівку м’якшою; доповнення йде за doch.","structure":[[{"role":"verb","text":"Trinken Sie"},{"role":"middle","text":"doch"},{"role":"end","text":"noch einen Tee"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Trinken Sie doch noch einen Tee."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-doch-kuchen","targetId":"imperativ-sie-order-doch","type":"sentence-build","word":"Probieren Sie doch den Kuchen.","translation":"Спробуйте ж торт.","promptText":"den Kuchen / doch / Probieren Sie","support":"Спробуйте ж торт. Почни з «Probieren Sie».","example":"Probieren Sie doch den Kuchen.","exampleTranslation":"Спробуйте ж торт.","explanation":"Doch стоїть після дієслова й робить вказівку м’якшою; доповнення йде за doch.","structure":[[{"role":"verb","text":"Probieren Sie"},{"role":"middle","text":"doch"},{"role":"end","text":"den Kuchen"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Probieren Sie doch den Kuchen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-bitte-warten","targetId":"imperativ-sie-order-bitte","type":"sentence-build","word":"Bitte warten Sie einen Moment.","translation":"Зачекайте, будь ласка, хвилинку.","promptText":"einen Moment / warten Sie / Bitte","support":"Зачекайте, будь ласка, хвилинку. Почни з «Bitte».","example":"Bitte warten Sie einen Moment.","exampleTranslation":"Зачекайте, будь ласка, хвилинку.","explanation":"Bitte стоїть перед дієсловом, тому дієслово йде другим: Bitte warten Sie hier.","structure":[[{"role":"first","text":"Bitte"},{"role":"verb","text":"warten Sie"},{"role":"end","text":"einen Moment"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Bitte warten Sie einen Moment."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-bitte-kommen","targetId":"imperativ-sie-order-bitte","type":"sentence-build","word":"Bitte kommen Sie morgen pünktlich.","translation":"Будь ласка, приходьте завтра вчасно.","promptText":"pünktlich / morgen / kommen Sie / Bitte","support":"Будь ласка, приходьте завтра вчасно. Почни з «Bitte».","example":"Bitte kommen Sie morgen pünktlich.","exampleTranslation":"Будь ласка, приходьте завтра вчасно.","explanation":"Bitte стоїть перед дієсловом, тому дієслово йде другим: Bitte warten Sie hier.","structure":[[{"role":"first","text":"Bitte"},{"role":"verb","text":"kommen Sie"},{"role":"middle","text":"morgen"},{"role":"end","text":"pünktlich"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Bitte kommen Sie morgen pünktlich."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-bitte-bleiben","targetId":"imperativ-sie-order-bitte","type":"sentence-build","word":"Bitte bleiben Sie hier.","translation":"Залишайтеся тут, будь ласка.","promptText":"hier / bleiben Sie / Bitte","support":"Залишайтеся тут, будь ласка. Почни з «Bitte».","example":"Bitte bleiben Sie hier.","exampleTranslation":"Залишайтеся тут, будь ласка.","explanation":"Bitte стоїть перед дієсловом, тому дієслово йде другим: Bitte warten Sie hier.","structure":[[{"role":"first","text":"Bitte"},{"role":"verb","text":"bleiben Sie"},{"role":"end","text":"hier"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Bitte bleiben Sie hier."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-nicht-parken","targetId":"imperativ-sie-order-nicht","type":"sentence-build","word":"Parken Sie hier nicht.","translation":"Тут не паркуйтеся.","promptText":"nicht / hier / Parken Sie","support":"Тут не паркуйтеся. Почни з «Parken Sie».","example":"Parken Sie hier nicht.","exampleTranslation":"Тут не паркуйтеся.","explanation":"Nicht стоїть перед тим, що заперечується (nicht so laut), або наприкінці речення (hier nicht).","structure":[[{"role":"verb","text":"Parken Sie"},{"role":"middle","text":"hier"},{"role":"end","text":"nicht"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Parken Sie hier nicht."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-nicht-laut","targetId":"imperativ-sie-order-nicht","type":"sentence-build","word":"Sprechen Sie nicht so laut.","translation":"Не говоріть так голосно.","promptText":"so laut / nicht / Sprechen Sie","support":"Не говоріть так голосно. Почни з «Sprechen Sie».","example":"Sprechen Sie nicht so laut.","exampleTranslation":"Не говоріть так голосно.","explanation":"Nicht стоїть перед тим, що заперечується (nicht so laut), або наприкінці речення (hier nicht).","structure":[[{"role":"verb","text":"Sprechen Sie"},{"role":"middle","text":"nicht"},{"role":"end","text":"so laut"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Sprechen Sie nicht so laut."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-nicht-rauchen","targetId":"imperativ-sie-order-nicht","type":"sentence-build","word":"Rauchen Sie hier nicht.","translation":"Тут не куріть.","promptText":"nicht / hier / Rauchen Sie","support":"Тут не куріть. Почни з «Rauchen Sie».","example":"Rauchen Sie hier nicht.","exampleTranslation":"Тут не куріть.","explanation":"Nicht стоїть перед тим, що заперечується (nicht so laut), або наприкінці речення (hier nicht).","structure":[[{"role":"verb","text":"Rauchen Sie"},{"role":"middle","text":"hier"},{"role":"end","text":"nicht"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Rauchen Sie hier nicht."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-licht","targetId":"imperativ-sie-order-separable","type":"sentence-build","word":"Schalten Sie bitte das Licht aus.","translation":"Вимкніть, будь ласка, світло.","promptText":"aus / bitte das Licht / Schalten Sie","support":"Вимкніть, будь ласка, світло. Почни з «Schalten Sie».","example":"Schalten Sie bitte das Licht aus.","exampleTranslation":"Вимкніть, будь ласка, світло.","explanation":"Відокремлюваний префікс (aus, ein) стоїть наприкінці речення, а дієслово — на першому місці.","structure":[[{"role":"verb","text":"Schalten Sie"},{"role":"middle","text":"bitte das Licht"},{"role":"end","text":"aus"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Schalten Sie bitte das Licht aus."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-name","targetId":"imperativ-sie-order-separable","type":"sentence-build","word":"Tragen Sie bitte Ihren Namen ein.","translation":"Запишіть, будь ласка, своє ім’я.","promptText":"ein / bitte Ihren Namen / Tragen Sie","support":"Запишіть, будь ласка, своє ім’я. Почни з «Tragen Sie».","example":"Tragen Sie bitte Ihren Namen ein.","exampleTranslation":"Запишіть, будь ласка, своє ім’я.","explanation":"Відокремлюваний префікс (aus, ein) стоїть наприкінці речення, а дієслово — на першому місці.","structure":[[{"role":"verb","text":"Tragen Sie"},{"role":"middle","text":"bitte Ihren Namen"},{"role":"end","text":"ein"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Tragen Sie bitte Ihren Namen ein."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-tisch","targetId":"imperativ-sie-order-separable","type":"sentence-build","word":"Räumen Sie bitte Ihren Tisch auf.","translation":"Приберіть, будь ласка, свій стіл.","promptText":"auf / bitte Ihren Tisch / Räumen Sie","support":"Приберіть, будь ласка, свій стіл. Почни з «Räumen Sie».","example":"Räumen Sie bitte Ihren Tisch auf.","exampleTranslation":"Приберіть, будь ласка, свій стіл.","explanation":"Відокремлюваний префікс (aus, ein) стоїть наприкінці речення, а дієслово — на першому місці.","structure":[[{"role":"verb","text":"Räumen Sie"},{"role":"middle","text":"bitte Ihren Tisch"},{"role":"end","text":"auf"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Räumen Sie bitte Ihren Tisch auf."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-kugelschreiber","targetId":"imperativ-sie-order-pronoun","type":"sentence-build","word":"Geben Sie mir den Kugelschreiber bitte.","translation":"Дайте мені, будь ласка, ручку.","promptText":"bitte / mir den Kugelschreiber / Geben Sie","support":"Дайте мені, будь ласка, ручку. Почни з «Geben Sie».","example":"Geben Sie mir den Kugelschreiber bitte.","exampleTranslation":"Дайте мені, будь ласка, ручку.","explanation":"Після дієслова стоїть займенник у давальному відмінку (mir), а потім іменник у знахідному: mir den Kugelschreiber.","structure":[[{"role":"verb","text":"Geben Sie"},{"role":"middle","text":"mir den Kugelschreiber"},{"role":"end","text":"bitte"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Geben Sie mir den Kugelschreiber bitte."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-erklaeren","targetId":"imperativ-sie-order-pronoun","type":"sentence-build","word":"Erklären Sie mir bitte das Wort.","translation":"Поясніть мені, будь ласка, це слово.","promptText":"mir bitte das Wort / Erklären Sie","support":"Поясніть мені, будь ласка, це слово. Почни з «Erklären Sie».","example":"Erklären Sie mir bitte das Wort.","exampleTranslation":"Поясніть мені, будь ласка, це слово.","explanation":"Після дієслова стоїть займенник у давальному відмінку (mir), а потім іменник у знахідному: mir den Kugelschreiber.","structure":[[{"role":"verb","text":"Erklären Sie"},{"role":"middle","text":"mir bitte das Wort"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Erklären Sie mir bitte das Wort."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"imperativ-sie-order-adresse","targetId":"imperativ-sie-order-pronoun","type":"sentence-build","word":"Schreiben Sie mir bitte Ihre Adresse.","translation":"Напишіть мені, будь ласка, свою адресу.","promptText":"mir bitte Ihre Adresse / Schreiben Sie","support":"Напишіть мені, будь ласка, свою адресу. Почни з «Schreiben Sie».","example":"Schreiben Sie mir bitte Ihre Adresse.","exampleTranslation":"Напишіть мені, будь ласка, свою адресу.","explanation":"Після дієслова стоїть займенник у давальному відмінку (mir), а потім іменник у знахідному: mir den Kugelschreiber.","structure":[[{"role":"verb","text":"Schreiben Sie"},{"role":"middle","text":"mir bitte Ihre Adresse"}]],"category":"IMPERATIV · SATZBAU","practiceVariants":false,"response":{"mode":"text","scope":"sentence","accepted":["Schreiben Sie mir bitte Ihre Adresse."],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Імператив: Sie",
  "label": "Імператив: Sie",
  "badge": "Sie",
  "tip": "Для ввічливого звернення на Sie беріть інфінітив і ставте Sie після нього: Warten Sie.",
  "guide": {
    "title": "Imperativ для Sie",
    "intro": "Imperativ — форма вказівки, прохання або наказу. Для ввічливого звернення на Sie форма майже завжди збігається з інфінітивом, після якого стоїть Sie.",
    "rules": [
      {
        "title": "Sie-форма = інфінітив + Sie",
        "detail": "Беріть інфінітив дієслова й ставте Sie після нього. Для Sie голосний не змінюється.",
        "table": {
          "columns": [
            {
              "label": "Imperativ Sie"
            }
          ],
          "rows": [
            {
              "label": "warten",
              "cells": [
                "Warten Sie"
              ]
            },
            {
              "label": "nehmen",
              "cells": [
                "Nehmen Sie"
              ]
            },
            {
              "label": "sein",
              "cells": [
                "Seien Sie"
              ]
            },
            {
              "label": "haben",
              "cells": [
                "Haben Sie"
              ]
            },
            {
              "label": "werden",
              "cells": [
                "Werden Sie"
              ]
            }
          ],
          "highlights": [
            {
              "row": 2,
              "column": 0
            }
          ],
          "note": "Sein — єдиний виняток: Seien Sie."
        }
      },
      {
        "title": "Голосний не змінюється",
        "detail": "У du nehmen стає nimm, але для Sie голосний лишається: Nehmen Sie, а не nimm. Так само sehen → Sehen Sie.",
        "formula": "nehmen → Nehmen Sie (не nimm)"
      },
      {
        "title": "Haben і werden у вказівці",
        "detail": "Haben і werden мають ту саму форму, що й інфінітив. У ввічливому звертанні це звучить так: Werden Sie bald wieder gesund! — «Одужуйте швидше!»",
        "formula": "haben → Haben Sie · werden → Werden Sie"
      },
      {
        "title": "Ввічливі вказівки в ситуаціях",
        "detail": "Sie-форма природна в магазині, у лікаря, у готелі й на вулиці: Probieren Sie es an. Machen Sie bitte den Mund auf. Gehen Sie geradeaus."
      },
      {
        "title": "Дієслово на першому місці",
        "detail": "У вказівці дієслово стоїть першим, а Sie — одразу за ним. Bitte може стояти перед дієсловом або після нього, у такому разі дієслово йде другим.",
        "formula": "Warten Sie bitte einen Moment.",
        "visual": {
          "structure": shared_12
        }
      },
      {
        "title": "Doch, nicht і відокремлюваний префікс",
        "detail": "Doch після дієслова робить вказівку м’якшою. Nicht стоїть перед запереченим словом або наприкінці речення. Префікс відокремлюваного дієслова (aus, ein) стоїть наприкінці.",
        "formula": "Kommen Sie doch herein. · Sprechen Sie nicht so laut. · Schalten Sie das Licht aus."
      }
    ]
  },
  "id": "imperativ-sie",
  "catalog": {"title":"Імператив: Sie","germanTitle":"Der Imperativ: Sie-Form","outcome":"Утворювати ввічливу вказівку на Sie: Warten Sie, Nehmen Sie, Seien Sie, і ставити дієслово на перше місце.","className":"Граматика","level":"A1"},
  cards,
  stages: [
    {
      "id": "imperativ-sie-forms-learn",
      "title": "Форми Sie",
      "objective": "Прочитайте, як Sie-форма збігається з інфінітивом і як виглядають sein, haben і werden.",
      "mode": "learn",
      "chapter": "Форми Sie",
      "phase": "Вивчення",
      "progressId": "imperativ-sie-forms-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-sie-warten-moment",
        "imperativ-sie-warten-arzt",
        "imperativ-sie-warten-kasse",
        "imperativ-sie-nehmen-platz",
        "imperativ-sie-nehmen-bus",
        "imperativ-sie-nehmen-tabletten",
        "imperativ-sie-sein-puenktlich",
        "imperativ-sie-sein-vorsichtig",
        "imperativ-sie-sein-ehrlich",
        "imperativ-sie-haben-geduld",
        "imperativ-sie-haben-angst",
        "imperativ-sie-haben-tag",
        "imperativ-sie-werden-gesund",
        "imperativ-sie-werden-boese",
        "imperativ-sie-werden-laut",
        "imperativ-sie-setzen-sich",
        "imperativ-sie-setzen-klein",
        "imperativ-sie-setzen-gast"
      ]),
    },
    {
      "id": "imperativ-sie-forms-practice",
      "title": "Практика форм Sie",
      "objective": "Введіть Sie-форму дієслова за контекстом.",
      "mode": "input",
      "chapter": "Форми Sie",
      "phase": "Практика",
      "progressId": "imperativ-sie-forms-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-sie-warten-moment",
        "imperativ-sie-warten-arzt",
        "imperativ-sie-warten-kasse",
        "imperativ-sie-nehmen-platz",
        "imperativ-sie-nehmen-bus",
        "imperativ-sie-nehmen-tabletten",
        "imperativ-sie-sein-puenktlich",
        "imperativ-sie-sein-vorsichtig",
        "imperativ-sie-sein-ehrlich",
        "imperativ-sie-haben-geduld",
        "imperativ-sie-haben-angst",
        "imperativ-sie-haben-tag",
        "imperativ-sie-werden-gesund",
        "imperativ-sie-werden-boese",
        "imperativ-sie-werden-laut",
        "imperativ-sie-setzen-sich",
        "imperativ-sie-setzen-klein",
        "imperativ-sie-setzen-gast"
      ]),
    },
    {
      "id": "imperativ-sie-situations-learn",
      "title": "Вказівки в ситуаціях",
      "objective": "Прочитайте ввічливі вказівки в магазині, у лікаря, готелі та офісі.",
      "mode": "learn",
      "chapter": "Вказівки в ситуаціях",
      "phase": "Вивчення",
      "progressId": "imperativ-sie-situations-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-sie-directions-geradeaus",
        "imperativ-sie-directions-links",
        "imperativ-sie-directions-minuten",
        "imperativ-sie-doctor-mund",
        "imperativ-sie-doctor-oberkoerper",
        "imperativ-sie-doctor-tuer",
        "imperativ-sie-shop-anprobe",
        "imperativ-sie-shop-kleid",
        "imperativ-sie-shop-schuhe",
        "imperativ-sie-hotel-pass",
        "imperativ-sie-hotel-plan",
        "imperativ-sie-hotel-weg",
        "imperativ-sie-office-formular",
        "imperativ-sie-office-felder",
        "imperativ-sie-office-daten",
        "imperativ-sie-class-aufgabe",
        "imperativ-sie-class-uebung",
        "imperativ-sie-class-augen"
      ]),
    },
    {
      "id": "imperativ-sie-situations-practice",
      "title": "Практика вказівок",
      "objective": "Доповніть вказівку за ситуацією.",
      "mode": "input",
      "chapter": "Вказівки в ситуаціях",
      "phase": "Практика",
      "progressId": "imperativ-sie-situations-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-sie-directions-geradeaus",
        "imperativ-sie-directions-links",
        "imperativ-sie-directions-minuten",
        "imperativ-sie-doctor-mund",
        "imperativ-sie-doctor-oberkoerper",
        "imperativ-sie-doctor-tuer",
        "imperativ-sie-shop-anprobe",
        "imperativ-sie-shop-kleid",
        "imperativ-sie-shop-schuhe",
        "imperativ-sie-hotel-pass",
        "imperativ-sie-hotel-plan",
        "imperativ-sie-hotel-weg",
        "imperativ-sie-office-formular",
        "imperativ-sie-office-felder",
        "imperativ-sie-office-daten",
        "imperativ-sie-class-aufgabe",
        "imperativ-sie-class-uebung",
        "imperativ-sie-class-augen"
      ]),
    },
    {
      "id": "imperativ-sie-order-learn",
      "title": "Порядок слів в Imperativ Sie",
      "objective": "Порівняйте дієслово на першому місці з bitte, doch, nicht і відокремлюваним префіксом.",
      "mode": "learn",
      "chapter": "Порядок слів",
      "phase": "Вивчення",
      "progressId": "imperativ-sie-order-learn",
      cards: selectCards(cardsByKey, [
        "imperativ-sie-order-warten",
        "imperativ-sie-order-sprechen",
        "imperativ-sie-order-zeigen",
        "imperativ-sie-order-unterlagen",
        "imperativ-sie-order-strasse",
        "imperativ-sie-order-treppe",
        "imperativ-sie-order-doch-kommen",
        "imperativ-sie-order-doch-tee",
        "imperativ-sie-order-doch-kuchen",
        "imperativ-sie-order-bitte-warten",
        "imperativ-sie-order-bitte-kommen",
        "imperativ-sie-order-bitte-bleiben",
        "imperativ-sie-order-nicht-parken",
        "imperativ-sie-order-nicht-laut",
        "imperativ-sie-order-nicht-rauchen",
        "imperativ-sie-order-licht",
        "imperativ-sie-order-name",
        "imperativ-sie-order-tisch",
        "imperativ-sie-order-kugelschreiber",
        "imperativ-sie-order-erklaeren",
        "imperativ-sie-order-adresse"
      ]),
    },
    {
      "id": "imperativ-sie-order-practice",
      "title": "Речення з Imperativ Sie",
      "objective": "Складіть речення з фрагментів, починаючи з указаного слова.",
      "mode": "input",
      "chapter": "Порядок слів",
      "phase": "Практика",
      "progressId": "imperativ-sie-order-practice",
      cards: selectCards(cardsByKey, [
        "imperativ-sie-order-warten",
        "imperativ-sie-order-sprechen",
        "imperativ-sie-order-zeigen",
        "imperativ-sie-order-unterlagen",
        "imperativ-sie-order-strasse",
        "imperativ-sie-order-treppe",
        "imperativ-sie-order-doch-kommen",
        "imperativ-sie-order-doch-tee",
        "imperativ-sie-order-doch-kuchen",
        "imperativ-sie-order-bitte-warten",
        "imperativ-sie-order-bitte-kommen",
        "imperativ-sie-order-bitte-bleiben",
        "imperativ-sie-order-nicht-parken",
        "imperativ-sie-order-nicht-laut",
        "imperativ-sie-order-nicht-rauchen",
        "imperativ-sie-order-licht",
        "imperativ-sie-order-name",
        "imperativ-sie-order-tisch",
        "imperativ-sie-order-kugelschreiber",
        "imperativ-sie-order-erklaeren",
        "imperativ-sie-order-adresse"
      ]),
    },
  ],
};
