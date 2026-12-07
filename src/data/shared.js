export const frequencyScale = [
  {
    "word": "nie",
    "percent": 0
  },
  {
    "word": "fast nie",
    "percent": 10
  },
  {
    "word": "selten",
    "percent": 25
  },
  {
    "word": "manchmal",
    "percent": 40
  },
  {
    "word": "oft",
    "percent": 60
  },
  {
    "word": "meistens",
    "percent": 75
  },
  {
    "word": "fast immer",
    "percent": 90
  },
  {
    "word": "immer",
    "percent": 100
  }
];


export function selectCards(cardsByKey, refs) {
  return refs.map((ref) => {
    if (typeof ref === "string") return cardsByKey[ref];
    const [baseKey, overrides] = ref;
    return { ...cardsByKey[baseKey], ...overrides };
  });
}
