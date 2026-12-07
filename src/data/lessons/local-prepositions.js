import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"phrase","accepted":["in der Schublade"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"phrase","accepted":["an der Wand"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"phrase","accepted":["auf dem Tisch"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"phrase","accepted":["über dem Bett"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = {"mode":"text","scope":"phrase","accepted":["unter dem Stuhl"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"mode":"text","scope":"phrase","accepted":["vor dem Haus"],"caseSensitive":false,"punctuationSensitive":false};
const shared_6 = {"mode":"text","scope":"phrase","accepted":["hinter dem Haus"],"caseSensitive":false,"punctuationSensitive":false};
const shared_7 = {"mode":"text","scope":"phrase","accepted":["neben der Studentin"],"caseSensitive":false,"punctuationSensitive":false};
const shared_8 = {"mode":"text","scope":"phrase","accepted":["zwischen den Fenstern"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = {"mode":"text","scope":"phrase","accepted":["in die Schublade"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"mode":"text","scope":"phrase","accepted":["an die Wand"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = {"mode":"text","scope":"phrase","accepted":["auf den Tisch"],"caseSensitive":false,"punctuationSensitive":false};
const shared_12 = {"mode":"text","scope":"phrase","accepted":["über das Bett"],"caseSensitive":false,"punctuationSensitive":false};
const shared_13 = {"mode":"text","scope":"phrase","accepted":["unter den Stuhl"],"caseSensitive":false,"punctuationSensitive":false};
const shared_14 = {"mode":"text","scope":"phrase","accepted":["vor das Haus"],"caseSensitive":false,"punctuationSensitive":false};
const shared_15 = {"mode":"text","scope":"phrase","accepted":["hinter das Haus"],"caseSensitive":false,"punctuationSensitive":false};
const shared_16 = {"mode":"text","scope":"phrase","accepted":["neben die Studentin"],"caseSensitive":false,"punctuationSensitive":false};
const shared_17 = {"mode":"text","scope":"phrase","accepted":["zwischen die Fenster"],"caseSensitive":false,"punctuationSensitive":false};
const shared_18 = {"mode":"text","scope":"phrase","accepted":["in die Tasche"],"caseSensitive":false,"punctuationSensitive":false};
const shared_19 = {"mode":"text","scope":"phrase","accepted":["in der Tasche"],"caseSensitive":false,"punctuationSensitive":false};
const shared_20 = {"mode":"text","scope":"phrase","accepted":["auf das Sofa"],"caseSensitive":false,"punctuationSensitive":false};
const shared_21 = {"mode":"text","scope":"phrase","accepted":["auf dem Sofa"],"caseSensitive":false,"punctuationSensitive":false};

const cardsByKey = {
  "local-dative-in-schublade": {"id":"local-dative-in-schublade","targetId":"local-dative-in-schublade","type":"cloze","word":"in der Schublade","translation":"у шухляді","promptText":"Das Buch liegt ___.","support":"Wo? Місце без напрямку.","response":shared_0,"explanation":"Wo? указує на розташування, тому in вимагає Dativ: die Schublade → der Schublade.","example":"Das Heft liegt in der Schublade.","exampleTranslation":"Зошит лежить у шухляді.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"drawer","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Schublade","gender":"feminine","exampleWord":"Schublade"},"practiceSupport":{"label":"Wo? · значення","text":"у шухляді"}},
  "local-dative-an-wand": {"id":"local-dative-an-wand","targetId":"local-dative-an-wand","type":"cloze","word":"an der Wand","translation":"на стіні","promptText":"Das Bild hängt ___.","support":"Wo? Місце без напрямку.","response":shared_1,"explanation":"Картина вже висить на місці, тому an вимагає Dativ: die Wand → der Wand.","example":"Neben der Tür hängt ein Kalender an der Wand.","exampleTranslation":"Біля дверей на стіні висить календар.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"wall","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Wo? · значення","text":"на стіні"}},
  "local-dative-auf-tisch": {"id":"local-dative-auf-tisch","targetId":"local-dative-auf-tisch","type":"cloze","word":"auf dem Tisch","translation":"на столі","promptText":"Die Zeitung liegt ___.","support":"Wo? Місце без напрямку.","response":shared_2,"explanation":"Газета вже лежить на поверхні, тому auf вимагає Dativ: der Tisch → dem Tisch.","example":"Auf dem Tisch liegt auch ein Brief.","exampleTranslation":"На столі також лежить лист.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"newspaper","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Wo? · значення","text":"на столі"}},
  "local-dative-ueber-bett": {"id":"local-dative-ueber-bett","targetId":"local-dative-ueber-bett","type":"cloze","word":"über dem Bett","translation":"над ліжком","promptText":"Die Lampe hängt ___.","support":"Wo? Місце без напрямку.","response":shared_3,"explanation":"Лампа має нерухоме розташування, тому über вимагає Dativ: das Bett → dem Bett.","example":"Über dem Bett hängt eine kleine Lampe.","exampleTranslation":"Над ліжком висить маленька лампа.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"bed","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Bett","gender":"neuter","exampleWord":"Bett"},"practiceSupport":{"label":"Wo? · значення","text":"над ліжком"}},
  "local-dative-unter-stuhl": {"id":"local-dative-unter-stuhl","targetId":"local-dative-unter-stuhl","type":"cloze","word":"unter dem Stuhl","translation":"під стільцем","promptText":"Der Hund liegt ___.","support":"Wo? Місце без напрямку.","response":shared_4,"explanation":"Собака вже лежить на місці, тому unter вимагає Dativ: der Stuhl → dem Stuhl.","example":"Unter dem Stuhl schläft der Hund.","exampleTranslation":"Під стільцем спить собака.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"chair","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Stuhl","gender":"masculine","exampleWord":"Stuhl"},"practiceSupport":{"label":"Wo? · значення","text":"під стільцем"}},
  "local-dative-vor-haus": {"id":"local-dative-vor-haus","targetId":"local-dative-vor-haus","type":"cloze","word":"vor dem Haus","translation":"перед будинком","promptText":"Die Bank steht ___.","support":"Wo? Місце без напрямку.","response":shared_5,"explanation":"Лавка вже стоїть на місці, тому vor вимагає Dativ: das Haus → dem Haus.","example":"Vor dem Haus wartet ein Freund.","exampleTranslation":"Перед будинком чекає друг.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"house-front","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wo? · значення","text":"перед будинком"}},
  "local-dative-hinter-haus": {"id":"local-dative-hinter-haus","targetId":"local-dative-hinter-haus","type":"cloze","word":"hinter dem Haus","translation":"за будинком","promptText":"Das Auto steht ___.","support":"Wo? Місце без напрямку.","response":shared_6,"explanation":"Автомобіль уже стоїть на місці, тому hinter вимагає Dativ: das Haus → dem Haus.","example":"Hinter dem Haus ist ein Parkplatz.","exampleTranslation":"За будинком є парковка.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"house-behind","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wo? · значення","text":"за будинком"}},
  "local-dative-neben-studentin": {"id":"local-dative-neben-studentin","targetId":"local-dative-neben-studentin","type":"cloze","word":"neben der Studentin","translation":"біля студентки","promptText":"Er sitzt ___.","support":"Wo? Місце без напрямку.","response":shared_7,"explanation":"Він уже сидить на місці, тому neben вимагає Dativ: die Studentin → der Studentin.","example":"Ihr Freund sitzt neben der Studentin.","exampleTranslation":"Її друг сидить біля студентки.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"people","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Studentin","gender":"feminine","exampleWord":"Studentin"},"practiceSupport":{"label":"Wo? · значення","text":"біля студентки"}},
  "local-dative-zwischen-fenstern": {"id":"local-dative-zwischen-fenstern","targetId":"local-dative-zwischen-fenstern","type":"cloze","word":"zwischen den Fenstern","translation":"між вікнами","promptText":"Das Bild hängt ___.","support":"Wo? Місце без напрямку.","response":shared_8,"explanation":"Картина вже висить на місці, тому zwischen вимагає Dativ множини: die Fenster → den Fenstern.","example":"Zwischen den Fenstern hängt ein Bild.","exampleTranslation":"Між вікнами висить картина.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"windows","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Fenster","gender":"plural","exampleWord":"Fenstern"},"practiceSupport":{"label":"Wo? · значення","text":"між вікнами"}},
  "local-dative-in-schublade-briefe": {"id":"local-dative-in-schublade-briefe","targetId":"local-dative-in-schublade","type":"cloze","word":"in der Schublade","translation":"у шухляді","promptText":"Die Hefte liegen ___.","support":"Wo? Місце без напрямку.","response":shared_0,"explanation":"Wo? указує на розташування, тому in вимагає Dativ: die Schublade → der Schublade.","example":"Die alten Hefte liegen in der Schublade.","exampleTranslation":"Старі зошити лежать у шухляді.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"drawer","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Schublade","gender":"feminine","exampleWord":"Schublade"},"practiceSupport":{"label":"Wo? · значення","text":"у шухляді"}},
  "local-dative-in-schublade-geld": {"id":"local-dative-in-schublade-geld","targetId":"local-dative-in-schublade","type":"cloze","word":"in der Schublade","translation":"у шухляді","promptText":"Ein dickes Buch liegt ___.","support":"Wo? Місце без напрямку.","response":shared_0,"explanation":"Wo? указує на розташування, тому in вимагає Dativ: die Schublade → der Schublade.","example":"Ein dickes Buch liegt in der Schublade.","exampleTranslation":"Товста книжка лежить у шухляді.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"drawer","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Schublade","gender":"feminine","exampleWord":"Schublade"},"practiceSupport":{"label":"Wo? · значення","text":"у шухляді"}},
  "local-dative-an-wand-plakate": {"id":"local-dative-an-wand-plakate","targetId":"local-dative-an-wand","type":"cloze","word":"an der Wand","translation":"на стіні","promptText":"Die Plakate hängen ___.","support":"Wo? Місце без напрямку.","response":shared_1,"explanation":"Wo? указує на місце, тому an вимагає Dativ: die Wand → der Wand.","example":"Die bunten Plakate hängen an der Wand.","exampleTranslation":"Яскраві плакати висять на стіні.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"wall","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Wo? · значення","text":"на стіні"}},
  "local-dative-an-wand-tafel": {"id":"local-dative-an-wand-tafel","targetId":"local-dative-an-wand","type":"cloze","word":"an der Wand","translation":"на стіні","promptText":"Die Tafel hängt ___.","support":"Wo? Місце без напрямку.","response":shared_1,"explanation":"Wo? указує на місце, тому an вимагає Dativ: die Wand → der Wand.","example":"Die große Tafel hängt an der Wand.","exampleTranslation":"Велика дошка висить на стіні.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"wall","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Wo? · значення","text":"на стіні"}},
  "local-dative-auf-tisch-zeitschrift": {"id":"local-dative-auf-tisch-zeitschrift","targetId":"local-dative-auf-tisch","type":"cloze","word":"auf dem Tisch","translation":"на столі","promptText":"Eine Zeitschrift liegt ___.","support":"Wo? Місце без напрямку.","response":shared_2,"explanation":"Wo? указує на місце без напрямку, тому auf вимагає Dativ: der Tisch → dem Tisch.","example":"Die alte Zeitschrift liegt auf dem Tisch.","exampleTranslation":"Старий журнал лежить на столі.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"newspaper","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Wo? · значення","text":"на столі"}},
  "local-dative-auf-tisch-heft": {"id":"local-dative-auf-tisch-heft","targetId":"local-dative-auf-tisch","type":"cloze","word":"auf dem Tisch","translation":"на столі","promptText":"Ein Heft liegt ___.","support":"Wo? Місце без напрямку.","response":shared_2,"explanation":"Wo? указує на місце без напрямку, тому auf вимагає Dativ: der Tisch → dem Tisch.","example":"Das dicke Heft liegt auf dem Tisch.","exampleTranslation":"Товстий зошит лежить на столі.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"newspaper","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Wo? · значення","text":"на столі"}},
  "local-dative-ueber-bett-bild": {"id":"local-dative-ueber-bett-bild","targetId":"local-dative-ueber-bett","type":"cloze","word":"über dem Bett","translation":"над ліжком","promptText":"Eine große Lampe hängt ___.","support":"Wo? Місце без напрямку.","response":shared_3,"explanation":"Wo? указує на місце, тому über вимагає Dativ: das Bett → dem Bett.","example":"Eine große Lampe hängt über dem Bett.","exampleTranslation":"Над ліжком висить велика лампа.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"bed","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Bett","gender":"neuter","exampleWord":"Bett"},"practiceSupport":{"label":"Wo? · значення","text":"над ліжком"}},
  "local-dative-ueber-bett-uhr": {"id":"local-dative-ueber-bett-uhr","targetId":"local-dative-ueber-bett","type":"cloze","word":"über dem Bett","translation":"над ліжком","promptText":"Die Lampe hängt abends ___.","support":"Wo? Місце без напрямку.","response":shared_3,"explanation":"Wo? указує на місце, тому über вимагає Dativ: das Bett → dem Bett.","example":"Die Lampe hängt abends über dem Bett.","exampleTranslation":"Лампа ввечері висить над ліжком.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"bed","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Bett","gender":"neuter","exampleWord":"Bett"},"practiceSupport":{"label":"Wo? · значення","text":"над ліжком"}},
  "local-dative-unter-stuhl-katze": {"id":"local-dative-unter-stuhl-katze","targetId":"local-dative-unter-stuhl","type":"cloze","word":"unter dem Stuhl","translation":"під стільцем","promptText":"Der müde Hund schläft ___.","support":"Wo? Місце без напрямку.","response":shared_4,"explanation":"Wo? указує на місце, тому unter вимагає Dativ: der Stuhl → dem Stuhl.","example":"Der müde Hund schläft unter dem Stuhl.","exampleTranslation":"Втомлений пес спить під стільцем.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"chair","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Stuhl","gender":"masculine","exampleWord":"Stuhl"},"practiceSupport":{"label":"Wo? · значення","text":"під стільцем"}},
  "local-dative-unter-stuhl-ball": {"id":"local-dative-unter-stuhl-ball","targetId":"local-dative-unter-stuhl","type":"cloze","word":"unter dem Stuhl","translation":"під стільцем","promptText":"Der Hund sucht seinen Ball ___.","support":"Wo? Місце без напрямку.","response":shared_4,"explanation":"Wo? указує на місце, тому unter вимагає Dativ: der Stuhl → dem Stuhl.","example":"Der Hund sucht seinen Ball unter dem Stuhl.","exampleTranslation":"Пес шукає свій м’яч під стільцем.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"chair","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Stuhl","gender":"masculine","exampleWord":"Stuhl"},"practiceSupport":{"label":"Wo? · значення","text":"під стільцем"}},
  "local-dative-vor-haus-auto": {"id":"local-dative-vor-haus-auto","targetId":"local-dative-vor-haus","type":"cloze","word":"vor dem Haus","translation":"перед будинком","promptText":"Eine alte Bank steht ___.","support":"Wo? Місце без напрямку.","response":shared_5,"explanation":"Wo? указує на місце, тому vor вимагає Dativ: das Haus → dem Haus.","example":"Eine alte Bank steht vor dem Haus.","exampleTranslation":"Перед будинком стоїть стара лавка.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"house-front","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wo? · значення","text":"перед будинком"}},
  "local-dative-vor-haus-taxi": {"id":"local-dative-vor-haus-taxi","targetId":"local-dative-vor-haus","type":"cloze","word":"vor dem Haus","translation":"перед будинком","promptText":"Die Kinder warten ___.","support":"Wo? Місце без напрямку.","response":shared_5,"explanation":"Wo? указує на місце, тому vor вимагає Dativ: das Haus → dem Haus.","example":"Die Kinder warten vor dem Haus.","exampleTranslation":"Діти чекають перед будинком.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"house-front","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wo? · значення","text":"перед будинком"}},
  "local-dative-hinter-haus-garten": {"id":"local-dative-hinter-haus-garten","targetId":"local-dative-hinter-haus","type":"cloze","word":"hinter dem Haus","translation":"за будинком","promptText":"Der alte Wagen steht ___.","support":"Wo? Місце без напрямку.","response":shared_6,"explanation":"Wo? указує на місце, тому hinter вимагає Dativ: das Haus → dem Haus.","example":"Der alte Wagen steht hinter dem Haus.","exampleTranslation":"Старий автомобіль стоїть за будинком.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"house-behind","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wo? · значення","text":"за будинком"}},
  "local-dative-hinter-haus-fest": {"id":"local-dative-hinter-haus-fest","targetId":"local-dative-hinter-haus","type":"cloze","word":"hinter dem Haus","translation":"за будинком","promptText":"Mein Auto parkt ___.","support":"Wo? Місце без напрямку.","response":shared_6,"explanation":"Wo? указує на місце, тому hinter вимагає Dativ: das Haus → dem Haus.","example":"Mein Auto parkt hinter dem Haus.","exampleTranslation":"Моя машина припаркована за будинком.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"house-behind","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wo? · значення","text":"за будинком"}},
  "local-dative-neben-studentin-lehrer": {"id":"local-dative-neben-studentin-lehrer","targetId":"local-dative-neben-studentin","type":"cloze","word":"neben der Studentin","translation":"біля студентки","promptText":"Der Lehrer sitzt ___.","support":"Wo? Місце без напрямку.","response":shared_7,"explanation":"Wo? указує на місце, тому neben вимагає Dativ: die Studentin → der Studentin.","example":"Der Lehrer sitzt neben der Studentin und hilft ihr.","exampleTranslation":"Учитель сидить біля студентки і допомагає їй.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"people","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Studentin","gender":"feminine","exampleWord":"Studentin"},"practiceSupport":{"label":"Wo? · значення","text":"біля студентки"}},
  "local-dative-neben-studentin-junge": {"id":"local-dative-neben-studentin-junge","targetId":"local-dative-neben-studentin","type":"cloze","word":"neben der Studentin","translation":"біля студентки","promptText":"Der Junge sitzt ___.","support":"Wo? Місце без напрямку.","response":shared_7,"explanation":"Wo? указує на місце, тому neben вимагає Dativ: die Studentin → der Studentin.","example":"Der Junge sitzt neben der Studentin und lacht.","exampleTranslation":"Хлопець сидить біля студентки і сміється.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"people","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Studentin","gender":"feminine","exampleWord":"Studentin"},"practiceSupport":{"label":"Wo? · значення","text":"біля студентки"}},
  "local-dative-zwischen-fenstern-pflanze": {"id":"local-dative-zwischen-fenstern-pflanze","targetId":"local-dative-zwischen-fenstern","type":"cloze","word":"zwischen den Fenstern","translation":"між вікнами","promptText":"Ein großes Poster hängt ___.","support":"Wo? Місце без напрямку.","response":shared_8,"explanation":"Wo? указує на місце, тому zwischen вимагає Dativ множини: die Fenster → den Fenstern.","example":"Ein großes Poster hängt zwischen den Fenstern.","exampleTranslation":"Між вікнами висить великий плакат.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"windows","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Fenster","gender":"plural","exampleWord":"Fenstern"},"practiceSupport":{"label":"Wo? · значення","text":"між вікнами"}},
  "local-dative-zwischen-fenstern-stuhl": {"id":"local-dative-zwischen-fenstern-stuhl","targetId":"local-dative-zwischen-fenstern","type":"cloze","word":"zwischen den Fenstern","translation":"між вікнами","promptText":"Ein Spiegel hängt ___.","support":"Wo? Місце без напрямку.","response":shared_8,"explanation":"Wo? указує на місце, тому zwischen вимагає Dativ множини: die Fenster → den Fenstern.","example":"Ein Spiegel hängt zwischen den Fenstern.","exampleTranslation":"Між вікнами висить дзеркало.","category":"LOKALE PRÄPOSITIONEN · WO?","scene":{"kind":"windows","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Fenster","gender":"plural","exampleWord":"Fenstern"},"practiceSupport":{"label":"Wo? · значення","text":"між вікнами"}},
  "local-accusative-in-schublade": {"id":"local-accusative-in-schublade","targetId":"local-accusative-in-schublade","type":"cloze","word":"in die Schublade","translation":"у шухляду","promptText":"Er legt das Buch ___.","support":"Wohin? Напрямок до місця.","response":shared_9,"explanation":"Wohin? указує на напрямок, тому in вимагає Akkusativ: die Schublade → die Schublade.","example":"Sie legt das Heft in die Schublade.","exampleTranslation":"Вона кладе зошит у шухляду.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"drawer","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Schublade","gender":"feminine","exampleWord":"Schublade"},"practiceSupport":{"label":"Wohin? · значення","text":"у шухляду"}},
  "local-accusative-an-wand": {"id":"local-accusative-an-wand","targetId":"local-accusative-an-wand","type":"cloze","word":"an die Wand","translation":"на стіну","promptText":"Er hängt das Bild ___.","support":"Wohin? Напрямок до місця.","response":shared_10,"explanation":"Картину переміщують на стіну, тому an вимагає Akkusativ: die Wand → die Wand.","example":"Ich hänge das Poster an die Wand.","exampleTranslation":"Я вішаю плакат на стіну.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"wall","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Wohin? · значення","text":"на стіну"}},
  "local-accusative-auf-tisch": {"id":"local-accusative-auf-tisch","targetId":"local-accusative-auf-tisch","type":"cloze","word":"auf den Tisch","translation":"на стіл","promptText":"Ich stelle die Vase ___.","support":"Wohin? Напрямок до місця.","response":shared_11,"explanation":"Вазу ставлять на поверхню, тому auf вимагає Akkusativ: der Tisch → den Tisch.","example":"Stell bitte die Gläser auf den Tisch.","exampleTranslation":"Будь ласка, постав склянки на стіл.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"table","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Wohin? · значення","text":"на стіл"}},
  "local-accusative-ueber-bett": {"id":"local-accusative-ueber-bett","targetId":"local-accusative-ueber-bett","type":"cloze","word":"über das Bett","translation":"над ліжко","promptText":"Ich hänge die Lampe ___.","support":"Wohin? Напрямок до місця.","response":shared_12,"explanation":"Лампу переміщують на нове місце, тому über вимагає Akkusativ: das Bett → das Bett.","example":"Der Vater hängt die Lampe über das Bett.","exampleTranslation":"Тато вішає лампу над ліжком.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"bed","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Bett","gender":"neuter","exampleWord":"Bett"},"practiceSupport":{"label":"Wohin? · значення","text":"над ліжко"}},
  "local-accusative-unter-stuhl": {"id":"local-accusative-unter-stuhl","targetId":"local-accusative-unter-stuhl","type":"cloze","word":"unter den Stuhl","translation":"під стілець","promptText":"Der Hund legt sich ___.","support":"Wohin? Напрямок до місця.","response":shared_13,"explanation":"Собака переміщується туди, тому unter вимагає Akkusativ: der Stuhl → den Stuhl.","example":"Bei Gewitter läuft der Hund unter den Stuhl.","exampleTranslation":"Під час грози пес ховається під стілець.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"chair","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Stuhl","gender":"masculine","exampleWord":"Stuhl"},"practiceSupport":{"label":"Wohin? · значення","text":"під стілець"}},
  "local-accusative-vor-haus": {"id":"local-accusative-vor-haus","targetId":"local-accusative-vor-haus","type":"cloze","word":"vor das Haus","translation":"перед будинком","promptText":"Wir stellen die Bank ___.","support":"Wohin? Напрямок до місця.","response":shared_14,"explanation":"Лавку переміщують на це місце, тому vor вимагає Akkusativ: das Haus → das Haus.","example":"Der Nachbar stellt die Bank vor das Haus.","exampleTranslation":"Сусід ставить лавку перед будинком.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"house-front","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wohin? · значення","text":"перед будинком"}},
  "local-accusative-hinter-haus": {"id":"local-accusative-hinter-haus","targetId":"local-accusative-hinter-haus","type":"cloze","word":"hinter das Haus","translation":"за будинок","promptText":"Wir fahren das Auto ___.","support":"Wohin? Напрямок до місця.","response":shared_15,"explanation":"Автомобіль переміщують до місця призначення, тому hinter вимагає Akkusativ: das Haus → das Haus.","example":"Fahr bitte hinter das Haus.","exampleTranslation":"Будь ласка, їдь за будинок.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"house-behind","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wohin? · значення","text":"за будинок"}},
  "local-accusative-neben-studentin": {"id":"local-accusative-neben-studentin","targetId":"local-accusative-neben-studentin","type":"cloze","word":"neben die Studentin","translation":"біля студентки","promptText":"Er setzt sich ___.","support":"Wohin? Напрямок до місця.","response":shared_16,"explanation":"Він сідає на нове місце, тому neben вимагає Akkusativ: die Studentin → die Studentin.","example":"Der Lehrer setzt sich neben die Studentin.","exampleTranslation":"Вчитель сідає біля студентки.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"people","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Studentin","gender":"feminine","exampleWord":"Studentin"},"practiceSupport":{"label":"Wohin? · значення","text":"біля студентки"}},
  "local-accusative-zwischen-fenster": {"id":"local-accusative-zwischen-fenster","targetId":"local-accusative-zwischen-fenster","type":"cloze","word":"zwischen die Fenster","translation":"між вікна","promptText":"Ich hänge das Bild ___.","support":"Wohin? Напрямок до місця.","response":shared_17,"explanation":"Картину переміщують на нове місце, тому zwischen вимагає Akkusativ множини: die Fenster → die Fenster.","example":"Häng den Spiegel zwischen die Fenster.","exampleTranslation":"Повісь дзеркало між вікнами.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"windows","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Fenster","gender":"plural","exampleWord":"Fenster"},"practiceSupport":{"label":"Wohin? · значення","text":"між вікна"}},
  "local-accusative-in-schublade-quittung": {"id":"local-accusative-in-schublade-quittung","targetId":"local-accusative-in-schublade","type":"cloze","word":"in die Schublade","translation":"у шухляду","promptText":"Ich lege das alte Heft ___.","support":"Wohin? Напрямок до місця.","response":shared_9,"explanation":"Wohin? указує на напрямок, тому in вимагає Akkusativ: die Schublade → die Schublade.","example":"Ich lege das alte Heft in die Schublade.","exampleTranslation":"Я кладу старий зошит у шухляду.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"drawer","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Schublade","gender":"feminine","exampleWord":"Schublade"},"practiceSupport":{"label":"Wohin? · значення","text":"у шухляду"}},
  "local-accusative-in-schublade-karte": {"id":"local-accusative-in-schublade-karte","targetId":"local-accusative-in-schublade","type":"cloze","word":"in die Schublade","translation":"у шухляду","promptText":"Sie legt das Buch ___.","support":"Wohin? Напрямок до місця.","response":shared_9,"explanation":"Wohin? указує на напрямок, тому in вимагає Akkusativ: die Schublade → die Schublade.","example":"Sie legt das Buch abends in die Schublade.","exampleTranslation":"Вона ввечері кладе книжку в шухляду.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"drawer","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Schublade","gender":"feminine","exampleWord":"Schublade"},"practiceSupport":{"label":"Wohin? · значення","text":"у шухляду"}},
  "local-accusative-an-wand-plakate": {"id":"local-accusative-an-wand-plakate","targetId":"local-accusative-an-wand","type":"cloze","word":"an die Wand","translation":"на стіну","promptText":"Die Schülerin hängt die Plakate ___.","support":"Wohin? Напрямок до місця.","response":shared_10,"explanation":"Wohin? указує на напрямок, тому an вимагає Akkusativ: die Wand → die Wand.","example":"Die Schülerin hängt die bunten Plakate an die Wand.","exampleTranslation":"Учениця вішає яскраві плакати на стіну.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"wall","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Wohin? · значення","text":"на стіну"}},
  "local-accusative-an-wand-karte": {"id":"local-accusative-an-wand-karte","targetId":"local-accusative-an-wand","type":"cloze","word":"an die Wand","translation":"на стіну","promptText":"Wir hängen die Karte ___.","support":"Wohin? Напрямок до місця.","response":shared_10,"explanation":"Wohin? указує на напрямок, тому an вимагає Akkusativ: die Wand → die Wand.","example":"Wir hängen die große Karte an die Wand.","exampleTranslation":"Ми вішаємо велику карту на стіну.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"wall","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Wohin? · значення","text":"на стіну"}},
  "local-accusative-auf-tisch-teller": {"id":"local-accusative-auf-tisch-teller","targetId":"local-accusative-auf-tisch","type":"cloze","word":"auf den Tisch","translation":"на стіл","promptText":"Ich stelle den Teller ___.","support":"Wohin? Напрямок до місця.","response":shared_11,"explanation":"Wohin? указує на напрямок, тому auf вимагає Akkusativ: der Tisch → den Tisch.","example":"Ich stelle den Teller vorsichtig auf den Tisch.","exampleTranslation":"Я обережно ставлю тарілку на стіл.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"table","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Wohin? · значення","text":"на стіл"}},
  "local-accusative-auf-tisch-schluessel": {"id":"local-accusative-auf-tisch-schluessel","targetId":"local-accusative-auf-tisch","type":"cloze","word":"auf den Tisch","translation":"на стіл","promptText":"Ich stelle die Blumen ___.","support":"Wohin? Напрямок до місця.","response":shared_11,"explanation":"Wohin? указує на напрямок, тому auf вимагає Akkusativ: der Tisch → den Tisch.","example":"Ich stelle die Blumen bitte auf den Tisch.","exampleTranslation":"Будь ласка, я ставлю квіти на стіл.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"table","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Wohin? · значення","text":"на стіл"}},
  "local-accusative-ueber-bett-handtuch": {"id":"local-accusative-ueber-bett-handtuch","targetId":"local-accusative-ueber-bett","type":"cloze","word":"über das Bett","translation":"над ліжко","promptText":"Die Mutter legt die Decke ___.","support":"Wohin? Напрямок до місця.","response":shared_12,"explanation":"Wohin? указує на напрямок, тому über вимагає Akkusativ: das Bett → das Bett.","example":"Die Mutter legt die Decke abends über das Bett.","exampleTranslation":"Мама ввечері кладе ковдру над ліжко.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"bed","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Bett","gender":"neuter","exampleWord":"Bett"},"practiceSupport":{"label":"Wohin? · значення","text":"над ліжко"}},
  "local-accusative-ueber-bett-jacke": {"id":"local-accusative-ueber-bett-jacke","targetId":"local-accusative-ueber-bett","type":"cloze","word":"über das Bett","translation":"над ліжко","promptText":"Ich hänge die neue Lampe ___.","support":"Wohin? Напрямок до місця.","response":shared_12,"explanation":"Wohin? указує на напрямок, тому über вимагає Akkusativ: das Bett → das Bett.","example":"Ich hänge die neue Lampe über das Bett.","exampleTranslation":"Я вішаю нову лампу над ліжко.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"bed","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Bett","gender":"neuter","exampleWord":"Bett"},"practiceSupport":{"label":"Wohin? · значення","text":"над ліжко"}},
  "local-accusative-unter-stuhl-katze": {"id":"local-accusative-unter-stuhl-katze","targetId":"local-accusative-unter-stuhl","type":"cloze","word":"unter den Stuhl","translation":"під стілець","promptText":"Der Hund flüchtet ___.","support":"Wohin? Напрямок до місця.","response":shared_13,"explanation":"Wohin? указує на напрямок, тому unter вимагає Akkusativ: der Stuhl → den Stuhl.","example":"Der Hund flüchtet schnell unter den Stuhl.","exampleTranslation":"Пес швидко ховається під стілець.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"chair","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Stuhl","gender":"masculine","exampleWord":"Stuhl"},"practiceSupport":{"label":"Wohin? · значення","text":"під стілець"}},
  "local-accusative-unter-stuhl-ball": {"id":"local-accusative-unter-stuhl-ball","targetId":"local-accusative-unter-stuhl","type":"cloze","word":"unter den Stuhl","translation":"під стілець","promptText":"Der Hund schleicht ___.","support":"Wohin? Напрямок до місця.","response":shared_13,"explanation":"Wohin? указує на напрямок, тому unter вимагає Akkusativ: der Stuhl → den Stuhl.","example":"Der Hund schleicht leise unter den Stuhl.","exampleTranslation":"Пес тихо підкрадається під стілець.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"chair","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Stuhl","gender":"masculine","exampleWord":"Stuhl"},"practiceSupport":{"label":"Wohin? · значення","text":"під стілець"}},
  "local-accusative-vor-haus-fahrraeder": {"id":"local-accusative-vor-haus-fahrraeder","targetId":"local-accusative-vor-haus","type":"cloze","word":"vor das Haus","translation":"перед будинком","promptText":"Die Kinder stellen die Bank ___.","support":"Wohin? Напрямок до місця.","response":shared_14,"explanation":"Wohin? указує на напрямок, тому vor вимагає Akkusativ: das Haus → das Haus.","example":"Die Kinder stellen die Bank abends vor das Haus.","exampleTranslation":"Діти ввечері ставлять лавку перед будинком.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"house-front","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wohin? · значення","text":"перед будинком"}},
  "local-accusative-vor-haus-hund": {"id":"local-accusative-vor-haus-hund","targetId":"local-accusative-vor-haus","type":"cloze","word":"vor das Haus","translation":"перед будинком","promptText":"Der Hund läuft ___.","support":"Wohin? Напрямок до місця.","response":shared_14,"explanation":"Wohin? указує на напрямок, тому vor вимагає Akkusativ: das Haus → das Haus.","example":"Der Hund läuft schnell vor das Haus.","exampleTranslation":"Пес швидко біжить перед будинком.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"house-front","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wohin? · значення","text":"перед будинком"}},
  "local-accusative-hinter-haus-auto": {"id":"local-accusative-hinter-haus-auto","targetId":"local-accusative-hinter-haus","type":"cloze","word":"hinter das Haus","translation":"за будинок","promptText":"Er fährt das Auto langsam ___.","support":"Wohin? Напрямок до місця.","response":shared_15,"explanation":"Wohin? указує на напрямок, тому hinter вимагає Akkusativ: das Haus → das Haus.","example":"Er fährt das Auto langsam hinter das Haus.","exampleTranslation":"Він повільно заїжджає машиною за будинок.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"house-behind","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wohin? · значення","text":"за будинок"}},
  "local-accusative-hinter-haus-katze": {"id":"local-accusative-hinter-haus-katze","targetId":"local-accusative-hinter-haus","type":"cloze","word":"hinter das Haus","translation":"за будинок","promptText":"Die Nachbarin fährt das Auto ___.","support":"Wohin? Напрямок до місця.","response":shared_15,"explanation":"Wohin? указує на напрямок, тому hinter вимагає Akkusativ: das Haus → das Haus.","example":"Die Nachbarin fährt das Auto hinter das Haus.","exampleTranslation":"Сусідка заїжджає машиною за будинок.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"house-behind","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Haus","gender":"neuter","exampleWord":"Haus"},"practiceSupport":{"label":"Wohin? · значення","text":"за будинок"}},
  "local-accusative-neben-studentin-ich": {"id":"local-accusative-neben-studentin-ich","targetId":"local-accusative-neben-studentin","type":"cloze","word":"neben die Studentin","translation":"біля студентки","promptText":"Ich setze mich ___, weil noch ein Platz frei ist.","support":"Wohin? Напрямок до місця.","response":shared_16,"explanation":"Wohin? указує на напрямок, тому neben вимагає Akkusativ: die Studentin → die Studentin.","example":"Ich setze mich neben die Studentin, weil noch ein Platz frei ist.","exampleTranslation":"Я сідаю біля студентки, бо ще є вільне місце.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"people","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Studentin","gender":"feminine","exampleWord":"Studentin"},"practiceSupport":{"label":"Wohin? · значення","text":"біля студентки"}},
  "local-accusative-neben-studentin-junge": {"id":"local-accusative-neben-studentin-junge","targetId":"local-accusative-neben-studentin","type":"cloze","word":"neben die Studentin","translation":"біля студентки","promptText":"Der Junge setzt sich ___.","support":"Wohin? Напрямок до місця.","response":shared_16,"explanation":"Wohin? указує на напрямок, тому neben вимагає Akkusativ: die Studentin → die Studentin.","example":"Der Junge setzt sich schnell neben die Studentin.","exampleTranslation":"Хлопець швидко сідає біля студентки.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"people","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Studentin","gender":"feminine","exampleWord":"Studentin"},"practiceSupport":{"label":"Wohin? · значення","text":"біля студентки"}},
  "local-accusative-zwischen-fenster-blume": {"id":"local-accusative-zwischen-fenster-blume","targetId":"local-accusative-zwischen-fenster","type":"cloze","word":"zwischen die Fenster","translation":"між вікна","promptText":"Der Schüler hängt das neue Bild ___.","support":"Wohin? Напрямок до місця.","response":shared_17,"explanation":"Wohin? указує на напрямок, тому zwischen вимагає Akkusativ множини: die Fenster → die Fenster.","example":"Der Schüler hängt das neue Bild zwischen die Fenster.","exampleTranslation":"Учень вішає нову картину між вікна.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"windows","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Fenster","gender":"plural","exampleWord":"Fenster"},"practiceSupport":{"label":"Wohin? · значення","text":"між вікна"}},
  "local-accusative-zwischen-fenster-girlande": {"id":"local-accusative-zwischen-fenster-girlande","targetId":"local-accusative-zwischen-fenster","type":"cloze","word":"zwischen die Fenster","translation":"між вікна","promptText":"Wir hängen das große Plakat ___.","support":"Wohin? Напрямок до місця.","response":shared_17,"explanation":"Wohin? указує на напрямок, тому zwischen вимагає Akkusativ множини: die Fenster → die Fenster.","example":"Wir hängen das große Plakat zwischen die Fenster.","exampleTranslation":"Ми вішаємо великий плакат між вікна.","category":"LOKALE PRÄPOSITIONEN · WOHIN?","scene":{"kind":"windows","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Fenster","gender":"plural","exampleWord":"Fenster"},"practiceSupport":{"label":"Wohin? · значення","text":"між вікна"}},
  "local-contrast-vase": {"id":"local-contrast-vase","targetId":"local-contrast-vase","type":"cloze","word":"Ich stelle die Vase auf den Tisch.","translation":"Я ставлю вазу на стіл.","gap":"auf den Tisch","gloss":"ваза · стіл","response":shared_11,"explanation":"Stellen відповідає на Wohin?, тому вживаємо auf + Akkusativ: auf den Tisch.","example":"Ich stelle die Vase auf den Tisch, damit alle sie sehen.","exampleTranslation":"Я ставлю вазу на стіл, щоб її бачили всі.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"table","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Значення","text":"ваза · стіл"},"promptText":"Ich stelle die Vase ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-vase-position": {"id":"local-contrast-vase-position","targetId":"local-contrast-vase-position","type":"cloze","word":"Die Vase steht auf dem Tisch.","translation":"Ваза стоїть на столі.","gap":"auf dem Tisch","gloss":"ваза · стіл","response":shared_2,"explanation":"Stehen відповідає на Wo?, тому вживаємо auf + Dativ: auf dem Tisch.","example":"Die Vase steht auf dem Tisch, neben den Blumen.","exampleTranslation":"Ваза стоїть на столі, поруч із квітами.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"table","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Значення","text":"ваза · стіл"},"promptText":"Die Vase steht ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-picture": {"id":"local-contrast-picture","targetId":"local-contrast-picture","type":"cloze","word":"Er hängt das Bild an die Wand.","translation":"Він вішає картину на стіну.","gap":"an die Wand","gloss":"картина · стіна","response":shared_10,"explanation":"Hängen тут описує переміщення на стіну, тому an вимагає Akkusativ.","example":"Er hängt das Bild an die Wand, weil es ihm gefällt.","exampleTranslation":"Він вішає картину на стіну, бо вона йому подобається.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"wall","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Значення","text":"картина · стіна"},"promptText":"Er hängt das Bild ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-picture-position": {"id":"local-contrast-picture-position","targetId":"local-contrast-picture-position","type":"cloze","word":"Das Bild hängt an der Wand.","translation":"Картина висить на стіні.","gap":"an der Wand","gloss":"картина · стіна","response":shared_1,"explanation":"Hängen тут описує нерухоме розташування, тому an вимагає Dativ.","example":"Das Bild hängt an der Wand, direkt neben der Tür.","exampleTranslation":"Картина висить на стіні, прямо біля дверей.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"wall","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Значення","text":"картина · стіна"},"promptText":"Das Bild hängt ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-key": {"id":"local-contrast-key","targetId":"local-contrast-key","type":"cloze","word":"Sie legt den Schlüssel in die Tasche.","translation":"Вона кладе ключ у сумку.","gap":"in die Tasche","gloss":"ключ · сумка","response":shared_18,"explanation":"Legen відповідає на Wohin?, тому in вимагає Akkusativ: in die Tasche.","example":"Sie legt den Schlüssel in die Tasche, bevor sie geht.","exampleTranslation":"Вона кладе ключ у сумку, перш ніж піти.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"bag","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"practiceSupport":{"label":"Значення","text":"ключ · сумка"},"promptText":"Sie legt den Schlüssel ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-key-position": {"id":"local-contrast-key-position","targetId":"local-contrast-key-position","type":"cloze","word":"Der Schlüssel ist in der Tasche.","translation":"Ключ у сумці.","gap":"in der Tasche","gloss":"ключ · сумка","response":shared_19,"explanation":"Sein відповідає на Wo?, тому in вимагає Dativ: in der Tasche.","example":"Der Schlüssel ist in der Tasche, nicht im Auto.","exampleTranslation":"Ключ у сумці, а не в машині.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"bag","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"practiceSupport":{"label":"Значення","text":"ключ · сумка"},"promptText":"Der Schlüssel ist ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-sofa": {"id":"local-contrast-sofa","targetId":"local-contrast-sofa","type":"cloze","word":"Ich setze mich auf das Sofa.","translation":"Я сідаю на диван.","gap":"auf das Sofa","gloss":"диван","response":shared_20,"explanation":"Sich setzen описує переміщення на сидіння, тому auf вимагає Akkusativ.","example":"Ich setze mich auf das Sofa, weil ich müde bin.","exampleTranslation":"Я сідаю на диван, бо я втомився.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"sofa","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Sofa","gender":"neuter","exampleWord":"Sofa"},"practiceSupport":{"label":"Значення","text":"диван"},"promptText":"Ich setze mich ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-sofa-position": {"id":"local-contrast-sofa-position","targetId":"local-contrast-sofa-position","type":"cloze","word":"Ich sitze auf dem Sofa.","translation":"Я сиджу на дивані.","gap":"auf dem Sofa","gloss":"диван","response":shared_21,"explanation":"Sitzen описує розташування, тому auf вимагає Dativ.","example":"Ich sitze auf dem Sofa und lese.","exampleTranslation":"Я сиджу на дивані й читаю.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"sofa","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Sofa","gender":"neuter","exampleWord":"Sofa"},"practiceSupport":{"label":"Значення","text":"диван"},"promptText":"Ich sitze ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-vase-teller": {"id":"local-contrast-vase-teller","targetId":"local-contrast-vase","type":"cloze","word":"Er legt den Teller auf den Tisch.","translation":"Він кладе тарілку на стіл.","gap":"auf den Tisch","gloss":"тарілка · стіл","response":shared_11,"explanation":"Legen відповідає на Wohin?, тому auf вимагає Akkusativ: auf den Tisch.","example":"Er legt den Teller auf den Tisch, bevor er isst.","exampleTranslation":"Він кладе тарілку на стіл, перш ніж їсти.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"table","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Значення","text":"тарілка · стіл"},"promptText":"Er legt den Teller ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-vase-glas": {"id":"local-contrast-vase-glas","targetId":"local-contrast-vase","type":"cloze","word":"Sie stellt das Glas auf den Tisch.","translation":"Вона ставить склянку на стіл.","gap":"auf den Tisch","gloss":"склянка · стіл","response":shared_11,"explanation":"Stellen відповідає на Wohin?, тому auf вимагає Akkusativ: auf den Tisch.","example":"Sie stellt das Glas auf den Tisch und trinkt.","exampleTranslation":"Вона ставить склянку на стіл і п’є.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"table","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Значення","text":"склянка · стіл"},"promptText":"Sie stellt das Glas ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-vase-position-geschirr": {"id":"local-contrast-vase-position-geschirr","targetId":"local-contrast-vase-position","type":"cloze","word":"Das Geschirr steht noch auf dem Tisch.","translation":"Посуд ще стоїть на столі.","gap":"auf dem Tisch","gloss":"посуд · стіл","response":shared_2,"explanation":"Stehen відповідає на Wo?, тому auf вимагає Dativ: auf dem Tisch.","example":"Das Geschirr steht noch auf dem Tisch, aber es ist schon gespült.","exampleTranslation":"Посуд ще стоїть на столі, але він уже помитий.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"table","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Значення","text":"посуд · стіл"},"promptText":"Das Geschirr steht noch ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-vase-position-schultasche": {"id":"local-contrast-vase-position-schultasche","targetId":"local-contrast-vase-position","type":"cloze","word":"Die Blumen stehen auf dem Tisch.","translation":"Квіти стоять на столі.","gap":"auf dem Tisch","gloss":"квіти · стіл","response":shared_2,"explanation":"Stehen відповідає на Wo?, тому auf вимагає Dativ: auf dem Tisch.","example":"Die Blumen stehen auf dem Tisch und duften.","exampleTranslation":"Квіти стоять на столі й пахнуть.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"table","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Значення","text":"квіти · стіл"},"promptText":"Die Blumen stehen ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-picture-plakate": {"id":"local-contrast-picture-plakate","targetId":"local-contrast-picture","type":"cloze","word":"Die Schülerin hängt die Plakate an die Wand.","translation":"Учениця вішає плакати на стіну.","gap":"an die Wand","gloss":"плакати · стіна","response":shared_10,"explanation":"Hängen тут описує переміщення на стіну, тому an вимагає Akkusativ.","example":"Die Schülerin hängt die Plakate an die Wand und lächelt.","exampleTranslation":"Учениця вішає плакати на стіну і посміхається.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"wall","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Значення","text":"плакати · стіна"},"promptText":"Die Schülerin hängt die Plakate ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-picture-karte": {"id":"local-contrast-picture-karte","targetId":"local-contrast-picture","type":"cloze","word":"Wir hängen die Karte an die Wand.","translation":"Ми вішаємо карту на стіну.","gap":"an die Wand","gloss":"карта · стіна","response":shared_10,"explanation":"Hängen тут описує переміщення на стіну, тому an вимагає Akkusativ.","example":"Wir hängen die Karte an die Wand, weil sie schön ist.","exampleTranslation":"Ми вішаємо карту на стіну, бо вона гарна.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"wall","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Значення","text":"карта · стіна"},"promptText":"Wir hängen die Karte ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-picture-position-plakate": {"id":"local-contrast-picture-position-plakate","targetId":"local-contrast-picture-position","type":"cloze","word":"Die Plakate hängen an der Wand.","translation":"Плакати висять на стіні.","gap":"an der Wand","gloss":"плакати · стіна","response":shared_1,"explanation":"Hängen тут описує нерухоме розташування, тому an вимагає Dativ.","example":"Die Plakate hängen an der Wand im Klassenzimmer.","exampleTranslation":"Плакати висять на стіні в класі.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"wall","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Значення","text":"плакати · стіна"},"promptText":"Die Plakate hängen ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-picture-position-tafel": {"id":"local-contrast-picture-position-tafel","targetId":"local-contrast-picture-position","type":"cloze","word":"Die Tafel hängt an der Wand.","translation":"Дошка висить на стіні.","gap":"an der Wand","gloss":"дошка · стіна","response":shared_1,"explanation":"Hängen тут описує нерухоме розташування, тому an вимагає Dativ.","example":"Die Tafel hängt an der Wand, direkt neben der Tür.","exampleTranslation":"Дошка висить на стіні, прямо біля дверей.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"wall","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Значення","text":"дошка · стіна"},"promptText":"Die Tafel hängt ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-key-geld": {"id":"local-contrast-key-geld","targetId":"local-contrast-key","type":"cloze","word":"Ich stecke den Schlüssel in die Tasche.","translation":"Я кладу ключ у сумку.","gap":"in die Tasche","gloss":"ключ · сумка","response":shared_18,"explanation":"Stecken відповідає на Wohin?, тому in вимагає Akkusativ: in die Tasche.","example":"Ich stecke den Schlüssel in die Tasche, damit ich ihn nicht verliere.","exampleTranslation":"Я кладу ключ у сумку, щоб його не загубити.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"bag","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"practiceSupport":{"label":"Значення","text":"ключ · сумка"},"promptText":"Ich stecke den Schlüssel ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-key-handy": {"id":"local-contrast-key-handy","targetId":"local-contrast-key","type":"cloze","word":"Er legt den Schlüssel in die Tasche.","translation":"Він кладе ключ у сумку.","gap":"in die Tasche","gloss":"ключ · сумка","response":shared_18,"explanation":"Legen відповідає на Wohin?, тому in вимагає Akkusativ: in die Tasche.","example":"Er legt den Schlüssel in die Tasche, bevor er das Haus verlässt.","exampleTranslation":"Він кладе ключ у сумку, перш ніж вийти з дому.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"bag","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"practiceSupport":{"label":"Значення","text":"ключ · сумка"},"promptText":"Er legt den Schlüssel ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-key-position-brille": {"id":"local-contrast-key-position-brille","targetId":"local-contrast-key-position","type":"cloze","word":"Der Schlüssel liegt in der Tasche.","translation":"Ключ лежить у сумці.","gap":"in der Tasche","gloss":"ключ · сумка","response":shared_19,"explanation":"Liegen відповідає на Wo?, тому in вимагає Dativ: in der Tasche.","example":"Der Schlüssel liegt in der Tasche, nicht auf dem Tisch.","exampleTranslation":"Ключ лежить у сумці, а не на столі.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"bag","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"practiceSupport":{"label":"Значення","text":"ключ · сумка"},"promptText":"Der Schlüssel liegt ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-key-position-handy": {"id":"local-contrast-key-position-handy","targetId":"local-contrast-key-position","type":"cloze","word":"Der Schlüssel ist noch in der Tasche.","translation":"Ключ ще в сумці.","gap":"in der Tasche","gloss":"ключ · сумка","response":shared_19,"explanation":"Sein відповідає на Wo?, тому in вимагає Dativ: in der Tasche.","example":"Der Schlüssel ist noch in der Tasche, nicht in der Küche.","exampleTranslation":"Ключ ще в сумці, а не на кухні.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"bag","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"practiceSupport":{"label":"Значення","text":"ключ · сумка"},"promptText":"Der Schlüssel ist noch ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-sofa-zusammen": {"id":"local-contrast-sofa-zusammen","targetId":"local-contrast-sofa","type":"cloze","word":"Wir setzen uns auf das Sofa.","translation":"Ми сідаємо на диван.","gap":"auf das Sofa","gloss":"диван","response":shared_20,"explanation":"Sich setzen описує переміщення на сидіння, тому auf вимагає Akkusativ.","example":"Wir setzen uns auf das Sofa und sehen fern.","exampleTranslation":"Ми сідаємо на диван і дивимося телевізор.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"sofa","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Sofa","gender":"neuter","exampleWord":"Sofa"},"practiceSupport":{"label":"Значення","text":"диван"},"promptText":"Wir setzen uns ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-sofa-hund": {"id":"local-contrast-sofa-hund","targetId":"local-contrast-sofa","type":"cloze","word":"Der Junge springt auf das Sofa.","translation":"Хлопець стрибає на диван.","gap":"auf das Sofa","gloss":"диван","response":shared_20,"explanation":"Springen описує рух на поверхню, тому auf вимагає Akkusativ.","example":"Der Junge springt auf das Sofa und lacht.","exampleTranslation":"Хлопець стрибає на диван і сміється.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"sofa","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Sofa","gender":"neuter","exampleWord":"Sofa"},"practiceSupport":{"label":"Значення","text":"диван"},"promptText":"Der Junge springt ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-sofa-position-katze": {"id":"local-contrast-sofa-position-katze","targetId":"local-contrast-sofa-position","type":"cloze","word":"Die Oma sitzt auf dem Sofa.","translation":"Бабуся сидить на дивані.","gap":"auf dem Sofa","gloss":"диван","response":shared_21,"explanation":"Sitzen описує розташування, тому auf вимагає Dativ.","example":"Die Oma sitzt auf dem Sofa und strickt.","exampleTranslation":"Бабуся сидить на дивані й в’яже.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"sofa","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Sofa","gender":"neuter","exampleWord":"Sofa"},"practiceSupport":{"label":"Значення","text":"диван"},"promptText":"Die Oma sitzt ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-sofa-position-wir": {"id":"local-contrast-sofa-position-wir","targetId":"local-contrast-sofa-position","type":"cloze","word":"Wir sitzen auf dem Sofa.","translation":"Ми сидимо на дивані.","gap":"auf dem Sofa","gloss":"диван","response":shared_21,"explanation":"Sitzen описує розташування, тому auf вимагає Dativ.","example":"Wir sitzen auf dem Sofa und essen Kuchen.","exampleTranslation":"Ми сидимо на дивані й їмо пиріг.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"sofa","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Sofa","gender":"neuter","exampleWord":"Sofa"},"practiceSupport":{"label":"Значення","text":"диван"},"promptText":"Wir sitzen ___.","practiceVariants":false,"cueAfterCheck":true},
  "local-contrast-vase#2": {"id":"local-contrast-vase","targetId":"local-contrast-vase","type":"sentence-build","word":"Ich stelle die Vase auf den Tisch.","translation":"Я ставлю вазу на стіл.","gap":"auf den Tisch","gloss":"ваза · стіл","response":{"mode":"text","scope":"sentence","accepted":["Ich stelle die Vase auf den Tisch."],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Stellen відповідає на Wohin?, тому вживаємо auf + Akkusativ: auf den Tisch.","example":"Ich stelle die Vase auf den Tisch, damit alle sie sehen.","exampleTranslation":"Я ставлю вазу на стіл, щоб її бачили всі.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"table","motion":true},"cue":"Wohin?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Wohin? · значення","text":"Я ставлю вазу на стіл."},"promptText":"Я ставлю вазу на стіл."},
  "local-contrast-vase-position#2": {"id":"local-contrast-vase-position","targetId":"local-contrast-vase-position","type":"sentence-build","word":"Die Vase steht auf dem Tisch.","translation":"Ваза стоїть на столі.","gap":"auf dem Tisch","gloss":"ваза · стіл","response":{"mode":"text","scope":"sentence","accepted":["Die Vase steht auf dem Tisch."],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Stehen відповідає на Wo?, тому вживаємо auf + Dativ: auf dem Tisch.","example":"Die Vase steht auf dem Tisch, neben den Blumen.","exampleTranslation":"Ваза стоїть на столі, поруч із квітами.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"table","motion":false},"cue":"Wo?","noun":{"article":"der","word":"Tisch","gender":"masculine","exampleWord":"Tisch"},"practiceSupport":{"label":"Wo? · значення","text":"Ваза стоїть на столі."},"promptText":"Ваза стоїть на столі."},
  "local-contrast-picture#2": {"id":"local-contrast-picture","targetId":"local-contrast-picture","type":"sentence-build","word":"Er hängt das Bild an die Wand.","translation":"Він вішає картину на стіну.","gap":"an die Wand","gloss":"картина · стіна","response":{"mode":"text","scope":"sentence","accepted":["Er hängt das Bild an die Wand."],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Hängen тут описує переміщення на стіну, тому an вимагає Akkusativ.","example":"Er hängt das Bild an die Wand, weil es ihm gefällt.","exampleTranslation":"Він вішає картину на стіну, бо вона йому подобається.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"wall","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Wohin? · значення","text":"Він вішає картину на стіну."},"promptText":"Він вішає картину на стіну."},
  "local-contrast-picture-position#2": {"id":"local-contrast-picture-position","targetId":"local-contrast-picture-position","type":"sentence-build","word":"Das Bild hängt an der Wand.","translation":"Картина висить на стіні.","gap":"an der Wand","gloss":"картина · стіна","response":{"mode":"text","scope":"sentence","accepted":["Das Bild hängt an der Wand."],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Hängen тут описує нерухоме розташування, тому an вимагає Dativ.","example":"Das Bild hängt an der Wand, direkt neben der Tür.","exampleTranslation":"Картина висить на стіні, прямо біля дверей.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"wall","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Wand","gender":"feminine","exampleWord":"Wand"},"practiceSupport":{"label":"Wo? · значення","text":"Картина висить на стіні."},"promptText":"Картина висить на стіні."},
  "local-contrast-key#2": {"id":"local-contrast-key","targetId":"local-contrast-key","type":"sentence-build","word":"Sie legt den Schlüssel in die Tasche.","translation":"Вона кладе ключ у сумку.","gap":"in die Tasche","gloss":"ключ · сумка","response":{"mode":"text","scope":"sentence","accepted":["Sie legt den Schlüssel in die Tasche."],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Legen відповідає на Wohin?, тому in вимагає Akkusativ: in die Tasche.","example":"Sie legt den Schlüssel in die Tasche, bevor sie geht.","exampleTranslation":"Вона кладе ключ у сумку, перш ніж піти.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"bag","motion":true},"cue":"Wohin?","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"practiceSupport":{"label":"Wohin? · значення","text":"Вона кладе ключ у сумку."},"promptText":"Вона кладе ключ у сумку."},
  "local-contrast-key-position#2": {"id":"local-contrast-key-position","targetId":"local-contrast-key-position","type":"sentence-build","word":"Der Schlüssel ist in der Tasche.","translation":"Ключ у сумці.","gap":"in der Tasche","gloss":"ключ · сумка","response":{"mode":"text","scope":"sentence","accepted":["Der Schlüssel ist in der Tasche."],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Sein відповідає на Wo?, тому in вимагає Dativ: in der Tasche.","example":"Der Schlüssel ist in der Tasche, nicht im Auto.","exampleTranslation":"Ключ у сумці, а не в машині.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"bag","motion":false},"cue":"Wo?","noun":{"article":"die","word":"Tasche","gender":"feminine","exampleWord":"Tasche"},"practiceSupport":{"label":"Wo? · значення","text":"Ключ у сумці."},"promptText":"Ключ у сумці."},
  "local-contrast-sofa#2": {"id":"local-contrast-sofa","targetId":"local-contrast-sofa","type":"sentence-build","word":"Ich setze mich auf das Sofa.","translation":"Я сідаю на диван.","gap":"auf das Sofa","gloss":"диван","response":{"mode":"text","scope":"sentence","accepted":["Ich setze mich auf das Sofa."],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Sich setzen описує переміщення на сидіння, тому auf вимагає Akkusativ.","example":"Ich setze mich auf das Sofa, weil ich müde bin.","exampleTranslation":"Я сідаю на диван, бо я втомився.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"sofa","motion":true},"cue":"Wohin?","noun":{"article":"das","word":"Sofa","gender":"neuter","exampleWord":"Sofa"},"practiceSupport":{"label":"Wohin? · значення","text":"Я сідаю на диван."},"promptText":"Я сідаю на диван."},
  "local-contrast-sofa-position#2": {"id":"local-contrast-sofa-position","targetId":"local-contrast-sofa-position","type":"sentence-build","word":"Ich sitze auf dem Sofa.","translation":"Я сиджу на дивані.","gap":"auf dem Sofa","gloss":"диван","response":{"mode":"text","scope":"sentence","accepted":["Ich sitze auf dem Sofa."],"caseSensitive":false,"punctuationSensitive":false},"explanation":"Sitzen описує розташування, тому auf вимагає Dativ.","example":"Ich sitze auf dem Sofa und lese.","exampleTranslation":"Я сиджу на дивані й читаю.","category":"LOKALE PRÄPOSITIONEN · SATZBAU","scene":{"kind":"sofa","motion":false},"cue":"Wo?","noun":{"article":"das","word":"Sofa","gender":"neuter","exampleWord":"Sofa"},"practiceSupport":{"label":"Wo? · значення","text":"Я сиджу на дивані."},"promptText":"Я сиджу на дивані."},
};

const cards = selectCards(cardsByKey, ["local-dative-in-schublade","local-dative-an-wand","local-dative-auf-tisch","local-dative-ueber-bett","local-dative-unter-stuhl","local-dative-vor-haus","local-dative-hinter-haus","local-dative-neben-studentin","local-dative-zwischen-fenstern","local-dative-in-schublade-briefe","local-dative-in-schublade-geld","local-dative-an-wand-plakate","local-dative-an-wand-tafel","local-dative-auf-tisch-zeitschrift","local-dative-auf-tisch-heft","local-dative-ueber-bett-bild","local-dative-ueber-bett-uhr","local-dative-unter-stuhl-katze","local-dative-unter-stuhl-ball","local-dative-vor-haus-auto","local-dative-vor-haus-taxi","local-dative-hinter-haus-garten","local-dative-hinter-haus-fest","local-dative-neben-studentin-lehrer","local-dative-neben-studentin-junge","local-dative-zwischen-fenstern-pflanze","local-dative-zwischen-fenstern-stuhl","local-accusative-in-schublade","local-accusative-an-wand","local-accusative-auf-tisch","local-accusative-ueber-bett","local-accusative-unter-stuhl","local-accusative-vor-haus","local-accusative-hinter-haus","local-accusative-neben-studentin","local-accusative-zwischen-fenster","local-accusative-in-schublade-quittung","local-accusative-in-schublade-karte","local-accusative-an-wand-plakate","local-accusative-an-wand-karte","local-accusative-auf-tisch-teller","local-accusative-auf-tisch-schluessel","local-accusative-ueber-bett-handtuch","local-accusative-ueber-bett-jacke","local-accusative-unter-stuhl-katze","local-accusative-unter-stuhl-ball","local-accusative-vor-haus-fahrraeder","local-accusative-vor-haus-hund","local-accusative-hinter-haus-auto","local-accusative-hinter-haus-katze","local-accusative-neben-studentin-ich","local-accusative-neben-studentin-junge","local-accusative-zwischen-fenster-blume","local-accusative-zwischen-fenster-girlande","local-contrast-vase","local-contrast-vase-position","local-contrast-picture","local-contrast-picture-position","local-contrast-key","local-contrast-key-position","local-contrast-sofa","local-contrast-sofa-position","local-contrast-vase-teller","local-contrast-vase-glas","local-contrast-vase-position-geschirr","local-contrast-vase-position-schultasche","local-contrast-picture-plakate","local-contrast-picture-karte","local-contrast-picture-position-plakate","local-contrast-picture-position-tafel","local-contrast-key-geld","local-contrast-key-handy","local-contrast-key-position-brille","local-contrast-key-position-handy","local-contrast-sofa-zusammen","local-contrast-sofa-hund","local-contrast-sofa-position-katze","local-contrast-sofa-position-wir"]);

export default {
  "title": "Прийменники місця: Dativ і Akkusativ",
  "label": "Прийменники місця: Dativ і Akkusativ",
  "badge": "Wo?",
  "tip": "Ask Wo? for a position and Wohin? for a destination. The question decides Dativ or Akkusativ.",
  "guide": {
    "title": "Локальні прийменники: Dativ чи Akkusativ?",
    "intro": "In, an, auf, über, unter, vor, hinter, neben і zwischen можуть стояти з двома відмінками. Відмінок визначає не сам прийменник, а значення: місце чи напрямок.",
    "rules": [
      {
        "title": "1. Запитайте Wo?",
        "detail": "Якщо щось уже перебуває в певному місці, вживайте Dativ.",
        "formula": "Das Buch liegt in der Schublade. · Die Vase steht auf dem Tisch.",
        "visual": {
          "scenes": [
            {
              "kind": "drawer",
              "motion": false,
              "cue": "Wo?",
              "text": "Das Buch liegt in der Schublade."
            },
            {
              "kind": "table",
              "motion": false,
              "cue": "Wo?",
              "text": "Die Vase steht auf dem Tisch."
            }
          ]
        }
      },
      {
        "title": "2. Запитайте Wohin?",
        "detail": "Якщо хтось або щось рухається до місця, вживайте Akkusativ.",
        "formula": "Er legt das Buch in die Schublade. · Ich stelle die Vase auf den Tisch.",
        "visual": {
          "scenes": [
            {
              "kind": "drawer",
              "motion": true,
              "cue": "Wohin?",
              "text": "Er legt das Buch in die Schublade."
            },
            {
              "kind": "table",
              "motion": true,
              "cue": "Wohin?",
              "text": "Ich stelle die Vase auf den Tisch."
            }
          ]
        }
      },
      {
        "title": "3. Помічайте артикль",
        "detail": "У чоловічому роді Dativ dem і Akkusativ den добре показують різницю. У жіночому та середньому роді Akkusativ збігається з Nominativ (die, das), тому змінюється лише Dativ: der, dem.",
        "formula": "Wo? → Dativ · Wohin? → Akkusativ",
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
              "label": "Wohin?",
              "title": "Akkusativ",
              "cells": [
                "den",
                "das",
                "die",
                "die"
              ]
            },
            {
              "label": "Wo?",
              "title": "Dativ",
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
              "row": 2,
              "column": 0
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
              "row": 2,
              "column": 3
            }
          ],
          "note": "Виділено зміни порівняно з Nominativ: Wohin? змінює лише чоловічий рід, Wo? — усі артиклі."
        }
      },
      {
        "title": "4. Вивчайте дієслово разом зі значенням",
        "detail": "Liegen, stehen, sitzen і hängen часто описують місце; legen, stellen, sich setzen і hängen часто описують напрямок.",
        "formula": "Der Hund liegt unter dem Stuhl. · Der Hund läuft unter den Stuhl.",
        "visual": {
          "scenes": [
            {
              "kind": "chair",
              "motion": false,
              "cue": "Wo?",
              "text": "Der Hund liegt unter dem Stuhl."
            },
            {
              "kind": "chair",
              "motion": true,
              "cue": "Wohin?",
              "text": "Der Hund läuft unter den Stuhl."
            }
          ]
        }
      },
      {
        "title": "in — «у, в»",
        "detail": "Щось перебуває всередині предмета, контейнера або простору.",
        "formula": "in der Schublade · in die Schublade"
      },
      {
        "title": "an — «на», «біля»",
        "detail": "Щось висить, притулене або прикріплене до вертикальної поверхні чи краю.",
        "formula": "an der Wand · an die Wand"
      },
      {
        "title": "auf — «на»",
        "detail": "Щось лежить або стоїть зверху на горизонтальній поверхні.",
        "formula": "auf dem Tisch · auf den Tisch"
      },
      {
        "title": "über — «над»",
        "detail": "Щось знаходиться вище предмета, без контакту з ним.",
        "formula": "über dem Bett · über das Bett"
      },
      {
        "title": "unter — «під»",
        "detail": "Щось знаходиться нижче предмета.",
        "formula": "unter dem Stuhl · unter den Stuhl"
      },
      {
        "title": "vor — «перед»",
        "detail": "Щось знаходиться попереду предмета або будинку.",
        "formula": "vor dem Haus · vor das Haus"
      },
      {
        "title": "hinter — «за»",
        "detail": "Щось знаходиться позаду предмета.",
        "formula": "hinter dem Haus · hinter das Haus"
      },
      {
        "title": "neben — «біля», «поруч»",
        "detail": "Щось знаходиться збоку від предмета або людини, поряд з ними.",
        "formula": "neben der Studentin · neben die Studentin"
      },
      {
        "title": "zwischen — «між»",
        "detail": "Щось знаходиться між двома або кількома предметами.",
        "formula": "zwischen den Fenstern · zwischen die Fenster"
      }
    ]
  },
  "id": "local-prepositions",
  "catalog": {"title":"Прийменники місця: Dativ і Akkusativ","germanTitle":"Wechselpräpositionen: Dativ und Akkusativ","outcome":"Добирати Dativ для місця та Akkusativ для напрямку руху.","className":"Граматика"},
  cards,
  stages: [
    {
      "id": "local-prepositions-dative-learn",
      "title": "Вивчення Wo? + Dativ",
      "objective": "Розпізнавайте нерухоме розташування з in, an, auf, über, unter, vor, hinter, neben і zwischen.",
      "mode": "learn",
      "chapter": "Де? · Wo? + Dativ",
      "phase": "Вивчення",
      "progressId": "local-prepositions-dative-learn",
      cards: selectCards(cardsByKey, [
        "local-dative-in-schublade",
        "local-dative-an-wand",
        "local-dative-auf-tisch",
        "local-dative-ueber-bett",
        "local-dative-unter-stuhl",
        "local-dative-vor-haus",
        "local-dative-hinter-haus",
        "local-dative-neben-studentin",
        "local-dative-zwischen-fenstern"
      ]),
    },
    {
      "id": "local-prepositions-dative-practice",
      "title": "Практика Wo? + Dativ",
      "objective": "Доповніть вираз місця. Спочатку поставте запитання Wo?, потім уживайте Dativ після прийменника.",
      "mode": "input",
      "chapter": "Де? · Wo? + Dativ",
      "phase": "Практика",
      "progressId": "local-prepositions-dative-practice",
      cards: selectCards(cardsByKey, [
        "local-dative-in-schublade",
        "local-dative-an-wand",
        "local-dative-auf-tisch",
        "local-dative-ueber-bett",
        "local-dative-unter-stuhl",
        "local-dative-vor-haus",
        "local-dative-hinter-haus",
        "local-dative-neben-studentin",
        "local-dative-zwischen-fenstern",
        "local-dative-in-schublade-briefe",
        "local-dative-in-schublade-geld",
        "local-dative-an-wand-plakate",
        "local-dative-an-wand-tafel",
        "local-dative-auf-tisch-zeitschrift",
        "local-dative-auf-tisch-heft",
        "local-dative-ueber-bett-bild",
        "local-dative-ueber-bett-uhr",
        "local-dative-unter-stuhl-katze",
        "local-dative-unter-stuhl-ball",
        "local-dative-vor-haus-auto",
        "local-dative-vor-haus-taxi",
        "local-dative-hinter-haus-garten",
        "local-dative-hinter-haus-fest",
        "local-dative-neben-studentin-lehrer",
        "local-dative-neben-studentin-junge",
        "local-dative-zwischen-fenstern-pflanze",
        "local-dative-zwischen-fenstern-stuhl"
      ]),
    },
    {
      "id": "local-prepositions-accusative-learn",
      "title": "Вивчення Wohin? + Akkusativ",
      "objective": "Розпізнавайте напрямок руху з тими самими прийменниками й артиклем в Akkusativ.",
      "mode": "learn",
      "chapter": "Куди? · Wohin? + Akkusativ",
      "phase": "Вивчення",
      "progressId": "local-prepositions-accusative-learn",
      cards: selectCards(cardsByKey, [
        "local-accusative-in-schublade",
        "local-accusative-an-wand",
        "local-accusative-auf-tisch",
        "local-accusative-ueber-bett",
        "local-accusative-unter-stuhl",
        "local-accusative-vor-haus",
        "local-accusative-hinter-haus",
        "local-accusative-neben-studentin",
        "local-accusative-zwischen-fenster"
      ]),
    },
    {
      "id": "local-prepositions-accusative-practice",
      "title": "Практика Wohin? + Akkusativ",
      "objective": "Доповніть вираз напрямку. Спочатку поставте запитання Wohin?, потім уживайте Akkusativ після прийменника.",
      "mode": "input",
      "chapter": "Куди? · Wohin? + Akkusativ",
      "phase": "Практика",
      "progressId": "local-prepositions-accusative-practice",
      cards: selectCards(cardsByKey, [
        "local-accusative-in-schublade",
        "local-accusative-an-wand",
        "local-accusative-auf-tisch",
        "local-accusative-ueber-bett",
        "local-accusative-unter-stuhl",
        "local-accusative-vor-haus",
        "local-accusative-hinter-haus",
        "local-accusative-neben-studentin",
        "local-accusative-zwischen-fenster",
        "local-accusative-in-schublade-quittung",
        "local-accusative-in-schublade-karte",
        "local-accusative-an-wand-plakate",
        "local-accusative-an-wand-karte",
        "local-accusative-auf-tisch-teller",
        "local-accusative-auf-tisch-schluessel",
        "local-accusative-ueber-bett-handtuch",
        "local-accusative-ueber-bett-jacke",
        "local-accusative-unter-stuhl-katze",
        "local-accusative-unter-stuhl-ball",
        "local-accusative-vor-haus-fahrraeder",
        "local-accusative-vor-haus-hund",
        "local-accusative-hinter-haus-auto",
        "local-accusative-hinter-haus-katze",
        "local-accusative-neben-studentin-ich",
        "local-accusative-neben-studentin-junge",
        "local-accusative-zwischen-fenster-blume",
        "local-accusative-zwischen-fenster-girlande"
      ]),
    },
    {
      "id": "local-prepositions-contrast-learn",
      "title": "Порівняння руху й розташування",
      "objective": "Прочитайте пари речень про рух і розташування. Обирайте відмінок за значенням, а не лише за прийменником.",
      "mode": "learn",
      "chapter": "Рух чи розташування?",
      "phase": "Вивчення",
      "progressId": "local-prepositions-contrast-learn",
      cards: selectCards(cardsByKey, [
        "local-contrast-vase#2",
        "local-contrast-vase-position#2",
        "local-contrast-picture#2",
        "local-contrast-picture-position#2",
        "local-contrast-key#2",
        "local-contrast-key-position#2",
        "local-contrast-sofa#2",
        "local-contrast-sofa-position#2"
      ]),
    },
    {
      "id": "local-prepositions-contrast-practice",
      "title": "Місце й напрямок у реченні",
      "objective": "Доповніть місце. Дієслово показує, рух це чи розташування, і від цього залежить відмінок.",
      "mode": "input",
      "chapter": "Рух чи розташування?",
      "phase": "Практика",
      "progressId": "local-prepositions-contrast-practice",
      cards: selectCards(cardsByKey, [
        "local-contrast-vase",
        "local-contrast-vase-position",
        "local-contrast-picture",
        "local-contrast-picture-position",
        "local-contrast-key",
        "local-contrast-key-position",
        "local-contrast-sofa",
        "local-contrast-sofa-position",
        "local-contrast-vase-teller",
        "local-contrast-vase-glas",
        "local-contrast-vase-position-geschirr",
        "local-contrast-vase-position-schultasche",
        "local-contrast-picture-plakate",
        "local-contrast-picture-karte",
        "local-contrast-picture-position-plakate",
        "local-contrast-picture-position-tafel",
        "local-contrast-key-geld",
        "local-contrast-key-handy",
        "local-contrast-key-position-brille",
        "local-contrast-key-position-handy",
        "local-contrast-sofa-zusammen",
        "local-contrast-sofa-hund",
        "local-contrast-sofa-position-katze",
        "local-contrast-sofa-position-wir"
      ]),
    },
  ],
};
