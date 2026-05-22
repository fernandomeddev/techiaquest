export const FALLBACK_ANSWER = "Não sei com base nas informações fornecidas.";

const STOP_WORDS = new Set([
  "a",
  "ao",
  "aos",
  "as",
  "com",
  "como",
  "da",
  "das",
  "de",
  "do",
  "dos",
  "e",
  "em",
  "entre",
  "foi",
  "na",
  "nas",
  "no",
  "nos",
  "o",
  "os",
  "ou",
  "para",
  "por",
  "pode",
  "podem",
  "qual",
  "quais",
  "quando",
  "quanto",
  "que",
  "se",
  "ser",
  "sobre",
  "tem",
  "um",
  "uma",
  "é"
]);

type RankedSentence = {
  original: string;
  normalized: string;
  score: number;
  matchedTerms: number;
};

export function answerFromText(baseText: string, question: string): string {
  const text = baseText.trim();
  const cleanQuestion = question.trim();

  if (!text || !cleanQuestion) {
    return FALLBACK_ANSWER;
  }

  const terms = getSearchTerms(cleanQuestion);
  if (terms.length === 0) {
    return FALLBACK_ANSWER;
  }

  const best = splitText(text)
    .map((sentence) => rankSentence(sentence, terms))
    .sort((a, b) => b.score - a.score || b.matchedTerms - a.matchedTerms)[0];

  if (!best) {
    return FALLBACK_ANSWER;
  }

  const coverage = best.matchedTerms / terms.length;
  const hasStrongEvidence = best.score >= 2 && coverage >= 0.45;

  return hasStrongEvidence ? best.original : FALLBACK_ANSWER;
}

function rankSentence(sentence: string, terms: string[]): RankedSentence {
  const normalized = normalize(sentence);
  let score = 0;
  let matchedTerms = 0;

  for (const term of terms) {
    if (normalized.includes(term)) {
      matchedTerms += 1;
      score += term.length >= 5 ? 2 : 1;
    }
  }

  return {
    original: sentence.trim(),
    normalized,
    score,
    matchedTerms
  };
}

function getSearchTerms(question: string): string[] {
  const terms = normalize(question)
    .split(/\s+/)
    .map((term) => term.replace(/^[^\w]+|[^\w]+$/g, ""))
    .filter((term) => term.length > 2 && !STOP_WORDS.has(term));

  return [...new Set(terms)];
}

function splitText(text: string): string[] {
  return text
    .replace(/\r\n/g, "\n")
    .split(/(?<=[.!?])\s+|\n+/g)
    .map((sentence) => sentence.trim())
    .filter(Boolean);
}

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{N}\s-]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}
