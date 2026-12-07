export const lessonClasses = [
  { name: "Лексика", glyph: "lexicon", summary: "Слова та їхнє значення" },
  { name: "Морфологія", glyph: "morphology", summary: "Форми слів: закінчення й відмінювання" },
  { name: "Граматика", glyph: "grammar", summary: "Вибір форми за правилом" },
  { name: "Синтаксис", glyph: "syntax", summary: "Порядок слів у реченні" }
];

export const lessonClassGlyphs = {
  lexicon: '<rect x="3" y="4.5" width="18" height="15" rx="3"/><circle cx="8" cy="10" r="1.9" fill="currentColor" stroke="none"/><path d="M12.5 10h4.5M7 15h10"/>',
  morphology: '<rect x="2.5" y="7" width="12" height="10" rx="2.2"/><rect x="15.5" y="7" width="6" height="10" rx="2.2" fill="currentColor"/>',
  grammar: '<path d="M12 21v-6.5M12 14.5 6.5 8.5M12 14.5l5.5-6"/><circle cx="6" cy="6" r="2.4"/><circle cx="18" cy="6" r="2.4" fill="currentColor"/>',
  syntax: '<rect x="1.8" y="7.5" width="5.6" height="9" rx="1.6"/><rect x="9.2" y="7.5" width="5.6" height="9" rx="1.6" fill="currentColor"/><rect x="16.6" y="7.5" width="5.6" height="9" rx="1.6"/>'
};

const ukrainianPluralRules = new Intl.PluralRules("uk");

export function pluralForm(number, one, few, many) {
  const form = ukrainianPluralRules.select(number);
  return form === "one" ? one : form === "few" ? few : many;
}

export function counted(number, one, few, many) {
  return `${number} ${pluralForm(number, one, few, many)}`;
}

export const categoryLabels = {
  "QUESTION WORD": "Питальне слово", "PLACE & DIRECTION": "Місце й напрямок", "TIME & REASON": "Час і причина",
  "PERSONAL PRONOUN": "Особовий займенник", "PERSONALPRONOMEN": "Особові займенники", "REFLEXIVPRONOMEN": "Зворотні займенники",
  "POSSESSIVE PRONOUN": "Присвійний займенник", "POSSESSIVE ENDING": "Присвійне закінчення",
  "VERB SEIN": "Дієслово sein", "WEAK VERB": "Слабке дієслово", "EXTRA -E": "Додаткове -e",
  "SIBILANT STEM": "Основа на свистячий звук", "STRONG VERB": "Сильне дієслово",
  "VERB FORMS": "Форми дієслова", "PAST VERB FORMS": "Минулий час", "PRÄTERITUM": "Минулий час", "RECALL": "Пригадування",
  "SATZRAHMEN": "Рамка речення", "HABEN ODER SEIN": "Haben чи sein", "TRENNBAR": "Відокремлювані",
  "GE-…-T": "Схема ge-…-t", "-IEREN": "Дієслова на -ieren",
  "OHNE GE-": "Без ge-", "UNREGELMÄSSIG": "Неправильні форми", "TRENNBAR + STARK": "Відокремлювані сильні",
  "UNTRENNBAR": "Невідокремлювані", "BESONDERE FORM": "Особлива форма",
  "CLOZE PRACTICE": "Пропуск у реченні", "TRANSLATION PRACTICE": "Переклад",
  "MODALVERB": "Модальне дієслово", "MODALVERBEN": "Модальні дієслова",
  "SOLLEN": "Дієслово sollen", "FORMEN": "Форми", "GEBRAUCH": "Уживання", "VERGLEICH": "Порівняння",
  "LÜCKENTEXT": "Пропуск у реченні", "MÖGEN ODER MÖCHTEN": "Mögen чи möchten",
  "AUSSAGESATZ": "Розповідне речення", "JA/NEIN-FRAGE": "Загальне запитання", "W-FRAGE": "Спеціальне запитання",
  "SATZBILDUNG": "Побудова речення", "VERB": "Дієслово", "FREQUENCY ADVERB": "Прислівник частотності",
  "LOKALE PRÄPOSITIONEN": "Прийменники місця", "SATZBAU": "Будова речення", "PRÄPOSITION": "Прийменник",
  "ZEIT": "Час", "TAG & DATUM": "День і дата", "TAGESZEIT": "Частина доби", "MONAT & JAHRESZEIT": "Місяць і пора року",
  "ZEITRAUM": "Проміжок часу", "ZEITADVERB": "Прислівник часу", "NACHT": "Ніч", "ZEITAUSDRUCK": "Часовий вираз",
  "UHRZEIT": "Час на годиннику", "GESPROCHEN": "Розмовна форма", "ZEIT-ARBEITSBLATT": "Час і розпорядок дня",
  "WORTSCHATZ": "Лексика", "ALLTAG": "Повсякденне життя", "ABLAUF": "Послідовність", "ESSEN & TRINKEN": "Їжа й напої",
  "TRAVEL": "Подорожі", "PLACE": "Місце", "TRANSPORT": "Транспорт", "STATION": "Станція", "LUGGAGE": "Багаж",
  "PHRASE": "Вираз", "DIRECTION": "Напрямок", "QUESTION": "Запитання", "ACTION": "Дія", "EVERYDAY": "Повсякденне життя",
  "DIRECTIONS": "Пояснення дороги", "ORDER": "Послідовність", "LANDMARK": "Орієнтир", "LOCATION": "Розташування", "ROUTE": "Маршрут",
  "VERBEN MIT DATIV": "Дієслова з Dativ", "GRAMMAR": "Граматика", "MASKULINUM": "Чоловічий рід",
  "FEMININUM": "Жіночий рід", "NEUTRUM": "Середній рід", "PLURAL": "Множина",
  "FREIZEIT": "Дозвілля", "ORT": "Місце", "AKTION": "Дія", "BESCHREIBUNG": "Опис", "KONJUNKTION": "Сполучник", "MENGE": "Кількість",
  "FOTOBESCHREIBUNG": "Опис фото", "PERSON": "Особа", "PRONOMEN": "Займенник", "WORTFOLGE": "Порядок слів",
  "JA/NEIN": "Загальне запитання", "INVERSION": "Інверсія", "FRAGEBILDUNG": "Побудова запитання",
  "TRENNBARES VERB": "Дієслово з відокремлюваним префіксом", "TRENNBARE VERBEN": "Відокремлювані дієслова",
  "TEMPORALE PRÄPOSITION": "Прийменник часу", "VOR + DATIV": "vor + Dativ", "NACH + DATIV": "nach + Dativ", "IN + DATIV": "in + Dativ",
  "FÜR + AKKUSATIV": "für + Akkusativ", "UM + UHRZEIT": "um + час на годиннику", "AM + TAG": "am + день або частина доби", "VON … BIS": "von … bis",
  "HAUPTSATZ": "Головне речення", "NEBENSATZ": "Підрядне речення", "NICHT TRENNBAR": "Невідокремлюваний префікс",
  "WOLLEN": "Wollen", "WERDEN": "Werden", "KÖNNEN": "Können", "VERÄNDERUNG": "Зміна стану", "BERUF": "Професія", "INFINITIV": "Інфінитив",
  "MIT + DATIV": "mit + Dativ", "OHNE + AKKUSATIV": "ohne + Akkusativ", "MIT ODER OHNE": "Mit чи ohne", "BEGLEITUNG": "Супровід",
  "MITTEL": "Засіб", "ART UND WEISE": "Спосіб дії", "ZUTAT": "Інгредієнт", "ARTIKEL": "Артикль", "POSSESSIV": "Присвійний займенник", "OHNE ARTIKEL": "Без артикля", "BEDEUTUNG": "Значення",
  "UNBESTIMMTER ARTIKEL": "Неозначений артикль", "NEGATIVARTIKEL": "Заперечний артикль",
  "FÜHRERSCHEIN": "Водійське посвідчення", "REISEN": "Подорожі", "POST": "Пошта", "VERTRÄGE": "Договори",
  "GESPRÄCHE": "Розмови", "GEFÜHLE": "Почуття", "LEBEN": "Життя",
  "TERMINE": "Домовленості", "PLANUNG": "Планування", "NACHRICHT": "Повідомлення",
  "GESUNDHEIT": "Здоров'я", "SYMPTOME": "Симптоми", "ARZT": "Лікар", "APOTHEKE": "Аптека",
  "IMPERATIV": "Імператив", "SIE": "Sie", "DU": "du", "IHR": "ihr", "SONDERFÄLLE": "Особливі форми", "ANREDE": "Звернення",
  "KOMPARATION": "Ступені порівняння", "KOMPARATIV": "Komparativ", "SUPERLATIV": "Superlativ", "AUSNAHMEN": "Винятки", "WIE ODER ALS": "Wie чи als", "DEKLINATION": "Відмінювання"
};

export function categoryLabel(category) {
  return category.split(" · ").map(part => categoryLabels[part] || part).join(" · ");
}

export const exerciseLabels = {
  recall: "Пригадування",
  "recall-reverse": "Зворотне пригадування",
  cloze: "Пропуск",
  "sentence-build": "Побудова речення"
};

export const legacySequenceAliases = {
  "w-questions": { "w-questions:learn": ["w-basics-learn", "w-place-learn", "w-time-learn"] },
  pronouns: { "pronouns:learn": ["pronouns-singular-learn", "pronouns-plural-learn"] },
  sein: { "sein:learn": ["sein-singular-learn", "sein-plural-learn"] }
};

export const genderLabels = {
  masculine: "чоловічий рід",
  neuter: "середній рід",
  feminine: "жіночий рід",
  plural: "множина"
};
