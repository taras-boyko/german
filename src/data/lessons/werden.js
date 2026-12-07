import { selectCards } from "../shared.js";

const shared_0 = [{"label":"ich"},{"label":"du"},{"label":"er/sie/es"},{"label":"wir"},{"label":"ihr"},{"label":"sie/Sie"}];
const shared_1 = [{"stem":"werd","ending":"e"},{"stem":"wir","ending":"st","vowel":{"start":1,"end":2}},{"stem":"wird","ending":"","vowel":{"start":1,"end":2}},{"stem":"werd","ending":"en"},{"stem":"werd","ending":"et"},{"stem":"werd","ending":"en"}];
const shared_2 = {"label":"Präs.","title":"Präsens","cells":shared_1};
const shared_3 = [shared_2];
const shared_4 = {"title":"werden · e → i","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":0}};
const shared_5 = {"title":"werden · e → i","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":1}};
const shared_6 = {"title":"werden · e → i","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":2}};
const shared_7 = {"title":"werden · e → i","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":3}};
const shared_8 = {"title":"werden · e → i","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":4}};
const shared_9 = {"title":"werden · e → i","forms":true,"columns":shared_0,"rows":shared_3,"active":{"row":0,"column":5}};
const shared_10 = {"mode":"text","scope":"word","accepted":["werde"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = {"mode":"text","scope":"word","accepted":["wirst"],"caseSensitive":false,"punctuationSensitive":false};
const shared_12 = {"mode":"text","scope":"word","accepted":["wird"],"caseSensitive":false,"punctuationSensitive":false};
const shared_13 = {"mode":"text","scope":"word","accepted":["werden"],"caseSensitive":false,"punctuationSensitive":false};
const shared_14 = {"mode":"text","scope":"word","accepted":["werdet"],"caseSensitive":false,"punctuationSensitive":false};

const cards = [
  {"id":"werden-ich-recall","targetId":"werden-ich","type":"recall","word":"ich werde","translation":"я стаю / буду","category":"VERB · WERDEN","example":"Ich werde Lehrer.","exampleTranslation":"Я стаю вчителем.","explanation":"ich werde — форма werden: я стаю / буду.","response":{"mode":"text","scope":"phrase","accepted":["ich werde"],"caseSensitive":false,"punctuationSensitive":false},"answerParts":{"stem":"werd","ending":"e"},"paradigm":shared_4},
  {"id":"werden-du-recall","targetId":"werden-du","type":"recall","word":"du wirst","translation":"ти стаєш","category":"VERB · WERDEN","example":"Du wirst bald müde.","exampleTranslation":"Ти скоро втомишся.","explanation":"du wirst — форма werden: ти стаєш.","response":{"mode":"text","scope":"phrase","accepted":["du wirst"],"caseSensitive":false,"punctuationSensitive":false},"answerParts":{"stem":"wir","ending":"st","vowel":{"start":1,"end":2}},"paradigm":shared_5},
  {"id":"werden-er-recall","targetId":"werden-er","type":"recall","word":"er / sie / es wird","translation":"він / вона / воно стає","category":"VERB · WERDEN","example":"Es wird kalt.","exampleTranslation":"Стає холодно.","explanation":"er / sie / es wird — форма werden: він / вона / воно стає.","response":{"mode":"text","scope":"phrase","accepted":["er wird","sie wird","es wird"],"caseSensitive":false,"punctuationSensitive":false},"answerParts":{"stem":"wird","ending":"","vowel":{"start":1,"end":2}},"paradigm":shared_6},
  {"id":"werden-wir-recall","targetId":"werden-wir","type":"recall","word":"wir werden","translation":"ми стаємо","category":"VERB · WERDEN","example":"Wir werden Eltern.","exampleTranslation":"Ми стаємо батьками.","explanation":"wir werden — форма werden: ми стаємо.","response":{"mode":"text","scope":"phrase","accepted":["wir werden"],"caseSensitive":false,"punctuationSensitive":false},"answerParts":{"stem":"werd","ending":"en"},"paradigm":shared_7},
  {"id":"werden-ihr-recall","targetId":"werden-ihr","type":"recall","word":"ihr werdet","translation":"ви стаєте","category":"VERB · WERDEN","example":"Ihr werdet schnell müde.","exampleTranslation":"Ви швидко стомлюєтеся.","explanation":"ihr werdet — форма werden: ви стаєте.","response":{"mode":"text","scope":"phrase","accepted":["ihr werdet"],"caseSensitive":false,"punctuationSensitive":false},"answerParts":{"stem":"werd","ending":"et"},"paradigm":shared_8},
  {"id":"werden-sie-recall","targetId":"werden-sie","type":"recall","word":"sie / Sie werden","translation":"вони стають / Ви стаєте","category":"VERB · WERDEN","example":"Sie werden nächstes Jahr Großeltern.","exampleTranslation":"Вони наступного року стануть дідусем і бабусею.","explanation":"sie / Sie werden — форма werden: вони стають / Ви стаєте.","response":{"mode":"text","scope":"phrase","accepted":["sie werden"],"caseSensitive":false,"punctuationSensitive":false},"answerParts":{"stem":"werd","ending":"en"},"paradigm":shared_9},
  {"id":"werden-ich-cloze","targetId":"werden-ich","type":"cloze","word":"Ich werde Lehrer.","translation":"Я стаю вчителем.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Ich ___ Lehrer.","example":"Ich ___ Lehrer.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werde","answerTranslation":"стаю","explanation":"Для ich форма werden — werde.","practiceVariants":false,"response":shared_10,"answerParts":{"stem":"werd","ending":"e"},"paradigm":shared_4},
  {"id":"werden-du-cloze","targetId":"werden-du","type":"cloze","word":"Du wirst bald müde.","translation":"Ти скоро втомишся.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Du ___ bald müde.","example":"Du ___ bald müde.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"wirst","answerTranslation":"стаєш","explanation":"Для du форма werden — wirst: e змінюється на i.","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"wir","ending":"st","vowel":{"start":1,"end":2}},"paradigm":shared_5},
  {"id":"werden-er-cloze","targetId":"werden-er","type":"cloze","word":"Es wird kalt.","translation":"Стає холодно.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Es ___ kalt.","example":"Es ___ kalt.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"wird","answerTranslation":"стає","explanation":"Для er/sie/es форма werden — wird, так само e змінюється на i.","practiceVariants":false,"response":shared_12,"answerParts":{"stem":"wird","ending":"","vowel":{"start":1,"end":2}},"paradigm":shared_6},
  {"id":"werden-wir-cloze","targetId":"werden-wir","type":"cloze","word":"Wir werden Eltern.","translation":"Ми стаємо батьками.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Wir ___ Eltern.","example":"Wir ___ Eltern.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werden","answerTranslation":"стаємо","explanation":"Для wir форма werden — werden, основа не змінюється.","practiceVariants":false,"response":shared_13,"answerParts":{"stem":"werd","ending":"en"},"paradigm":shared_7},
  {"id":"werden-ihr-cloze","targetId":"werden-ihr","type":"cloze","word":"Ihr werdet schnell müde.","translation":"Ви швидко стомлюєтеся.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Ihr ___ schnell müde.","example":"Ihr ___ schnell müde.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werdet","answerTranslation":"стаєте","explanation":"Для ihr форма werden — werdet.","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"werd","ending":"et"},"paradigm":shared_8},
  {"id":"werden-sie-cloze","targetId":"werden-sie","type":"cloze","word":"Sie werden nächstes Jahr Großeltern.","translation":"Вони наступного року стануть дідусем і бабусею.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Sie ___ nächstes Jahr Großeltern.","example":"Sie ___ nächstes Jahr Großeltern.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werden","answerTranslation":"стануть","explanation":"Для sie/Sie форма werden — werden.","practiceVariants":false,"response":shared_13,"answerParts":{"stem":"werd","ending":"en"},"paradigm":shared_9},
  {"id":"werden-ich-cloze-warum","targetId":"werden-ich","type":"cloze","word":"Warum werde ich so müde?","translation":"Чому я так втомлююся?","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Warum ___ ich so müde?","example":"Warum ___ ich so müde?","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werde","answerTranslation":"втомлююся","explanation":"Для ich форма werden — werde. У питанні з Warum werde стоїть перед ich.","practiceVariants":false,"response":shared_10,"answerParts":{"stem":"werd","ending":"e"},"paradigm":shared_4},
  {"id":"werden-du-cloze-warum","targetId":"werden-du","type":"cloze","word":"Warum wirst du so müde?","translation":"Чому ти так втомлюєшся?","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Warum ___ du so müde?","example":"Warum ___ du so müde?","exampleTranslation":"Доповни речення правильною формою werden.","answer":"wirst","answerTranslation":"втомлюєшся","explanation":"Для du форма werden — wirst: e змінюється на i. У питанні wirst стоїть перед du.","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"wir","ending":"st","vowel":{"start":1,"end":2}},"paradigm":shared_5},
  {"id":"werden-er-cloze-warum","targetId":"werden-er","type":"cloze","word":"Warum wird es so kalt?","translation":"Чому стає так холодно?","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Warum ___ es so kalt?","example":"Warum ___ es so kalt?","exampleTranslation":"Доповни речення правильною формою werden.","answer":"wird","answerTranslation":"стає","explanation":"Для es форма werden — wird: e змінюється на i. У питанні wird стоїть перед es.","practiceVariants":false,"response":shared_12,"answerParts":{"stem":"wird","ending":"","vowel":{"start":1,"end":2}},"paradigm":shared_6},
  {"id":"werden-wir-cloze-warum","targetId":"werden-wir","type":"cloze","word":"Warum werden wir so schnell alt?","translation":"Чому ми так швидко старіємо?","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Warum ___ wir so schnell alt?","example":"Warum ___ wir so schnell alt?","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werden","answerTranslation":"старіємо","explanation":"Для wir форма werden — werden, основа не змінюється. У питанні werden стоїть перед wir.","practiceVariants":false,"response":shared_13,"answerParts":{"stem":"werd","ending":"en"},"paradigm":shared_7},
  {"id":"werden-ihr-cloze-warum","targetId":"werden-ihr","type":"cloze","word":"Warum werdet ihr so müde?","translation":"Чому ви так втомлюєтеся?","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Warum ___ ihr so müde?","example":"Warum ___ ihr so müde?","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werdet","answerTranslation":"втомлюєтеся","explanation":"Для ihr форма werden — werdet. У питанні werdet стоїть перед ihr.","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"werd","ending":"et"},"paradigm":shared_8},
  {"id":"werden-sie-cloze-warum","targetId":"werden-sie","type":"cloze","word":"Warum werden Sie so müde?","translation":"Чому Ви так втомлюєтеся?","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Warum ___ Sie so müde?","example":"Warum ___ Sie so müde?","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werden","answerTranslation":"втомлюєтеся","explanation":"Для Sie (ввічливе «Ви») форма werden — werden, як і для sie (вони). Велике Sie всередині речення — ввічливе звертання.","practiceVariants":false,"response":shared_13,"answerParts":{"stem":"werd","ending":"en"},"paradigm":shared_9},
  {"id":"werden-ich-cloze-herbst","targetId":"werden-ich","type":"cloze","word":"Ich werde im Herbst Student.","translation":"Восени я стану студентом.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Ich ___ im Herbst Student.","example":"Ich ___ im Herbst Student.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werde","answerTranslation":"стану","explanation":"Для ich форма werden — werde. Після werden назва професії стоїть без артикля: Student.","practiceVariants":false,"response":shared_10,"answerParts":{"stem":"werd","ending":"e"},"paradigm":shared_4},
  {"id":"werden-du-cloze-vater","targetId":"werden-du","type":"cloze","word":"Du wirst bald so groß wie dein Vater.","translation":"Ти скоро виростеш таким самим високим, як твій тато.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Du ___ bald so groß wie dein Vater.","example":"Du ___ bald so groß wie dein Vater.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"wirst","answerTranslation":"виростеш","explanation":"Для du форма werden — wirst. Werden з прикметником groß означає «рости», а порівняння з wie не змінює форму.","practiceVariants":false,"response":shared_11,"answerParts":{"stem":"wir","ending":"st","vowel":{"start":1,"end":2}},"paradigm":shared_5},
  {"id":"werden-er-cloze-wetter","targetId":"werden-er","type":"cloze","word":"Das Wetter wird morgen besser.","translation":"Завтра погода стане кращою.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Das Wetter ___ morgen besser.","example":"Das Wetter ___ morgen besser.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"wird","answerTranslation":"стане","explanation":"Для das Wetter (однина) форма werden — wird: e змінюється на i.","practiceVariants":false,"response":shared_12,"answerParts":{"stem":"wird","ending":"","vowel":{"start":1,"end":2}},"paradigm":shared_6},
  {"id":"werden-wir-cloze-nachbarn","targetId":"werden-wir","type":"cloze","word":"Wir werden bald Nachbarn.","translation":"Ми скоро станемо сусідами.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Wir ___ bald Nachbarn.","example":"Wir ___ bald Nachbarn.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werden","answerTranslation":"станемо","explanation":"Для wir форма werden — werden. Після werden іменник Nachbarn стоїть без артикля.","practiceVariants":false,"response":shared_13,"answerParts":{"stem":"werd","ending":"en"},"paradigm":shared_7},
  {"id":"werden-ihr-cloze-freunde","targetId":"werden-ihr","type":"cloze","word":"Ihr werdet bald Freunde.","translation":"Ви скоро станете друзями.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Ihr ___ bald Freunde.","example":"Ihr ___ bald Freunde.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werdet","answerTranslation":"станете","explanation":"Для ihr форма werden — werdet. Після werden іменник Freunde стоїть без артикля.","practiceVariants":false,"response":shared_14,"answerParts":{"stem":"werd","ending":"et"},"paradigm":shared_8},
  {"id":"werden-sie-cloze-kinder","targetId":"werden-sie","type":"cloze","word":"Die Kinder werden bald groß.","translation":"Діти скоро виростуть.","category":"VERB · WERDEN · LÜCKENTEXT","prompt":"Die Kinder ___ bald groß.","example":"Die Kinder ___ bald groß.","exampleTranslation":"Доповни речення правильною формою werden.","answer":"werden","answerTranslation":"виростуть","explanation":"Для sie (вони) форма werden — werden. Множина Die Kinder вимагає werden, а не wird.","practiceVariants":false,"response":shared_13,"answerParts":{"stem":"werd","ending":"en"},"paradigm":shared_9},
  {"id":"werden-change-kalt","targetId":"werden-change","type":"cloze","word":"wird","promptText":"Es ___ bald kalt.","support":"Незабаром стає холодно.","translation":"Незабаром стає холодно.","example":"Es wird bald kalt.","explanation":"Werden показує перехід у новий стан: Es wird kalt. Sein описує вже існуючий стан: Es ist kalt.","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_12},
  {"id":"werden-change-tage","targetId":"werden-change","type":"cloze","word":"werden","promptText":"Die Tage ___ im Herbst kürzer.","support":"Восени дні стають коротшими.","translation":"Восени дні стають коротшими.","example":"Die Tage werden im Herbst kürzer.","explanation":"Множина Die Tage вимагає werden. Прикметник kürzer після werden без змін у кінці.","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_13},
  {"id":"werden-change-gross","targetId":"werden-change","type":"cloze","word":"wird","promptText":"Meine Schwester ___ sehr schnell groß.","support":"Моя сестра дуже швидко росте.","translation":"Моя сестра дуже швидко росте.","example":"Meine Schwester wird sehr schnell groß.","explanation":"Groß werden означає «ставати більшим, дорослішати»: werden + прикметник.","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_12},
  {"id":"werden-role-lehrer","targetId":"werden-role","type":"cloze","word":"werde","promptText":"Ich ___ bald Lehrer.","support":"Я скоро стану вчителем.","translation":"Я скоро стану вчителем.","example":"Ich werde bald Lehrer.","explanation":"Після werden назва професії стоїть без артикля: Lehrer, а не ein Lehrer.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_10},
  {"id":"werden-role-arzt","targetId":"werden-role","type":"cloze","word":"wird","promptText":"Mein Onkel ___ Arzt.","support":"Мій дядько стає лікарем.","translation":"Мій дядько стає лікарем.","example":"Mein Onkel wird Arzt.","explanation":"Arzt після werden — без артикля, як і інші професії.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_12},
  {"id":"werden-role-eltern","targetId":"werden-role","type":"cloze","word":"werden","promptText":"Wir ___ im Mai Eltern.","support":"Ми станемо батьками в травні.","translation":"Ми станемо батьками в травні.","example":"Wir werden im Mai Eltern.","explanation":"Eltern — множина без артикля після werden: Wir werden Eltern.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_13},
  {"id":"werden-infinitive-musiker","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Mein Bruder will Musiker ___.","support":"Мій брат хоче стати музикантом.","translation":"Мій брат хоче стати музикантом.","example":"Mein Bruder will Musiker werden.","explanation":"Після модального will інфінітив werden стоїть в кінці речення: will Musiker werden.","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13},
  {"id":"werden-infinitive-aerztin","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Sie möchte später Ärztin ___.","support":"Вона хоче пізніше стати лікаркою.","translation":"Вона хоче пізніше стати лікаркою.","example":"Sie möchte später Ärztin werden.","explanation":"Möchte + werden: інфінітив werden стоїть в кінці речення.","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13},
  {"id":"werden-infinitive-pilot","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Du kannst Pilot ___.","support":"Ти можеш стати пілотом.","translation":"Ти можеш стати пілотом.","example":"Du kannst Pilot werden.","explanation":"Können + werden: werden — в інфінітиві наприкінці, а Pilot — без артикля.","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13},
  {"id":"werden-change-wetter","targetId":"werden-change","type":"cloze","word":"wird","promptText":"Im Frühling ___ es wärmer.","support":"Навесні стає тепліше.","translation":"Навесні стає тепліше.","example":"Im Frühling wird es wärmer.","explanation":"Es — однина, тому wird. Компаратив wärmer після werden показує поступову зміну погоди.","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_12},
  {"id":"werden-change-blaetter","targetId":"werden-change","type":"cloze","word":"werden","promptText":"Die Blätter ___ im Herbst gelb.","support":"Восени листя жовтіє.","translation":"Восени листя жовтіє.","example":"Die Blätter werden im Herbst gelb.","explanation":"Die Blätter — множина, тому werden. Прикметник gelb після werden без закінчення.","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_13},
  {"id":"werden-change-himmel","targetId":"werden-change","type":"cloze","word":"wird","promptText":"Der Himmel ___ dunkel.","support":"Небо темніє.","translation":"Небо темніє.","example":"Der Himmel wird dunkel.","explanation":"Der Himmel — однина, тому wird. Прикметник dunkel після werden без закінчення.","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_12},
  {"id":"werden-change-bruder","targetId":"werden-change","type":"cloze","word":"wird","promptText":"Mein Bruder ___ schnell müde.","support":"Мій брат швидко втомлюється.","translation":"Мій брат швидко втомлюється.","example":"Mein Bruder wird schnell müde.","explanation":"Mein Bruder — однина, тому wird. Werden з müde означає зміну стану: втомлюватися.","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_12},
  {"id":"werden-change-preise","targetId":"werden-change","type":"cloze","word":"werden","promptText":"Die Preise ___ jedes Jahr höher.","support":"Ціни щороку зростають.","translation":"Ціни щороку зростають.","example":"Die Preise werden jedes Jahr höher.","explanation":"Die Preise — множина, тому werden. Компаратив höher після werden без закінчення.","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_13},
  {"id":"werden-change-milch","targetId":"werden-change","type":"cloze","word":"wird","promptText":"Die Milch ___ schnell sauer.","support":"Молоко швидко скисає.","translation":"Молоко швидко скисає.","example":"Die Milch wird schnell sauer.","explanation":"Die Milch — однина, тому wird. Sauer werden означає «скисати».","category":"WERDEN · VERÄNDERUNG","practiceVariants":false,"response":shared_12},
  {"id":"werden-role-mutter","targetId":"werden-role","type":"cloze","word":"wird","promptText":"Meine Mutter ___ Ärztin.","support":"Моя мама стає лікаркою.","translation":"Моя мама стає лікаркою.","example":"Meine Mutter wird Ärztin.","explanation":"Meine Mutter — однина, тому wird. Після werden назва професії Ärztin стоїть без артикля.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_12},
  {"id":"werden-role-ingenieur","targetId":"werden-role","type":"cloze","word":"wirst","promptText":"Du ___ Ingenieur.","support":"Ти станеш інженером.","translation":"Ти станеш інженером.","example":"Du wirst Ingenieur.","explanation":"Для du форма werden — wirst. Ingenieur після werden стоїть без артикля.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_11},
  {"id":"werden-role-kinder","targetId":"werden-role","type":"cloze","word":"werden","promptText":"Die Kinder ___ bald Schüler.","support":"Діти скоро стануть школярами.","translation":"Діти скоро стануть школярами.","example":"Die Kinder werden bald Schüler.","explanation":"Die Kinder — множина, тому werden. Schüler після werden стоїть без артикля.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_13},
  {"id":"werden-role-baeckerin","targetId":"werden-role","type":"cloze","word":"werde","promptText":"Ich ___ Bäckerin.","support":"Я стану пекаркою.","translation":"Я стану пекаркою.","example":"Ich werde Bäckerin.","explanation":"Для ich форма werden — werde. Bäckerin після werden без артикля; -in позначає жіночий варіант професії.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_10},
  {"id":"werden-role-architekten","targetId":"werden-role","type":"cloze","word":"werden","promptText":"Wir ___ Architekten.","support":"Ми станемо архітекторами.","translation":"Ми станемо архітекторами.","example":"Wir werden Architekten.","explanation":"Для wir форма werden — werden. Architekten — множина без артикля після werden.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_13},
  {"id":"werden-role-koch","targetId":"werden-role","type":"cloze","word":"wird","promptText":"Er ___ Koch.","support":"Він стане кухарем.","translation":"Він стане кухарем.","example":"Er wird Koch.","explanation":"Для er форма werden — wird. Koch після werden стоїть без артикля.","category":"WERDEN · BERUF","practiceVariants":false,"response":shared_12},
  {"id":"werden-infinitive-eltern","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Wir wollen Eltern ___.","support":"Ми хочемо стати батьками.","translation":"Ми хочемо стати батьками.","example":"Wir wollen Eltern werden.","explanation":"Після wollen інфінітив werden стоїть в кінці речення: wollen Eltern werden.","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13},
  {"id":"werden-infinitive-arzt","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Ich muss Arzt ___.","support":"Я мушу стати лікарем.","translation":"Я мушу стати лікарем.","example":"Ich muss Arzt werden.","explanation":"Після muss інфінітив werden стоїть в кінці речення: muss Arzt werden.","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13},
  {"id":"werden-infinitive-lehrer","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Er soll Lehrer ___.","support":"Він має стати вчителем.","translation":"Він має стати вчителем.","example":"Er soll Lehrer werden.","explanation":"Після soll інфінітив werden стоїть в кінці речення: soll Lehrer werden.","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13},
  {"id":"werden-infinitive-darf","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Du darfst Ärztin ___.","support":"Тобі можна стати лікаркою.","translation":"Тобі можна стати лікаркою.","example":"Du darfst Ärztin werden.","explanation":"Після darfst інфінітив werden стоїть в кінці речення: darfst Ärztin werden.","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13},
  {"id":"werden-infinitive-baecker","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Sie möchten Bäcker ___.","support":"Вони хочуть стати пекарями.","translation":"Вони хочуть стати пекарями.","example":"Sie möchten Bäcker werden.","explanation":"Після möchten інфінітив werden стоїть в кінці речення: möchten Bäcker werden.","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13},
  {"id":"werden-infinitive-tierarzt","targetId":"werden-infinitive","type":"cloze","word":"werden","promptText":"Kannst du Tierärztin ___?","support":"Чи можеш ти стати ветеринаркою?","translation":"Чи можеш ти стати ветеринаркою?","example":"Kannst du Tierärztin werden?","explanation":"Після kannst інфінітив werden стоїть в кінці питального речення: Kannst du Tierärztin werden?","category":"WERDEN · INFINITIV","practiceVariants":false,"response":shared_13}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Дієслово werden — ставати",
  "label": "Дієслово werden — ставати",
  "badge": "werden",
  "tip": "Use werden for becoming something: Es wird kalt, Ich werde Lehrer.",
  "guide": {
    "title": "Werden у теперішньому часі",
    "intro": "Werden означає «ставати». Воно відмінюється неправильно: у du і er/sie/es голосний e змінюється на i.",
    "rules": [
      {
        "title": "Шість форм werden",
        "detail": "Основа werd- зберігається, крім du і er/sie/es: у них e переходить в i.",
        "table": {
          "columns": [
            {
              "label": "Однина"
            },
            {
              "label": "Множина"
            }
          ],
          "rows": [
            {
              "label": "1-ша особа",
              "cells": [
                "ich werde",
                "wir werden"
              ]
            },
            {
              "label": "2-га особа",
              "cells": [
                "du wirst",
                "ihr werdet"
              ]
            },
            {
              "label": "3-тя особа",
              "cells": [
                "er/sie/es wird",
                "sie/Sie werden"
              ]
            }
          ],
          "highlights": [
            {
              "row": 1,
              "column": 0
            },
            {
              "row": 2,
              "column": 0
            }
          ],
          "note": "Виділено форми з e → i: du wirst і er/sie/es wird. Форми werde, werden і werdet мають основу werd-."
        }
      },
      "Werden означає «ставати»: Es wird kalt — стає холодно. Ich werde Lehrer — я стаю вчителем.",
      "Sein описує стан, werden — зміну: Es ist kalt. Es wird kalt.",
      {
        "title": "Після werden — іменна частина",
        "detail": "Прикметник стоїть без закінчення, а назва професії — без артикля: Ich werde Lehrer. Mein Bruder will Musiker werden.",
        "visual": {
          "structure": [
            [
              {
                "role": "first",
                "text": "Ich"
              },
              {
                "role": "verb",
                "text": "werde"
              },
              {
                "role": "end",
                "text": "Lehrer"
              }
            ]
          ]
        }
      }
    ]
  },
  "id": "werden",
  "catalog": {"title":"Дієслово werden — ставати","germanTitle":"Das Verb werden","outcome":"Пригадувати форми werden і вживати його для зміни стану, професії та з модальними дієсловами.","className":"Морфологія"},
  cards,
  stages: [
    {
      "id": "werden-forms-learn",
      "title": "Вивчення werden",
      "objective": "Прочитайте шість форм werden і запам’ятайте зміну e → i у формах du wirst та er/sie/es wird.",
      "mode": "learn",
      "chapter": "Форми werden",
      "phase": "Вивчення",
      "progressId": "werden-forms-learn",
      cards: selectCards(cardsByKey, [
        ["werden-ich-recall",{"promptText":"я стаю / буду"}],
        ["werden-du-recall",{"promptText":"ти стаєш"}],
        ["werden-er-recall",{"promptText":"він / вона / воно стає"}],
        ["werden-wir-recall",{"promptText":"ми стаємо"}],
        ["werden-ihr-recall",{"promptText":"ви стаєте"}],
        ["werden-sie-recall",{"promptText":"вони стають / Ви стаєте"}]
      ]),
    },
    {
      "id": "werden-forms-practice",
      "title": "Практика шести форм werden",
      "objective": "Перевірте кожну пару займенника й форми, вводячи лише пропущену форму werden.",
      "mode": "input",
      "chapter": "Форми werden",
      "phase": "Практика",
      "progressId": "werden-forms-practice",
      cards: selectCards(cardsByKey, [
        ["werden-ich-cloze",{"promptText":"Ich ___ Lehrer."}],
        ["werden-du-cloze",{"promptText":"Du ___ bald müde."}],
        ["werden-er-cloze",{"promptText":"Es ___ kalt."}],
        ["werden-wir-cloze",{"promptText":"Wir ___ Eltern."}],
        ["werden-ihr-cloze",{"promptText":"Ihr ___ schnell müde."}],
        ["werden-sie-cloze",{"promptText":"Sie ___ nächstes Jahr Großeltern."}],
        ["werden-ich-cloze-warum",{"promptText":"Warum ___ ich so müde?"}],
        ["werden-du-cloze-warum",{"promptText":"Warum ___ du so müde?"}],
        ["werden-er-cloze-warum",{"promptText":"Warum ___ es so kalt?"}],
        ["werden-wir-cloze-warum",{"promptText":"Warum ___ wir so schnell alt?"}],
        ["werden-ihr-cloze-warum",{"promptText":"Warum ___ ihr so müde?"}],
        ["werden-sie-cloze-warum",{"promptText":"Warum ___ Sie so müde?"}],
        ["werden-ich-cloze-herbst",{"promptText":"Ich ___ im Herbst Student."}],
        ["werden-du-cloze-vater",{"promptText":"Du ___ bald so groß wie dein Vater."}],
        ["werden-er-cloze-wetter",{"promptText":"Das Wetter ___ morgen besser."}],
        ["werden-wir-cloze-nachbarn",{"promptText":"Wir ___ bald Nachbarn."}],
        ["werden-ihr-cloze-freunde",{"promptText":"Ihr ___ bald Freunde."}],
        ["werden-sie-cloze-kinder",{"promptText":"Die Kinder ___ bald groß."}]
      ]),
    },
    {
      "id": "werden-usage-learn",
      "title": "Вивчення значень werden",
      "objective": "Прочитайте речення про зміну стану, професію та werden з модальним дієсловом.",
      "mode": "learn",
      "chapter": "Значення werden",
      "phase": "Вивчення",
      "progressId": "werden-usage-learn",
      cards: selectCards(cardsByKey, [
        "werden-change-kalt",
        "werden-change-tage",
        "werden-change-gross",
        "werden-role-lehrer",
        "werden-role-arzt",
        "werden-role-eltern",
        "werden-infinitive-musiker",
        "werden-infinitive-aerztin",
        "werden-infinitive-pilot"
      ]),
    },
    {
      "id": "werden-usage-practice",
      "title": "Практика значень werden",
      "objective": "Доповніть речення правильною формою werden або інфінітивом werden.",
      "mode": "input",
      "chapter": "Значення werden",
      "phase": "Практика",
      "progressId": "werden-usage-practice",
      cards: selectCards(cardsByKey, [
        "werden-change-kalt",
        "werden-change-tage",
        "werden-change-gross",
        "werden-role-lehrer",
        "werden-role-arzt",
        "werden-role-eltern",
        "werden-infinitive-musiker",
        "werden-infinitive-aerztin",
        "werden-infinitive-pilot",
        "werden-change-wetter",
        "werden-change-blaetter",
        "werden-change-himmel",
        "werden-change-bruder",
        "werden-change-preise",
        "werden-change-milch",
        "werden-role-mutter",
        "werden-role-ingenieur",
        "werden-role-kinder",
        "werden-role-baeckerin",
        "werden-role-architekten",
        "werden-role-koch",
        "werden-infinitive-eltern",
        "werden-infinitive-arzt",
        "werden-infinitive-lehrer",
        "werden-infinitive-darf",
        "werden-infinitive-baecker",
        "werden-infinitive-tierarzt"
      ]),
    },
  ],
};
