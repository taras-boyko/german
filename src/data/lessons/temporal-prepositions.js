import { selectCards } from "../shared.js";

const shared_0 = {"mode":"text","scope":"phrase","accepted":["vor dem"],"caseSensitive":false,"punctuationSensitive":false};
const shared_1 = {"mode":"text","scope":"phrase","accepted":["vor der"],"caseSensitive":false,"punctuationSensitive":false};
const shared_2 = {"mode":"text","scope":"phrase","accepted":["vor den"],"caseSensitive":false,"punctuationSensitive":false};
const shared_3 = {"mode":"text","scope":"phrase","accepted":["nach dem"],"caseSensitive":false,"punctuationSensitive":false};
const shared_4 = {"mode":"text","scope":"phrase","accepted":["nach der"],"caseSensitive":false,"punctuationSensitive":false};
const shared_5 = {"mode":"text","scope":"phrase","accepted":["nach den"],"caseSensitive":false,"punctuationSensitive":false};
const shared_6 = {"article":"der","word":"Tag","gender":"masculine","plural":{"article":"die","word":"Tage","exampleWord":"Tagen"}};
const shared_7 = {"mode":"text","scope":"word","accepted":["um"],"caseSensitive":false,"punctuationSensitive":false};
const shared_8 = {"mode":"text","scope":"word","accepted":["am"],"caseSensitive":false,"punctuationSensitive":false};
const shared_9 = {"mode":"text","scope":"word","accepted":["von"],"caseSensitive":false,"punctuationSensitive":false};
const shared_10 = {"mode":"text","scope":"word","accepted":["vor"],"caseSensitive":false,"punctuationSensitive":false};
const shared_11 = {"mode":"text","scope":"word","accepted":["nach"],"caseSensitive":false,"punctuationSensitive":false};
const shared_12 = {"mode":"text","scope":"word","accepted":["in"],"caseSensitive":false,"punctuationSensitive":false};
const shared_13 = {"mode":"text","scope":"word","accepted":["für"],"caseSensitive":false,"punctuationSensitive":false};
const shared_14 = [{"role":"first","text":"Nach der Arbeit"},{"role":"verb","text":"gehe"},{"role":"middle","text":"ich ins Fitnessstudio"}];
const shared_15 = [shared_14];
const shared_16 = ["temporal-event-vor-dem-essen","temporal-event-vor-dem-fruehstueck","temporal-event-vor-dem-deutschkurs","temporal-event-vor-der-pruefung","temporal-event-vor-der-party","temporal-event-vor-der-reise","temporal-event-vor-den-pruefungen","temporal-event-vor-den-feiertagen","temporal-event-vor-den-ferien","temporal-event-nach-dem-meeting","temporal-event-nach-dem-abendessen","temporal-event-nach-dem-unterricht","temporal-event-nach-der-arbeit","temporal-event-nach-der-pause","temporal-event-nach-der-schule","temporal-event-nach-den-kursen","temporal-event-nach-den-sommerferien","temporal-event-nach-den-hausaufgaben"];
const shared_17 = ["temporal-span-vor-singular-woche","temporal-span-vor-singular-jahr","temporal-span-vor-singular-stunde","temporal-span-vor-plural-jahren","temporal-span-vor-plural-stunden","temporal-span-vor-plural-tagen","temporal-span-in-singular-woche","temporal-span-in-singular-stunde","temporal-span-in-singular-monat","temporal-span-in-plural-minuten","temporal-span-in-plural-tagen","temporal-span-in-plural-monaten","temporal-span-fuer-singular-woche","temporal-span-fuer-singular-jahr","temporal-span-fuer-singular-monat","temporal-span-fuer-plural-tage","temporal-span-fuer-plural-jahre","temporal-span-fuer-plural-monate"];
const shared_18 = ["temporal-mixed-um-kurs","temporal-mixed-um-halb-sieben","temporal-mixed-um-mittag","temporal-mixed-am-montag","temporal-mixed-am-wochenende","temporal-mixed-am-abend","temporal-mixed-von-baeckerei","temporal-mixed-von-kurs","temporal-mixed-von-ferien","temporal-mixed-vor-event-unterricht","temporal-mixed-vor-event-film","temporal-mixed-vor-event-interview","temporal-mixed-nach-event-kurs","temporal-mixed-nach-event-arbeit","temporal-mixed-nach-event-essen","temporal-mixed-in-minuten","temporal-mixed-in-meer","temporal-mixed-in-geburtstag","temporal-mixed-vor-ago-gesehen","temporal-mixed-vor-ago-hund","temporal-mixed-vor-ago-gegessen","temporal-mixed-fuer-bei-uns","temporal-mixed-fuer-deutschland","temporal-mixed-fuer-auto"];
const shared_19 = ["temporal-sentence-time-first-fitnessstudio","temporal-sentence-time-first-fruehstueck","temporal-sentence-time-first-spanien","temporal-sentence-separable-aufstehen","temporal-sentence-separable-einkaufen","temporal-sentence-separable-anfangen","temporal-sentence-perfekt-umziehen","temporal-sentence-perfekt-deutschland","temporal-sentence-perfekt-gegessen","temporal-sentence-duration-urlaub","temporal-sentence-duration-eltern","temporal-sentence-duration-hamburg","temporal-sentence-range-arbeiten","temporal-sentence-range-schule","temporal-sentence-range-pause"];

const cards = [
  {"id":"temporal-event-vor-dem-essen","targetId":"temporal-event-vor-dem","type":"cloze","word":"vor dem","promptText":"Ich wasche mir ___ Essen die Hände.","support":"Я мию руки перед їжею.","translation":"Я мию руки перед їжею.","studyTranslation":"перед · Dativ: das Essen → dem Essen","example":"Ich wasche mir vor dem Essen die Hände.","explanation":"Vor + Dativ — перед подією. Das Essen — середній рід: das → dem.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"das","word":"Essen","gender":"neuter","exampleWord":"Essen"},"response":shared_0},
  {"id":"temporal-event-vor-dem-fruehstueck","targetId":"temporal-event-vor-dem","type":"cloze","word":"vor dem","promptText":"Er joggt jeden Tag ___ Frühstück.","support":"Він щодня бігає перед сніданком.","translation":"Він щодня бігає перед сніданком.","studyTranslation":"перед · Dativ: das Frühstück → dem Frühstück","example":"Er joggt jeden Tag vor dem Frühstück.","explanation":"Vor + Dativ — перед подією. Das Frühstück — середній рід: das → dem.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"das","word":"Frühstück","gender":"neuter","exampleWord":"Frühstück"},"response":shared_0},
  {"id":"temporal-event-vor-dem-deutschkurs","targetId":"temporal-event-vor-dem","type":"cloze","word":"vor dem","promptText":"Ich trinke ___ Deutschkurs einen Kaffee.","support":"Перед курсом німецької я п’ю каву.","translation":"Перед курсом німецької я п’ю каву.","studyTranslation":"перед · Dativ: der Deutschkurs → dem Deutschkurs","example":"Ich trinke vor dem Deutschkurs einen Kaffee.","explanation":"Vor + Dativ — перед подією. Der Deutschkurs — чоловічий рід: der → dem.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"der","word":"Deutschkurs","gender":"masculine","exampleWord":"Deutschkurs"},"response":shared_0},
  {"id":"temporal-event-vor-der-pruefung","targetId":"temporal-event-vor-der","type":"cloze","word":"vor der","promptText":"Ich bin ___ Prüfung sehr nervös.","support":"Я дуже нервую перед іспитом.","translation":"Я дуже нервую перед іспитом.","studyTranslation":"перед · Dativ: die Prüfung → der Prüfung","example":"Ich bin vor der Prüfung sehr nervös.","explanation":"Vor + Dativ — перед подією. Die Prüfung — жіночий рід: die → der.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Prüfung","gender":"feminine","exampleWord":"Prüfung"},"response":shared_1},
  {"id":"temporal-event-vor-der-party","targetId":"temporal-event-vor-der","type":"cloze","word":"vor der","promptText":"Wir kaufen ___ Party Getränke.","support":"Перед вечіркою ми купуємо напої.","translation":"Перед вечіркою ми купуємо напої.","studyTranslation":"перед · Dativ: die Party → der Party","example":"Wir kaufen vor der Party Getränke.","explanation":"Vor + Dativ — перед подією. Die Party — жіночий рід: die → der.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Party","gender":"feminine","exampleWord":"Party"},"response":shared_1},
  {"id":"temporal-event-vor-der-reise","targetId":"temporal-event-vor-der","type":"cloze","word":"vor der","promptText":"Sie packt ___ Reise ihren Koffer.","support":"Перед подорожжю вона пакує валізу.","translation":"Перед подорожжю вона пакує валізу.","studyTranslation":"перед · Dativ: die Reise → der Reise","example":"Sie packt vor der Reise ihren Koffer.","explanation":"Vor + Dativ — перед подією. Die Reise — жіночий рід: die → der.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Reise","gender":"feminine","exampleWord":"Reise"},"response":shared_1},
  {"id":"temporal-event-vor-den-pruefungen","targetId":"temporal-event-vor-den","type":"cloze","word":"vor den","promptText":"Ich lerne ___ Prüfungen jeden Tag.","support":"Перед іспитами я вчуся щодня.","translation":"Перед іспитами я вчуся щодня.","studyTranslation":"перед · Dativ: die Prüfungen → den Prüfungen","example":"Ich lerne vor den Prüfungen jeden Tag.","explanation":"Vor + Dativ — перед подією. Множина в Dativ: die → den; Prüfungen уже закінчується на -n.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Prüfung","gender":"feminine","plural":{"article":"die","word":"Prüfungen","exampleWord":"Prüfungen"}},"response":shared_2},
  {"id":"temporal-event-vor-den-feiertagen","targetId":"temporal-event-vor-den","type":"cloze","word":"vor den","promptText":"Ich kaufe ___ Feiertagen Geschenke.","support":"Перед святами я купую подарунки.","translation":"Перед святами я купую подарунки.","studyTranslation":"перед · Dativ: die Feiertage → den Feiertagen","example":"Ich kaufe vor den Feiertagen Geschenke.","explanation":"Vor + Dativ — перед подією. Множина в Dativ: die → den, а іменник отримує -n: Feiertage → Feiertagen.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"der","word":"Feiertag","gender":"masculine","plural":{"article":"die","word":"Feiertage","exampleWord":"Feiertagen"}},"response":shared_2},
  {"id":"temporal-event-vor-den-ferien","targetId":"temporal-event-vor-den","type":"cloze","word":"vor den","promptText":"Wir schreiben ___ Ferien noch einen Test.","support":"Перед канікулами ми ще пишемо тест.","translation":"Перед канікулами ми ще пишемо тест.","studyTranslation":"перед · Dativ: die Ferien → den Ferien","example":"Wir schreiben vor den Ferien noch einen Test.","explanation":"Vor + Dativ — перед подією. Die Ferien буває лише в множині: Dativ die → den.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Ferien","gender":"plural","exampleWord":"Ferien"},"response":shared_2},
  {"id":"temporal-event-nach-dem-meeting","targetId":"temporal-event-nach-dem","type":"cloze","word":"nach dem","promptText":"Ich rufe dich ___ Meeting an.","support":"Я подзвоню тобі після наради.","translation":"Я подзвоню тобі після наради.","studyTranslation":"після · Dativ: das Meeting → dem Meeting","example":"Ich rufe dich nach dem Meeting an.","explanation":"Nach + Dativ — після події. Das Meeting — середній рід: das → dem.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"das","word":"Meeting","gender":"neuter","exampleWord":"Meeting"},"response":shared_3},
  {"id":"temporal-event-nach-dem-abendessen","targetId":"temporal-event-nach-dem","type":"cloze","word":"nach dem","promptText":"Wir sehen ___ Abendessen fern.","support":"Після вечері ми дивимося телевізор.","translation":"Після вечері ми дивимося телевізор.","studyTranslation":"після · Dativ: das Abendessen → dem Abendessen","example":"Wir sehen nach dem Abendessen fern.","explanation":"Nach + Dativ — після події. Das Abendessen — середній рід: das → dem.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"das","word":"Abendessen","gender":"neuter","exampleWord":"Abendessen"},"response":shared_3},
  {"id":"temporal-event-nach-dem-unterricht","targetId":"temporal-event-nach-dem","type":"cloze","word":"nach dem","promptText":"Die Kinder spielen ___ Unterricht im Hof.","support":"Після уроків діти граються у дворі.","translation":"Після уроків діти граються у дворі.","studyTranslation":"після · Dativ: der Unterricht → dem Unterricht","example":"Die Kinder spielen nach dem Unterricht im Hof.","explanation":"Nach + Dativ — після події. Der Unterricht — чоловічий рід: der → dem.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"der","word":"Unterricht","gender":"masculine","exampleWord":"Unterricht"},"response":shared_3},
  {"id":"temporal-event-nach-der-arbeit","targetId":"temporal-event-nach-der","type":"cloze","word":"nach der","promptText":"Ich gehe ___ Arbeit einkaufen.","support":"Після роботи я йду по покупки.","translation":"Після роботи я йду по покупки.","studyTranslation":"після · Dativ: die Arbeit → der Arbeit","example":"Ich gehe nach der Arbeit einkaufen.","explanation":"Nach + Dativ — після події. Die Arbeit — жіночий рід: die → der.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Arbeit","gender":"feminine","exampleWord":"Arbeit"},"response":shared_4},
  {"id":"temporal-event-nach-der-pause","targetId":"temporal-event-nach-der","type":"cloze","word":"nach der","promptText":"Wir machen ___ Pause weiter.","support":"Після перерви ми продовжуємо.","translation":"Після перерви ми продовжуємо.","studyTranslation":"після · Dativ: die Pause → der Pause","example":"Wir machen nach der Pause weiter.","explanation":"Nach + Dativ — після події. Die Pause — жіночий рід: die → der.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Pause","gender":"feminine","exampleWord":"Pause"},"response":shared_4},
  {"id":"temporal-event-nach-der-schule","targetId":"temporal-event-nach-der","type":"cloze","word":"nach der","promptText":"Sie macht ___ Schule ihre Hausaufgaben.","support":"Після школи вона робить домашнє завдання.","translation":"Після школи вона робить домашнє завдання.","studyTranslation":"після · Dativ: die Schule → der Schule","example":"Sie macht nach der Schule ihre Hausaufgaben.","explanation":"Nach + Dativ — після події. Die Schule — жіночий рід: die → der.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Schule","gender":"feminine","exampleWord":"Schule"},"response":shared_4},
  {"id":"temporal-event-nach-den-kursen","targetId":"temporal-event-nach-den","type":"cloze","word":"nach den","promptText":"Ich bin ___ Kursen immer müde.","support":"Після курсів я завжди втомлений / втомлена.","translation":"Після курсів я завжди втомлений / втомлена.","studyTranslation":"після · Dativ: die Kurse → den Kursen","example":"Ich bin nach den Kursen immer müde.","explanation":"Nach + Dativ — після події. Множина в Dativ: die → den, а іменник отримує -n: Kurse → Kursen.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"der","word":"Kurs","gender":"masculine","plural":{"article":"die","word":"Kurse","exampleWord":"Kursen"}},"response":shared_5},
  {"id":"temporal-event-nach-den-sommerferien","targetId":"temporal-event-nach-den","type":"cloze","word":"nach den","promptText":"Die Schule beginnt ___ Sommerferien im September.","support":"Після літніх канікул школа починається у вересні.","translation":"Після літніх канікул школа починається у вересні.","studyTranslation":"після · Dativ: die Sommerferien → den Sommerferien","example":"Die Schule beginnt nach den Sommerferien im September.","explanation":"Nach + Dativ — після події. Die Sommerferien буває лише в множині: Dativ die → den.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Sommerferien","gender":"plural","exampleWord":"Sommerferien"},"response":shared_5},
  {"id":"temporal-event-nach-den-hausaufgaben","targetId":"temporal-event-nach-den","type":"cloze","word":"nach den","promptText":"Wir spielen ___ Hausaufgaben Fußball.","support":"Після домашніх завдань ми граємо у футбол.","translation":"Після домашніх завдань ми граємо у футбол.","studyTranslation":"після · Dativ: die Hausaufgaben → den Hausaufgaben","example":"Wir spielen nach den Hausaufgaben Fußball.","explanation":"Nach + Dativ — після події. Множина в Dativ: die → den; Hausaufgaben уже закінчується на -n.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Hausaufgabe","gender":"feminine","plural":{"article":"die","word":"Hausaufgaben","exampleWord":"Hausaufgaben"}},"response":shared_5},
  {"id":"temporal-span-vor-singular-woche","targetId":"temporal-span-vor-singular","type":"cloze","word":"vor einer Woche","promptText":"Ich habe ___ meine Prüfung gemacht.","support":"Я склав / склала іспит тиждень тому.","translation":"Я склав / склала іспит тиждень тому.","studyTranslation":"тиждень тому","example":"Ich habe vor einer Woche meine Prüfung gemacht.","explanation":"Vor + Dativ — «тому», подія в минулому. Die Woche — жіночий рід: eine → einer.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Woche","gender":"feminine","exampleWord":"Woche"},"response":{"mode":"text","scope":"phrase","accepted":["vor einer Woche"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-vor-singular-jahr","targetId":"temporal-span-vor-singular","type":"cloze","word":"vor einem Jahr","promptText":"Er ist ___ nach Berlin gezogen.","support":"Він переїхав до Берліна рік тому.","translation":"Він переїхав до Берліна рік тому.","studyTranslation":"рік тому","example":"Er ist vor einem Jahr nach Berlin gezogen.","explanation":"Vor + Dativ — «тому», подія в минулому. Das Jahr — середній рід: ein → einem.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"das","word":"Jahr","gender":"neuter","exampleWord":"Jahr"},"response":{"mode":"text","scope":"phrase","accepted":["vor einem Jahr"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-vor-singular-stunde","targetId":"temporal-span-vor-singular","type":"cloze","word":"vor einer Stunde","promptText":"Der Zug ist ___ abgefahren.","support":"Потяг відправився годину тому.","translation":"Потяг відправився годину тому.","studyTranslation":"годину тому","example":"Der Zug ist vor einer Stunde abgefahren.","explanation":"Vor + Dativ — «тому», подія в минулому. Die Stunde — жіночий рід: eine → einer.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Stunde","gender":"feminine","exampleWord":"Stunde"},"response":{"mode":"text","scope":"phrase","accepted":["vor einer Stunde"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-vor-plural-jahren","targetId":"temporal-span-vor-plural","type":"cloze","word":"vor drei Jahren","promptText":"Wir haben uns ___ kennengelernt.","support":"Ми познайомилися три роки тому.","translation":"Ми познайомилися три роки тому.","studyTranslation":"три роки тому","example":"Wir haben uns vor drei Jahren kennengelernt.","explanation":"Vor + Dativ — «тому». Множина в Dativ отримує -n: Jahre → vor drei Jahren.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"das","word":"Jahr","gender":"neuter","plural":{"article":"die","word":"Jahre","exampleWord":"Jahren"}},"response":{"mode":"text","scope":"phrase","accepted":["vor drei Jahren","vor 3 Jahren"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-vor-plural-stunden","targetId":"temporal-span-vor-plural","type":"cloze","word":"vor zwei Stunden","promptText":"Der Film hat ___ angefangen.","support":"Фільм почався дві години тому.","translation":"Фільм почався дві години тому.","studyTranslation":"дві години тому","example":"Der Film hat vor zwei Stunden angefangen.","explanation":"Vor + Dativ — «тому». Множина Stunden уже закінчується на -n, тому форма не змінюється.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Stunde","gender":"feminine","plural":{"article":"die","word":"Stunden","exampleWord":"Stunden"}},"response":{"mode":"text","scope":"phrase","accepted":["vor zwei Stunden","vor 2 Stunden"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-vor-plural-tagen","targetId":"temporal-span-vor-plural","type":"cloze","word":"vor fünf Tagen","promptText":"Sie hat mich ___ angerufen.","support":"Вона подзвонила мені п’ять днів тому.","translation":"Вона подзвонила мені п’ять днів тому.","studyTranslation":"п’ять днів тому","example":"Sie hat mich vor fünf Tagen angerufen.","explanation":"Vor + Dativ — «тому». Множина в Dativ отримує -n: Tage → vor fünf Tagen.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"noun":shared_6,"response":{"mode":"text","scope":"phrase","accepted":["vor fünf Tagen","vor 5 Tagen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-in-singular-woche","targetId":"temporal-span-in-singular","type":"cloze","word":"in einer Woche","promptText":"Der Kurs beginnt ___.","support":"Курс починається через тиждень.","translation":"Курс починається через тиждень.","studyTranslation":"через тиждень","example":"Der Kurs beginnt in einer Woche.","explanation":"In + Dativ — «через», момент у майбутньому. Die Woche — жіночий рід: eine → einer.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Woche","gender":"feminine","exampleWord":"Woche"},"response":{"mode":"text","scope":"phrase","accepted":["in einer Woche"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-in-singular-stunde","targetId":"temporal-span-in-singular","type":"cloze","word":"in einer Stunde","promptText":"Ich bin ___ zurück.","support":"Я повернуся через годину.","translation":"Я повернуся через годину.","studyTranslation":"через годину","example":"Ich bin in einer Stunde zurück.","explanation":"In + Dativ — «через», момент у майбутньому. Die Stunde — жіночий рід: eine → einer.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Stunde","gender":"feminine","exampleWord":"Stunde"},"response":{"mode":"text","scope":"phrase","accepted":["in einer Stunde"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-in-singular-monat","targetId":"temporal-span-in-singular","type":"cloze","word":"in einem Monat","promptText":"Wir ziehen ___ um.","support":"Ми переїжджаємо через місяць.","translation":"Ми переїжджаємо через місяць.","studyTranslation":"через місяць","example":"Wir ziehen in einem Monat um.","explanation":"In + Dativ — «через», момент у майбутньому. Der Monat — чоловічий рід: ein → einem.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"noun":{"article":"der","word":"Monat","gender":"masculine","exampleWord":"Monat"},"response":{"mode":"text","scope":"phrase","accepted":["in einem Monat"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-in-plural-minuten","targetId":"temporal-span-in-plural","type":"cloze","word":"in zwei Minuten","promptText":"Der Bus kommt ___.","support":"Автобус приїде через дві хвилини.","translation":"Автобус приїде через дві хвилини.","studyTranslation":"через дві хвилини","example":"Der Bus kommt in zwei Minuten.","explanation":"In + Dativ — «через». Множина Minuten уже закінчується на -n, тому форма не змінюється.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"noun":{"article":"die","word":"Minute","gender":"feminine","plural":{"article":"die","word":"Minuten","exampleWord":"Minuten"}},"response":{"mode":"text","scope":"phrase","accepted":["in zwei Minuten","in 2 Minuten"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-in-plural-tagen","targetId":"temporal-span-in-plural","type":"cloze","word":"in zwei Tagen","promptText":"Wir sehen uns ___ wieder.","support":"Ми знову побачимося через два дні.","translation":"Ми знову побачимося через два дні.","studyTranslation":"через два дні","example":"Wir sehen uns in zwei Tagen wieder.","explanation":"In + Dativ — «через». Множина в Dativ отримує -n: Tage → in zwei Tagen.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"noun":shared_6,"response":{"mode":"text","scope":"phrase","accepted":["in zwei Tagen","in 2 Tagen"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-in-plural-monaten","targetId":"temporal-span-in-plural","type":"cloze","word":"in drei Monaten","promptText":"Meine Schwester heiratet ___.","support":"Моя сестра виходить заміж через три місяці.","translation":"Моя сестра виходить заміж через три місяці.","studyTranslation":"через три місяці","example":"Meine Schwester heiratet in drei Monaten.","explanation":"In + Dativ — «через». Множина в Dativ отримує -n: Monate → in drei Monaten.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"noun":{"article":"der","word":"Monat","gender":"masculine","plural":{"article":"die","word":"Monate","exampleWord":"Monaten"}},"response":{"mode":"text","scope":"phrase","accepted":["in drei Monaten","in 3 Monaten"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-fuer-singular-woche","targetId":"temporal-span-fuer-singular","type":"cloze","word":"für eine Woche","promptText":"Ich fahre ___ nach Wien.","support":"Я їду до Відня на тиждень.","translation":"Я їду до Відня на тиждень.","studyTranslation":"на тиждень","example":"Ich fahre für eine Woche nach Wien.","explanation":"Für + Akkusativ — на який строк (Wie lange?). Die Woche — жіночий рід: eine лишається eine.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"noun":{"article":"die","word":"Woche","gender":"feminine","exampleWord":"Woche"},"response":{"mode":"text","scope":"phrase","accepted":["für eine Woche"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-fuer-singular-jahr","targetId":"temporal-span-fuer-singular","type":"cloze","word":"für ein Jahr","promptText":"Er geht ___ nach Kanada.","support":"Він їде до Канади на рік.","translation":"Він їде до Канади на рік.","studyTranslation":"на рік","example":"Er geht für ein Jahr nach Kanada.","explanation":"Für + Akkusativ — на який строк (Wie lange?). Das Jahr — середній рід: ein лишається ein.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"noun":{"article":"das","word":"Jahr","gender":"neuter","exampleWord":"Jahr"},"response":{"mode":"text","scope":"phrase","accepted":["für ein Jahr"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-fuer-singular-monat","targetId":"temporal-span-fuer-singular","type":"cloze","word":"für einen Monat","promptText":"Wir mieten die Wohnung ___.","support":"Ми наймаємо квартиру на місяць.","translation":"Ми наймаємо квартиру на місяць.","studyTranslation":"на місяць","example":"Wir mieten die Wohnung für einen Monat.","explanation":"Für + Akkusativ — на який строк (Wie lange?). Der Monat — чоловічий рід: ein → einen.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"noun":{"article":"der","word":"Monat","gender":"masculine","exampleWord":"Monat"},"response":{"mode":"text","scope":"phrase","accepted":["für einen Monat"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-fuer-plural-tage","targetId":"temporal-span-fuer-plural","type":"cloze","word":"für drei Tage","promptText":"Wir fahren ___ an die Ostsee.","support":"Ми їдемо на Балтійське море на три дні.","translation":"Ми їдемо на Балтійське море на три дні.","studyTranslation":"на три дні","example":"Wir fahren für drei Tage an die Ostsee.","explanation":"Für + Akkusativ — на який строк. В Akkusativ множини -n не додається: für drei Tage, але in drei Tagen.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"noun":{"article":"der","word":"Tag","gender":"masculine","plural":{"article":"die","word":"Tage","exampleWord":"Tage"}},"response":{"mode":"text","scope":"phrase","accepted":["für drei Tage","für 3 Tage"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-fuer-plural-jahre","targetId":"temporal-span-fuer-plural","type":"cloze","word":"für zwei Jahre","promptText":"Sie geht ___ nach Japan.","support":"Вона їде до Японії на два роки.","translation":"Вона їде до Японії на два роки.","studyTranslation":"на два роки","example":"Sie geht für zwei Jahre nach Japan.","explanation":"Für + Akkusativ — на який строк. В Akkusativ множини -n не додається: für zwei Jahre, але vor zwei Jahren.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"noun":{"article":"das","word":"Jahr","gender":"neuter","plural":{"article":"die","word":"Jahre","exampleWord":"Jahre"}},"response":{"mode":"text","scope":"phrase","accepted":["für zwei Jahre","für 2 Jahre"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-span-fuer-plural-monate","targetId":"temporal-span-fuer-plural","type":"cloze","word":"für sechs Monate","promptText":"Er bekommt ein Visum ___.","support":"Він отримує візу на шість місяців.","translation":"Він отримує візу на шість місяців.","studyTranslation":"на шість місяців","example":"Er bekommt ein Visum für sechs Monate.","explanation":"Für + Akkusativ — на який строк. В Akkusativ множини -n не додається: für sechs Monate, але in sechs Monaten.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"noun":{"article":"der","word":"Monat","gender":"masculine","plural":{"article":"die","word":"Monate","exampleWord":"Monate"}},"response":{"mode":"text","scope":"phrase","accepted":["für sechs Monate","für 6 Monate"],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-mixed-um-kurs","targetId":"temporal-mixed-um","type":"cloze","word":"um","promptText":"Der Deutschkurs beginnt ___ 9 Uhr.","support":"Курс німецької починається о 9-й.","translation":"Курс німецької починається о 9-й.","studyTranslation":"о … — точний час на годиннику","example":"Der Deutschkurs beginnt um 9 Uhr.","explanation":"Точний час на годиннику — um: um 9 Uhr. Запитання: Um wie viel Uhr?","category":"TEMPORALE PRÄPOSITION · UM + UHRZEIT","practiceVariants":false,"response":shared_7},
  {"id":"temporal-mixed-um-halb-sieben","targetId":"temporal-mixed-um","type":"cloze","word":"um","promptText":"Ich stehe jeden Tag ___ halb sieben auf.","support":"Я щодня встаю о пів на сьому.","translation":"Я щодня встаю о пів на сьому.","studyTranslation":"о … — точний час на годиннику","example":"Ich stehe jeden Tag um halb sieben auf.","explanation":"Точний час на годиннику — um, також для halb: um halb sieben.","category":"TEMPORALE PRÄPOSITION · UM + UHRZEIT","practiceVariants":false,"response":shared_7},
  {"id":"temporal-mixed-um-mittag","targetId":"temporal-mixed-um","type":"cloze","word":"um","promptText":"Wir essen ___ 13 Uhr zu Mittag.","support":"Ми обідаємо о 13-й.","translation":"Ми обідаємо о 13-й.","studyTranslation":"о … — точний час на годиннику","example":"Wir essen um 13 Uhr zu Mittag.","explanation":"Точний час на годиннику — um: um 13 Uhr.","category":"TEMPORALE PRÄPOSITION · UM + UHRZEIT","practiceVariants":false,"response":shared_7},
  {"id":"temporal-mixed-am-montag","targetId":"temporal-mixed-am","type":"cloze","word":"am","promptText":"Ich habe ___ Montag frei.","support":"У понеділок я вільний / вільна.","translation":"У понеділок я вільний / вільна.","studyTranslation":"у / на … — день, частина доби, вихідні","example":"Ich habe am Montag frei.","explanation":"День тижня — am (an + dem): am Montag.","category":"TEMPORALE PRÄPOSITION · AM + TAG","practiceVariants":false,"response":shared_8},
  {"id":"temporal-mixed-am-wochenende","targetId":"temporal-mixed-am","type":"cloze","word":"am","promptText":"Wir gehen ___ Wochenende ins Kino.","support":"На вихідних ми йдемо в кіно.","translation":"На вихідних ми йдемо в кіно.","studyTranslation":"у / на … — день, частина доби, вихідні","example":"Wir gehen am Wochenende ins Kino.","explanation":"Вихідні — am Wochenende: am = an + dem, бо das Wochenende.","category":"TEMPORALE PRÄPOSITION · AM + TAG","practiceVariants":false,"response":shared_8},
  {"id":"temporal-mixed-am-abend","targetId":"temporal-mixed-am","type":"cloze","word":"am","promptText":"Er trinkt ___ Abend einen Tee.","support":"Увечері він п’є чай.","translation":"Увечері він п’є чай.","studyTranslation":"у / на … — день, частина доби, вихідні","example":"Er trinkt am Abend einen Tee.","explanation":"Частина доби — am: am Morgen, am Abend. Виняток: in der Nacht.","category":"TEMPORALE PRÄPOSITION · AM + TAG","practiceVariants":false,"response":shared_8},
  {"id":"temporal-mixed-von-baeckerei","targetId":"temporal-mixed-von","type":"cloze","word":"von","promptText":"Die Bäckerei ist ___ 7 bis 18 Uhr geöffnet.","support":"Пекарня відчинена з 7-ї до 18-ї.","translation":"Пекарня відчинена з 7-ї до 18-ї.","studyTranslation":"з … до … — початок і кінець","example":"Die Bäckerei ist von 7 bis 18 Uhr geöffnet.","explanation":"Початок і кінець проміжку — von … bis: von 7 bis 18 Uhr.","category":"TEMPORALE PRÄPOSITION · VON … BIS","practiceVariants":false,"response":shared_9},
  {"id":"temporal-mixed-von-kurs","targetId":"temporal-mixed-von","type":"cloze","word":"von","promptText":"Der Kurs dauert ___ Montag bis Freitag.","support":"Курс триває з понеділка до п’ятниці.","translation":"Курс триває з понеділка до п’ятниці.","studyTranslation":"з … до … — початок і кінець","example":"Der Kurs dauert von Montag bis Freitag.","explanation":"Початок і кінець проміжку — von … bis: von Montag bis Freitag.","category":"TEMPORALE PRÄPOSITION · VON … BIS","practiceVariants":false,"response":shared_9},
  {"id":"temporal-mixed-von-ferien","targetId":"temporal-mixed-von","type":"cloze","word":"von","promptText":"Wir haben ___ Juli bis August Ferien.","support":"З липня до серпня в нас канікули.","translation":"З липня до серпня в нас канікули.","studyTranslation":"з … до … — початок і кінець","example":"Wir haben von Juli bis August Ferien.","explanation":"Початок і кінець проміжку — von … bis: von Juli bis August.","category":"TEMPORALE PRÄPOSITION · VON … BIS","practiceVariants":false,"response":shared_9},
  {"id":"temporal-mixed-vor-event-unterricht","targetId":"temporal-mixed-vor-event","type":"cloze","word":"vor","promptText":"Ich trinke ___ dem Unterricht einen Kaffee.","support":"Перед уроком я п’ю каву.","translation":"Перед уроком я п’ю каву.","studyTranslation":"перед подією","example":"Ich trinke vor dem Unterricht einen Kaffee.","explanation":"«Перед подією» — vor + Dativ: vor dem Unterricht.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"response":shared_10},
  {"id":"temporal-mixed-vor-event-film","targetId":"temporal-mixed-vor-event","type":"cloze","word":"vor","promptText":"Wir essen ___ dem Film eine Pizza.","support":"Перед фільмом ми їмо піцу.","translation":"Перед фільмом ми їмо піцу.","studyTranslation":"перед подією","example":"Wir essen vor dem Film eine Pizza.","explanation":"«Перед подією» — vor + Dativ: vor dem Film.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"response":shared_10},
  {"id":"temporal-mixed-vor-event-interview","targetId":"temporal-mixed-vor-event","type":"cloze","word":"vor","promptText":"Er ist ___ dem Interview nervös.","support":"Він нервує перед співбесідою.","translation":"Він нервує перед співбесідою.","studyTranslation":"перед подією","example":"Er ist vor dem Interview nervös.","explanation":"«Перед подією» — vor + Dativ: vor dem Interview.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"response":shared_10},
  {"id":"temporal-mixed-nach-event-kurs","targetId":"temporal-mixed-nach-event","type":"cloze","word":"nach","promptText":"Ich gehe ___ dem Kurs schwimmen.","support":"Після курсу я йду плавати.","translation":"Після курсу я йду плавати.","studyTranslation":"після події","example":"Ich gehe nach dem Kurs schwimmen.","explanation":"«Після події» — nach + Dativ: nach dem Kurs.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"response":shared_11},
  {"id":"temporal-mixed-nach-event-arbeit","targetId":"temporal-mixed-nach-event","type":"cloze","word":"nach","promptText":"Sie ruft mich ___ der Arbeit an.","support":"Вона телефонує мені після роботи.","translation":"Вона телефонує мені після роботи.","studyTranslation":"після події","example":"Sie ruft mich nach der Arbeit an.","explanation":"«Після події» — nach + Dativ: nach der Arbeit.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"response":shared_11},
  {"id":"temporal-mixed-nach-event-essen","targetId":"temporal-mixed-nach-event","type":"cloze","word":"nach","promptText":"Wir trinken ___ dem Essen einen Espresso.","support":"Після їжі ми п’ємо еспресо.","translation":"Після їжі ми п’ємо еспресо.","studyTranslation":"після події","example":"Wir trinken nach dem Essen einen Espresso.","explanation":"«Після події» — nach + Dativ: nach dem Essen.","category":"TEMPORALE PRÄPOSITION · NACH + DATIV","practiceVariants":false,"response":shared_11},
  {"id":"temporal-mixed-in-minuten","targetId":"temporal-mixed-in","type":"cloze","word":"in","promptText":"Der Zug kommt ___ zehn Minuten.","support":"Потяг прибуде через десять хвилин.","translation":"Потяг прибуде через десять хвилин.","studyTranslation":"через … — момент у майбутньому","example":"Der Zug kommt in zehn Minuten.","explanation":"«Через» (у майбутньому) — in + Dativ: in zehn Minuten.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"response":shared_12},
  {"id":"temporal-mixed-in-meer","targetId":"temporal-mixed-in","type":"cloze","word":"in","promptText":"Wir fahren ___ zwei Wochen ans Meer.","support":"Через два тижні ми їдемо на море.","translation":"Через два тижні ми їдемо на море.","studyTranslation":"через … — момент у майбутньому","example":"Wir fahren in zwei Wochen ans Meer.","explanation":"«Через» (у майбутньому) — in + Dativ: in zwei Wochen.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"response":shared_12},
  {"id":"temporal-mixed-in-geburtstag","targetId":"temporal-mixed-in","type":"cloze","word":"in","promptText":"Ich habe ___ drei Tagen Geburtstag.","support":"Через три дні в мене день народження.","translation":"Через три дні в мене день народження.","studyTranslation":"через … — момент у майбутньому","example":"Ich habe in drei Tagen Geburtstag.","explanation":"«Через» (у майбутньому) — in + Dativ з -n у множині: in drei Tagen.","category":"TEMPORALE PRÄPOSITION · IN + DATIV","practiceVariants":false,"response":shared_12},
  {"id":"temporal-mixed-vor-ago-gesehen","targetId":"temporal-mixed-vor-ago","type":"cloze","word":"vor","promptText":"Ich habe ihn ___ zwei Tagen gesehen.","support":"Я бачив / бачила його два дні тому.","translation":"Я бачив / бачила його два дні тому.","studyTranslation":"… тому — момент у минулому","example":"Ich habe ihn vor zwei Tagen gesehen.","explanation":"«… тому» (у минулому) — vor + Dativ з -n у множині: vor zwei Tagen.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"response":shared_10},
  {"id":"temporal-mixed-vor-ago-hund","targetId":"temporal-mixed-vor-ago","type":"cloze","word":"vor","promptText":"Sie hat ___ einem Monat einen Hund gekauft.","support":"Вона купила собаку місяць тому.","translation":"Вона купила собаку місяць тому.","studyTranslation":"… тому — момент у минулому","example":"Sie hat vor einem Monat einen Hund gekauft.","explanation":"«… тому» (у минулому) — vor + Dativ: vor einem Monat.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"response":shared_10},
  {"id":"temporal-mixed-vor-ago-gegessen","targetId":"temporal-mixed-vor-ago","type":"cloze","word":"vor","promptText":"Wir haben ___ einer Stunde gegessen.","support":"Ми поїли годину тому.","translation":"Ми поїли годину тому.","studyTranslation":"… тому — момент у минулому","example":"Wir haben vor einer Stunde gegessen.","explanation":"«… тому» (у минулому) — vor + Dativ: vor einer Stunde.","category":"TEMPORALE PRÄPOSITION · VOR + DATIV","practiceVariants":false,"response":shared_10},
  {"id":"temporal-mixed-fuer-bei-uns","targetId":"temporal-mixed-fuer","type":"cloze","word":"für","promptText":"Er bleibt ___ eine Woche bei uns.","support":"Він залишається в нас на тиждень.","translation":"Він залишається в нас на тиждень.","studyTranslation":"на … — запланований строк","example":"Er bleibt für eine Woche bei uns.","explanation":"«На» який строк (Wie lange?) — für + Akkusativ: für eine Woche.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"response":shared_13},
  {"id":"temporal-mixed-fuer-deutschland","targetId":"temporal-mixed-fuer","type":"cloze","word":"für","promptText":"Ich gehe ___ ein Jahr nach Deutschland.","support":"Я їду до Німеччини на рік.","translation":"Я їду до Німеччини на рік.","studyTranslation":"на … — запланований строк","example":"Ich gehe für ein Jahr nach Deutschland.","explanation":"«На» який строк (Wie lange?) — für + Akkusativ: für ein Jahr.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"response":shared_13},
  {"id":"temporal-mixed-fuer-auto","targetId":"temporal-mixed-fuer","type":"cloze","word":"für","promptText":"Wir mieten ___ drei Tage ein Auto.","support":"Ми беремо машину напрокат на три дні.","translation":"Ми беремо машину напрокат на три дні.","studyTranslation":"на … — запланований строк","example":"Wir mieten für drei Tage ein Auto.","explanation":"«На» який строк (Wie lange?) — für + Akkusativ без -n: für drei Tage.","category":"TEMPORALE PRÄPOSITION · FÜR + AKKUSATIV","practiceVariants":false,"response":shared_13},
  {"id":"temporal-sentence-time-first-fitnessstudio","targetId":"temporal-sentence-time-first","type":"sentence-build","word":"Nach der Arbeit gehe ich ins Fitnessstudio.","promptText":"ins Fitnessstudio / ich / gehen / nach der Arbeit","support":"Після роботи я йду в спортзал.","translation":"Після роботи я йду в спортзал.","example":"Ich gehe nach der Arbeit ins Fitnessstudio.","exampleTranslation":"Після роботи я йду в спортзал.","explanation":"Вираз часу на першому місці → gehe лишається другим, ich стоїть після нього. Ich на початку теж правильно.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":shared_15,"response":{"mode":"text","scope":"sentence","accepted":["Nach der Arbeit gehe ich ins Fitnessstudio.","Ich gehe nach der Arbeit ins Fitnessstudio."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-time-first-fruehstueck","targetId":"temporal-sentence-time-first","type":"sentence-build","word":"Vor dem Frühstück joggt sie.","promptText":"joggen / vor dem Frühstück / sie","support":"Перед сніданком вона бігає.","translation":"Перед сніданком вона бігає.","example":"Sie joggt vor dem Frühstück.","exampleTranslation":"Перед сніданком вона бігає.","explanation":"Вираз часу на першому місці → joggt лишається другим, sie стоїть після нього. Sie на початку теж правильно.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Vor dem Frühstück"},{"role":"verb","text":"joggt"},{"role":"middle","text":"sie"}]],"response":{"mode":"text","scope":"sentence","accepted":["Vor dem Frühstück joggt sie.","Sie joggt vor dem Frühstück."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-time-first-spanien","targetId":"temporal-sentence-time-first","type":"sentence-build","word":"In zwei Wochen fliegen wir nach Spanien.","promptText":"nach Spanien / wir / in zwei Wochen / fliegen","support":"Через два тижні ми летимо до Іспанії.","translation":"Через два тижні ми летимо до Іспанії.","example":"Wir fliegen in zwei Wochen nach Spanien.","exampleTranslation":"Через два тижні ми летимо до Іспанії.","explanation":"Вираз часу на першому місці → fliegen лишається другим, wir — після нього. Напрямок nach Spanien стоїть у кінці.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"In zwei Wochen"},{"role":"verb","text":"fliegen"},{"role":"middle","text":"wir nach Spanien"}]],"response":{"mode":"text","scope":"sentence","accepted":["In zwei Wochen fliegen wir nach Spanien.","Wir fliegen in zwei Wochen nach Spanien."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-separable-aufstehen","targetId":"temporal-sentence-separable","type":"sentence-build","word":"Ich stehe um 7 Uhr auf.","promptText":"aufstehen / um 7 Uhr / ich","support":"Я встаю о 7-й.","translation":"Я встаю о 7-й.","example":"Um 7 Uhr stehe ich auf.","exampleTranslation":"Я встаю о 7-й.","explanation":"Aufstehen відокремлюється: stehe на другому місці, префікс auf — у кінці. Um 7 Uhr може стояти й на початку.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"stehe"},{"role":"middle","text":"um 7 Uhr"},{"role":"end","text":"auf"}]],"response":{"mode":"text","scope":"sentence","accepted":["Ich stehe um 7 Uhr auf.","Um 7 Uhr stehe ich auf."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-separable-einkaufen","targetId":"temporal-sentence-separable","type":"sentence-build","word":"Wir kaufen am Samstag ein.","promptText":"am Samstag / einkaufen / wir","support":"У суботу ми робимо покупки.","translation":"У суботу ми робимо покупки.","example":"Am Samstag kaufen wir ein.","exampleTranslation":"У суботу ми робимо покупки.","explanation":"Einkaufen відокремлюється: kaufen на другому місці, префікс ein — у кінці. Am Samstag може стояти й на початку.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"kaufen"},{"role":"middle","text":"am Samstag"},{"role":"end","text":"ein"}]],"response":{"mode":"text","scope":"sentence","accepted":["Wir kaufen am Samstag ein.","Am Samstag kaufen wir ein."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-separable-anfangen","targetId":"temporal-sentence-separable","type":"sentence-build","word":"Der Film fängt um 20 Uhr an.","promptText":"um 20 Uhr / der Film / anfangen","support":"Фільм починається о 20-й.","translation":"Фільм починається о 20-й.","example":"Um 20 Uhr fängt der Film an.","exampleTranslation":"Фільм починається о 20-й.","explanation":"Anfangen відокремлюється й змінює a → ä: fängt на другому місці, an — у кінці.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Der Film"},{"role":"verb","text":"fängt"},{"role":"middle","text":"um 20 Uhr"},{"role":"end","text":"an"}]],"response":{"mode":"text","scope":"sentence","accepted":["Der Film fängt um 20 Uhr an.","Um 20 Uhr fängt der Film an."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-perfekt-umziehen","targetId":"temporal-sentence-perfekt","type":"sentence-build","word":"Ich bin vor einer Woche umgezogen.","promptText":"umziehen / vor einer Woche / ich","support":"Я переїхав / переїхала тиждень тому. (Perfekt)","translation":"Я переїхав / переїхала тиждень тому. (Perfekt)","example":"Vor einer Woche bin ich umgezogen.","exampleTranslation":"Я переїхав / переїхала тиждень тому. (Perfekt)","explanation":"Perfekt: bin на другому місці, Partizip II umgezogen — у кінці. Vor einer Woche стоїть між ними або на початку.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"bin"},{"role":"middle","text":"vor einer Woche"},{"role":"end","text":"umgezogen"}]],"response":{"mode":"text","scope":"sentence","accepted":["Ich bin vor einer Woche umgezogen.","Vor einer Woche bin ich umgezogen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-perfekt-deutschland","targetId":"temporal-sentence-perfekt","type":"sentence-build","word":"Er ist vor zwei Jahren nach Deutschland gekommen.","promptText":"nach Deutschland / er / kommen / vor zwei Jahren","support":"Він приїхав до Німеччини два роки тому. (Perfekt)","translation":"Він приїхав до Німеччини два роки тому. (Perfekt)","example":"Vor zwei Jahren ist er nach Deutschland gekommen.","exampleTranslation":"Він приїхав до Німеччини два роки тому. (Perfekt)","explanation":"Perfekt: ist на другому місці, gekommen — у кінці. Час стоїть перед напрямком: vor zwei Jahren nach Deutschland.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Er"},{"role":"verb","text":"ist"},{"role":"middle","text":"vor zwei Jahren nach Deutschland"},{"role":"end","text":"gekommen"}]],"response":{"mode":"text","scope":"sentence","accepted":["Er ist vor zwei Jahren nach Deutschland gekommen.","Vor zwei Jahren ist er nach Deutschland gekommen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-perfekt-gegessen","targetId":"temporal-sentence-perfekt","type":"sentence-build","word":"Ich habe vor zwei Stunden gegessen.","promptText":"essen / ich / vor zwei Stunden","support":"Я їв / їла дві години тому. (Perfekt)","translation":"Я їв / їла дві години тому. (Perfekt)","example":"Vor zwei Stunden habe ich gegessen.","exampleTranslation":"Я їв / їла дві години тому. (Perfekt)","explanation":"Perfekt: habe на другому місці, Partizip II gegessen — у кінці. Vor zwei Stunden — між ними або на початку.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"habe"},{"role":"middle","text":"vor zwei Stunden"},{"role":"end","text":"gegessen"}]],"response":{"mode":"text","scope":"sentence","accepted":["Ich habe vor zwei Stunden gegessen.","Vor zwei Stunden habe ich gegessen."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-duration-urlaub","targetId":"temporal-sentence-duration","type":"sentence-build","word":"Ich habe für zwei Wochen Urlaub.","promptText":"Urlaub / ich / für zwei Wochen / haben","support":"У мене відпустка на два тижні.","translation":"У мене відпустка на два тижні.","example":"Für zwei Wochen habe ich Urlaub.","exampleTranslation":"У мене відпустка на два тижні.","explanation":"Habe стоїть на другому місці; für zwei Wochen — перед Urlaub або на початку речення.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"habe"},{"role":"middle","text":"für zwei Wochen Urlaub"}]],"response":{"mode":"text","scope":"sentence","accepted":["Ich habe für zwei Wochen Urlaub.","Für zwei Wochen habe ich Urlaub."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-duration-eltern","targetId":"temporal-sentence-duration","type":"sentence-build","word":"Meine Eltern kommen für eine Woche zu uns.","promptText":"zu uns / für eine Woche / meine Eltern / kommen","support":"Мої батьки приїжджають до нас на тиждень.","translation":"Мої батьки приїжджають до нас на тиждень.","example":"Für eine Woche kommen meine Eltern zu uns.","exampleTranslation":"Мої батьки приїжджають до нас на тиждень.","explanation":"Kommen стоїть на другому місці. Час іде перед напрямком: für eine Woche zu uns.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Meine Eltern"},{"role":"verb","text":"kommen"},{"role":"middle","text":"für eine Woche zu uns"}]],"response":{"mode":"text","scope":"sentence","accepted":["Meine Eltern kommen für eine Woche zu uns.","Für eine Woche kommen meine Eltern zu uns."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-duration-hamburg","targetId":"temporal-sentence-duration","type":"sentence-build","word":"Mein Bruder kommt für drei Tage nach Hamburg.","promptText":"nach Hamburg / mein Bruder / kommen / für drei Tage","support":"Мій брат приїжджає до Гамбурга на три дні.","translation":"Мій брат приїжджає до Гамбурга на три дні.","example":"Für drei Tage kommt mein Bruder nach Hamburg.","exampleTranslation":"Мій брат приїжджає до Гамбурга на три дні.","explanation":"Kommt стоїть на другому місці. Час іде перед напрямком: für drei Tage nach Hamburg.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Mein Bruder"},{"role":"verb","text":"kommt"},{"role":"middle","text":"für drei Tage nach Hamburg"}]],"response":{"mode":"text","scope":"sentence","accepted":["Mein Bruder kommt für drei Tage nach Hamburg.","Für drei Tage kommt mein Bruder nach Hamburg."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-range-arbeiten","targetId":"temporal-sentence-range","type":"sentence-build","word":"Ich arbeite von 9 bis 17 Uhr.","promptText":"arbeiten / von 9 bis 17 Uhr / ich","support":"Я працюю з 9-ї до 17-ї.","translation":"Я працюю з 9-ї до 17-ї.","example":"Von 9 bis 17 Uhr arbeite ich.","exampleTranslation":"Я працюю з 9-ї до 17-ї.","explanation":"Arbeite стоїть на другому місці. Von 9 bis 17 Uhr — один вираз часу, тому з ним на початку дієслово теж друге.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Ich"},{"role":"verb","text":"arbeite"},{"role":"middle","text":"von 9 bis 17 Uhr"}]],"response":{"mode":"text","scope":"sentence","accepted":["Ich arbeite von 9 bis 17 Uhr.","Von 9 bis 17 Uhr arbeite ich."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-range-schule","targetId":"temporal-sentence-range","type":"sentence-build","word":"Die Kinder gehen von Montag bis Freitag in die Schule.","promptText":"in die Schule / die Kinder / von Montag bis Freitag / gehen","support":"Діти ходять до школи з понеділка до п’ятниці.","translation":"Діти ходять до школи з понеділка до п’ятниці.","example":"Von Montag bis Freitag gehen die Kinder in die Schule.","exampleTranslation":"Діти ходять до школи з понеділка до п’ятниці.","explanation":"Gehen стоїть на другому місці. Час іде перед напрямком: von Montag bis Freitag in die Schule.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Die Kinder"},{"role":"verb","text":"gehen"},{"role":"middle","text":"von Montag bis Freitag in die Schule"}]],"response":{"mode":"text","scope":"sentence","accepted":["Die Kinder gehen von Montag bis Freitag in die Schule.","Von Montag bis Freitag gehen die Kinder in die Schule."],"caseSensitive":false,"punctuationSensitive":false}},
  {"id":"temporal-sentence-range-pause","targetId":"temporal-sentence-range","type":"sentence-build","word":"Wir machen von 12 bis 13 Uhr Pause.","promptText":"Pause / wir / machen / von 12 bis 13 Uhr","support":"З 12-ї до 13-ї в нас перерва.","translation":"З 12-ї до 13-ї в нас перерва.","example":"Von 12 bis 13 Uhr machen wir Pause.","exampleTranslation":"З 12-ї до 13-ї в нас перерва.","explanation":"Machen стоїть на другому місці, Pause як частина виразу Pause machen — після часу.","category":"TEMPORALE PRÄPOSITION · SATZBAU","structure":[[{"role":"first","text":"Wir"},{"role":"verb","text":"machen"},{"role":"middle","text":"von 12 bis 13 Uhr Pause"}]],"response":{"mode":"text","scope":"sentence","accepted":["Wir machen von 12 bis 13 Uhr Pause.","Von 12 bis 13 Uhr machen wir Pause."],"caseSensitive":false,"punctuationSensitive":false}}
];

const cardsByKey = Object.fromEntries(cards.map((card) => [card.id, card]));

export default {
  "title": "Прийменники часу: vor, in, nach, für",
  "label": "Прийменники часу: vor, in, nach, für",
  "badge": "vor",
  "tip": "Спочатку визнач значення — перед, після, тому, через чи на строк, — потім відмінок: vor, in, nach + Dativ, für + Akkusativ.",
  "guide": {
    "title": "Прийменники часу: vor, in, nach, für",
    "intro": "Um, am та im повторіть в уроці «Часові вирази». Тут вивчайте, як сказати «перед», «після», «… тому», «через …» і «на (строк)». Після vor, in і nach іменник стоїть у Dativ, після für — в Akkusativ.",
    "rules": [
      {
        "title": "Vor і nach + подія",
        "detail": "Vor означає «перед подією», nach — «після події». Обидва прийменники вимагають Dativ.",
        "formula": "vor dem Essen · nach der Arbeit · nach den Ferien"
      },
      {
        "title": "Vor + проміжок: «… тому»",
        "detail": "Vor із проміжком часу показує, коли щось сталося в минулому. Запитання: Wann?",
        "formula": "vor einer Woche · vor zwei Jahren"
      },
      {
        "title": "In + проміжок: «через …»",
        "detail": "In показує момент у майбутньому, коли щось станеться. Запитання: Wann?",
        "formula": "in zwei Minuten · in einem Monat"
      },
      {
        "title": "Für + Akkusativ: «на (строк)»",
        "detail": "Für називає запланований строк — як довго щось триватиме. Запитання: (Für) wie lange?",
        "formula": "für eine Woche · für zwei Jahre"
      },
      {
        "title": "Артиклі після прийменників часу",
        "detail": "Колонки — рід іменника. Неозначений артикль змінюється так само: в Akkusativ einen · ein · eine, в Dativ einem · einem · einer.",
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
              "label": "Akk.",
              "title": "Akkusativ",
              "cells": [
                "den",
                "das",
                "die",
                "die"
              ]
            },
            {
              "label": "Dat.",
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
          "note": "Виділено зміни порівняно з Nominativ: в Akkusativ змінюється лише der → den, у Dativ — усі артиклі."
        }
      },
      {
        "title": "Dativ множини отримує -n",
        "detail": "Після vor, in і nach іменник у множині отримує -n, якщо його ще немає. Після für (Akkusativ) -n не додається.",
        "formula": "in drei Tagen ↔ für drei Tage"
      },
      {
        "title": "Um, am, von … bis",
        "detail": "Um — точний час на годиннику, am — день тижня, частина доби або вихідні, von … bis — початок і кінець проміжку.",
        "formula": "um 9 Uhr · am Montag · von 9 bis 17 Uhr",
        "visual": {
          "clocks": [
            {
              "hour": 9,
              "minute": 0,
              "text": "um 9 Uhr"
            }
          ]
        }
      },
      {
        "title": "Вираз часу на початку речення",
        "detail": "Вираз часу може стояти на першому місці. Відмінюване дієслово лишається другим, підмет іде після нього, префікс або Partizip II — у кінці.",
        "formula": "Nach der Arbeit gehe ich ins Fitnessstudio.",
        "visual": {
          "structure": shared_15
        }
      }
    ]
  },
  "id": "temporal-prepositions",
  "catalog": {"title":"Прийменники часу: vor, in, nach, für","germanTitle":"Temporale Präpositionen: vor, in, nach, für","outcome":"Казати, коли щось сталося чи станеться і скільки триватиме: vor, in, nach + Dativ, für + Akkusativ, а також um, am, von … bis.","className":"Граматика","level":"A1"},
  cards,
  stages: [
    {
      "id": "temporal-event-learn",
      "title": "Вивчення: перед і після події",
      "objective": "Вивчіть vor (перед) і nach (після) з назвою події. Обидва вимагають Dativ: dem, der або den і -n у множині.",
      "mode": "learn",
      "chapter": "Перед і після події · vor, nach",
      "phase": "Вивчення",
      "progressId": "temporal-event-learn",
      cards: selectCards(cardsByKey, [
        "temporal-event-vor-dem-essen",
        "temporal-event-vor-dem-fruehstueck",
        "temporal-event-vor-dem-deutschkurs",
        "temporal-event-vor-der-pruefung",
        "temporal-event-vor-der-party",
        "temporal-event-vor-der-reise",
        "temporal-event-vor-den-pruefungen",
        "temporal-event-vor-den-feiertagen",
        "temporal-event-vor-den-ferien",
        "temporal-event-nach-dem-meeting",
        "temporal-event-nach-dem-abendessen",
        "temporal-event-nach-dem-unterricht",
        "temporal-event-nach-der-arbeit",
        "temporal-event-nach-der-pause",
        "temporal-event-nach-der-schule",
        "temporal-event-nach-den-kursen",
        "temporal-event-nach-den-sommerferien",
        "temporal-event-nach-den-hausaufgaben"
      ]),
    },
    {
      "id": "temporal-event-practice",
      "title": "Практика: перед і після події",
      "objective": "Впишіть прийменник і артикль у Dativ. Значення підказує контекст, артикль — рід або множина іменника.",
      "mode": "input",
      "chapter": "Перед і після події · vor, nach",
      "phase": "Практика",
      "progressId": "temporal-event-practice",
      "categoryBeforeCheck": "TEMPORALE PRÄPOSITION",
      cards: selectCards(cardsByKey, [
        "temporal-event-vor-dem-essen",
        "temporal-event-vor-dem-fruehstueck",
        "temporal-event-vor-dem-deutschkurs",
        "temporal-event-vor-der-pruefung",
        "temporal-event-vor-der-party",
        "temporal-event-vor-der-reise",
        "temporal-event-vor-den-pruefungen",
        "temporal-event-vor-den-feiertagen",
        "temporal-event-vor-den-ferien",
        "temporal-event-nach-dem-meeting",
        "temporal-event-nach-dem-abendessen",
        "temporal-event-nach-dem-unterricht",
        "temporal-event-nach-der-arbeit",
        "temporal-event-nach-der-pause",
        "temporal-event-nach-der-schule",
        "temporal-event-nach-den-kursen",
        "temporal-event-nach-den-sommerferien",
        "temporal-event-nach-den-hausaufgaben"
      ]),
    },
    {
      "id": "temporal-span-learn",
      "title": "Вивчення: тому, через, на",
      "objective": "Порівняйте vor (тому) та in (через) з Dativ і für (на який строк) з Akkusativ. Зверніть увагу на -n у Dativ множини.",
      "mode": "learn",
      "chapter": "Тому, через, на · vor, in, für",
      "phase": "Вивчення",
      "progressId": "temporal-span-learn",
      cards: selectCards(cardsByKey, [
        "temporal-span-vor-singular-woche",
        "temporal-span-vor-singular-jahr",
        "temporal-span-vor-singular-stunde",
        "temporal-span-vor-plural-jahren",
        "temporal-span-vor-plural-stunden",
        "temporal-span-vor-plural-tagen",
        "temporal-span-in-singular-woche",
        "temporal-span-in-singular-stunde",
        "temporal-span-in-singular-monat",
        "temporal-span-in-plural-minuten",
        "temporal-span-in-plural-tagen",
        "temporal-span-in-plural-monaten",
        "temporal-span-fuer-singular-woche",
        "temporal-span-fuer-singular-jahr",
        "temporal-span-fuer-singular-monat",
        "temporal-span-fuer-plural-tage",
        "temporal-span-fuer-plural-jahre",
        "temporal-span-fuer-plural-monate"
      ]),
    },
    {
      "id": "temporal-span-practice",
      "title": "Практика: тому, через, на",
      "objective": "Напишіть увесь вираз часу: прийменник, артикль або число та іменник. Після vor і in — Dativ, після für — Akkusativ.",
      "mode": "input",
      "chapter": "Тому, через, на · vor, in, für",
      "phase": "Практика",
      "progressId": "temporal-span-practice",
      "categoryBeforeCheck": "TEMPORALE PRÄPOSITION",
      cards: selectCards(cardsByKey, [
        "temporal-span-vor-singular-woche",
        "temporal-span-vor-singular-jahr",
        "temporal-span-vor-singular-stunde",
        "temporal-span-vor-plural-jahren",
        "temporal-span-vor-plural-stunden",
        "temporal-span-vor-plural-tagen",
        "temporal-span-in-singular-woche",
        "temporal-span-in-singular-stunde",
        "temporal-span-in-singular-monat",
        "temporal-span-in-plural-minuten",
        "temporal-span-in-plural-tagen",
        "temporal-span-in-plural-monaten",
        "temporal-span-fuer-singular-woche",
        "temporal-span-fuer-singular-jahr",
        "temporal-span-fuer-singular-monat",
        "temporal-span-fuer-plural-tage",
        "temporal-span-fuer-plural-jahre",
        "temporal-span-fuer-plural-monate"
      ]),
    },
    {
      "id": "temporal-mixed-learn",
      "title": "Вивчення: усі прийменники часу",
      "objective": "Порівняйте вісім моделей у контексті: um, am, von … bis, vor, nach, in і für.",
      "mode": "learn",
      "chapter": "Змішані прийменники часу",
      "phase": "Вивчення",
      "progressId": "temporal-mixed-learn",
      cards: selectCards(cardsByKey, [
        "temporal-mixed-um-kurs",
        "temporal-mixed-um-halb-sieben",
        "temporal-mixed-um-mittag",
        "temporal-mixed-am-montag",
        "temporal-mixed-am-wochenende",
        "temporal-mixed-am-abend",
        "temporal-mixed-von-baeckerei",
        "temporal-mixed-von-kurs",
        "temporal-mixed-von-ferien",
        "temporal-mixed-vor-event-unterricht",
        "temporal-mixed-vor-event-film",
        "temporal-mixed-vor-event-interview",
        "temporal-mixed-nach-event-kurs",
        "temporal-mixed-nach-event-arbeit",
        "temporal-mixed-nach-event-essen",
        "temporal-mixed-in-minuten",
        "temporal-mixed-in-meer",
        "temporal-mixed-in-geburtstag",
        "temporal-mixed-vor-ago-gesehen",
        "temporal-mixed-vor-ago-hund",
        "temporal-mixed-vor-ago-gegessen",
        "temporal-mixed-fuer-bei-uns",
        "temporal-mixed-fuer-deutschland",
        "temporal-mixed-fuer-auto"
      ]),
    },
    {
      "id": "temporal-mixed-practice",
      "title": "Змішана практика прийменників часу",
      "objective": "Самостійно оберіть один прийменник за значенням речення: точний час, день, проміжок, перед, після, тому, через чи на строк.",
      "mode": "input",
      "chapter": "Змішані прийменники часу",
      "phase": "Практика",
      "progressId": "temporal-mixed-practice",
      "categoryBeforeCheck": "TEMPORALE PRÄPOSITION",
      cards: selectCards(cardsByKey, [
        "temporal-mixed-um-kurs",
        "temporal-mixed-um-halb-sieben",
        "temporal-mixed-um-mittag",
        "temporal-mixed-am-montag",
        "temporal-mixed-am-wochenende",
        "temporal-mixed-am-abend",
        "temporal-mixed-von-baeckerei",
        "temporal-mixed-von-kurs",
        "temporal-mixed-von-ferien",
        "temporal-mixed-vor-event-unterricht",
        "temporal-mixed-vor-event-film",
        "temporal-mixed-vor-event-interview",
        "temporal-mixed-nach-event-kurs",
        "temporal-mixed-nach-event-arbeit",
        "temporal-mixed-nach-event-essen",
        "temporal-mixed-in-minuten",
        "temporal-mixed-in-meer",
        "temporal-mixed-in-geburtstag",
        "temporal-mixed-vor-ago-gesehen",
        "temporal-mixed-vor-ago-hund",
        "temporal-mixed-vor-ago-gegessen",
        "temporal-mixed-fuer-bei-uns",
        "temporal-mixed-fuer-deutschland",
        "temporal-mixed-fuer-auto"
      ]),
    },
    {
      "id": "temporal-sentences-learn",
      "title": "Вивчення: речення з виразами часу",
      "objective": "Подивіться, де стоїть вираз часу. Він може починати речення, але відмінюване дієслово завжди лишається на другому місці.",
      "mode": "learn",
      "chapter": "Речення з виразами часу",
      "phase": "Вивчення",
      "progressId": "temporal-sentences-learn",
      cards: selectCards(cardsByKey, [
        "temporal-sentence-time-first-fitnessstudio",
        "temporal-sentence-time-first-fruehstueck",
        "temporal-sentence-time-first-spanien",
        "temporal-sentence-separable-aufstehen",
        "temporal-sentence-separable-einkaufen",
        "temporal-sentence-separable-anfangen",
        "temporal-sentence-perfekt-umziehen",
        "temporal-sentence-perfekt-deutschland",
        "temporal-sentence-perfekt-gegessen",
        "temporal-sentence-duration-urlaub",
        "temporal-sentence-duration-eltern",
        "temporal-sentence-duration-hamburg",
        "temporal-sentence-range-arbeiten",
        "temporal-sentence-range-schule",
        "temporal-sentence-range-pause"
      ]),
    },
    {
      "id": "temporal-sentences-practice",
      "title": "Побудова речень з виразами часу",
      "objective": "Складіть повне речення з фрагментів: відмініть дієслово й поставте його на друге місце, а префікс чи Partizip II — у кінець.",
      "mode": "input",
      "chapter": "Речення з виразами часу",
      "phase": "Практика",
      "progressId": "temporal-sentences-practice",
      cards: selectCards(cardsByKey, [
        "temporal-sentence-time-first-fitnessstudio",
        "temporal-sentence-time-first-fruehstueck",
        "temporal-sentence-time-first-spanien",
        "temporal-sentence-separable-aufstehen",
        "temporal-sentence-separable-einkaufen",
        "temporal-sentence-separable-anfangen",
        "temporal-sentence-perfekt-umziehen",
        "temporal-sentence-perfekt-deutschland",
        "temporal-sentence-perfekt-gegessen",
        "temporal-sentence-duration-urlaub",
        "temporal-sentence-duration-eltern",
        "temporal-sentence-duration-hamburg",
        "temporal-sentence-range-arbeiten",
        "temporal-sentence-range-schule",
        "temporal-sentence-range-pause"
      ]),
    },
  ],
};
