export { frequencyScale, localPrepositionScenes } from "./shared.js";
import lesson_w_questions from "./lessons/w-questions.js";
import lesson_pronouns from "./lessons/pronouns.js";
import lesson_personal_pronoun_cases from "./lessons/personal-pronoun-cases.js";
import lesson_reflexive_pronouns from "./lessons/reflexive-pronouns.js";
import lesson_indefinite_articles from "./lessons/indefinite-articles.js";
import lesson_possessives from "./lessons/possessives.js";
import lesson_possessive_cases from "./lessons/possessive-cases.js";
import lesson_sein from "./lessons/sein.js";
import lesson_conjugation from "./lessons/conjugation.js";
import lesson_strong_verbs from "./lessons/strong-verbs.js";
import lesson_past_verbs from "./lessons/past-verbs.js";
import lesson_praeteritum_haben_sein from "./lessons/praeteritum-haben-sein.js";
import lesson_komparation from "./lessons/komparation.js";
import lesson_past_verbs_a2 from "./lessons/past-verbs-a2.js";
import lesson_past_verbs_b1 from "./lessons/past-verbs-b1.js";
import lesson_perfekt from "./lessons/perfekt.js";
import lesson_present_practice from "./lessons/present-practice.js";
import lesson_werden from "./lessons/werden.js";
import lesson_koennen from "./lessons/koennen.js";
import lesson_haben from "./lessons/haben.js";
import lesson_sollen from "./lessons/sollen.js";
import lesson_imperativ_sie from "./lessons/imperativ-sie.js";
import lesson_imperativ_du from "./lessons/imperativ-du.js";
import lesson_frequency from "./lessons/frequency.js";
import lesson_local_prepositions from "./lessons/local-prepositions.js";
import lesson_time_expressions from "./lessons/time-expressions.js";
import lesson_temporal_prepositions from "./lessons/temporal-prepositions.js";
import lesson_mit_ohne from "./lessons/mit-ohne.js";
import lesson_time_worksheet_vocabulary from "./lessons/time-worksheet-vocabulary.js";
import lesson_everyday_vocabulary from "./lessons/everyday-vocabulary.js";
import lesson_travel_transport from "./lessons/travel-transport.js";
import lesson_giving_directions from "./lessons/giving-directions.js";
import lesson_dative_verbs from "./lessons/dative-verbs.js";
import lesson_es_gibt_leisure from "./lessons/es-gibt-leisure.js";
import lesson_word_order from "./lessons/word-order.js";
import lesson_separable_verbs from "./lessons/separable-verbs.js";
import lesson_vocab_license_travel from "./lessons/vocab-license-travel.js";
import lesson_vocab_post_contracts from "./lessons/vocab-post-contracts.js";
import lesson_vocab_talk_feelings from "./lessons/vocab-talk-feelings.js";
import lesson_vocab_life_daily from "./lessons/vocab-life-daily.js";
import lesson_vocab_health from "./lessons/vocab-health.js";
import lesson_appointments from "./lessons/appointments.js";
import lesson_past_action_vocabulary from "./lessons/past-action-vocabulary.js";

export const deckDefinitions = {
  "w-questions": lesson_w_questions,
  "pronouns": lesson_pronouns,
  "personal-pronoun-cases": lesson_personal_pronoun_cases,
  "reflexive-pronouns": lesson_reflexive_pronouns,
  "indefinite-articles": lesson_indefinite_articles,
  "possessives": lesson_possessives,
  "possessive-cases": lesson_possessive_cases,
  "sein": lesson_sein,
  "conjugation": lesson_conjugation,
  "strong-verbs": lesson_strong_verbs,
  "past-verbs": lesson_past_verbs,
  "praeteritum-haben-sein": lesson_praeteritum_haben_sein,
  "komparation": lesson_komparation,
  "past-verbs-a2": lesson_past_verbs_a2,
  "past-verbs-b1": lesson_past_verbs_b1,
  "perfekt": lesson_perfekt,
  "present-practice": lesson_present_practice,
  "werden": lesson_werden,
  "koennen": lesson_koennen,
  "haben": lesson_haben,
  "sollen": lesson_sollen,
  "imperativ-sie": lesson_imperativ_sie,
  "imperativ-du": lesson_imperativ_du,
  "frequency": lesson_frequency,
  "local-prepositions": lesson_local_prepositions,
  "time-expressions": lesson_time_expressions,
  "temporal-prepositions": lesson_temporal_prepositions,
  "mit-ohne": lesson_mit_ohne,
  "time-worksheet-vocabulary": lesson_time_worksheet_vocabulary,
  "everyday-vocabulary": lesson_everyday_vocabulary,
  "travel-transport": lesson_travel_transport,
  "giving-directions": lesson_giving_directions,
  "dative-verbs": lesson_dative_verbs,
  "es-gibt-leisure": lesson_es_gibt_leisure,
  "word-order": lesson_word_order,
  "separable-verbs": lesson_separable_verbs,
  "vocab-license-travel": lesson_vocab_license_travel,
  "vocab-post-contracts": lesson_vocab_post_contracts,
  "vocab-talk-feelings": lesson_vocab_talk_feelings,
  "vocab-life-daily": lesson_vocab_life_daily,
  "vocab-health": lesson_vocab_health,
  "appointments": lesson_appointments,
  "past-action-vocabulary": lesson_past_action_vocabulary,
};

export const lessonCatalog = Object.fromEntries(Object.entries(deckDefinitions).map(([id, def]) => [id, def.catalog]));
