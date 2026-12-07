import { createApp } from "./ui/app.js";

createApp({
  rawDefinitions: globalThis.deckDefinitions,
  cardExplanations: globalThis.cardExplanations
});
