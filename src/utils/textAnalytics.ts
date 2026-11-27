export interface WordFrequencyItem {
  word: string;
  count: number;
  percentage: number;
}

export interface TextStatistics {
  words: number;
  characters: number;
  charactersNoSpaces: number;
  sentences: number;
  paragraphs: number;
  readingTimeSeconds: number;
  readingTimeFormatted: string;
  speakingTimeFormatted: string;
  averageWordLength: number;
  wordFrequencies: WordFrequencyItem[];
}

export interface SearchMatch {
  start: number;
  end: number;
}

const STOP_WORDS = new Set([
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'i', 'it', 'for',
  'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at', 'this', 'but', 'his',
  'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or', 'an', 'will', 'my',
  'one', 'all', 'would', 'there', 'their', 'what', 'so', 'up', 'out', 'if',
  'about', 'who', 'get', 'which', 'go', 'me', 'when', 'make', 'can', 'like',
  'time', 'no', 'just', 'him', 'know', 'take', 'into', 'your', 'good', 'some',
  'could', 'them', 'see', 'other', 'than', 'then', 'now', 'look', 'only',
  'come', 'its', 'over', 'also', 'back', 'after', 'use', 'two', 'how', 'our',
  'work', 'first', 'well', 'way', 'even', 'new', 'want', 'because', 'any',
  'these', 'give', 'day', 'most', 'us', 'is', 'are', 'was', 'were', 'been',
  'has', 'had', 'did', 'does',
]);

export const SAMPLE_TEXT = `Clear writing begins with precision. Whether you are drafting a research essay, polishing a product description, or preparing a keynote presentation, knowing the exact length and structure of your text helps every sentence land with impact.

Short sentences create momentum, while thoughtful paragraphs give readers room to breathe. By tracking word count, character limits, and estimated reading time in real time, you can tailor your message to fit social posts, meta descriptions, or long-form articles without guesswork.

Paste your own draft here or upload a plain text file to explore instant statistics, highlight repeated words, and export a clean copy whenever you are ready.`;

export function formatDuration(totalSeconds: number): string {
  if (totalSeconds <= 0) {
    return '0 sec';
  }
  if (totalSeconds < 60) {
    return `${totalSeconds} sec`;
  }
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (seconds === 0) {
    return `${minutes} min`;
  }
  return `${minutes} min ${seconds} sec`;
}

export function extractWords(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) {
    return [];
  }
  // Match decimal/formatted numbers (e.g. 3.14, 1,200) or Unicode words with internal apostrophes/hyphens
  const matches = trimmed.match(
    /\d+(?:[.,]\d+)*|[\p{L}\p{N}]+(?:['’\-][\p{L}\p{N}]+)*/gu
  );
  return matches ?? [];
}

export function countSentences(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) {
    return 0;
  }

  // Mask decimal numbers, common abbreviations, and multi-period acronyms (e.g. p.m., U.S.)
  const sanitized = trimmed
    .replace(/\b\d+\.\d+\b/g, '0')
    .replace(/\b(?:[A-Za-z]\.){2,}/g, (m) => m.replace(/\./g, ''))
    .replace(/\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs|etc|e\.g|i\.e|Fig|No)\./gi, (m) =>
      m.replace(/\./g, '')
    );

  const segments = sanitized
    .split(/[.!?]+(?:\s+|$)|\n{2,}/)
    .map((segment) => segment.trim())
    .filter((segment) => /[\p{L}\p{N}]/u.test(segment));

  return Math.max(segments.length, /[\p{L}\p{N}]/u.test(trimmed) ? 1 : 0);
}

export function countParagraphs(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) {
    return 0;
  }
  const blocks = trimmed
    .split(/\r?\n+/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
  return blocks.length;
}

export function analyzeText(
  text: string,
  readingWpm = 200,
  excludeStopWords = true
): TextStatistics {
  const characters = text.length;
  const charactersNoSpaces = text.replace(/\s/g, '').length;
  const rawWords = extractWords(text);
  const words = rawWords.length;
  const sentences = countSentences(text);
  const paragraphs = countParagraphs(text);

  const safeWpm = Math.max(50, Math.min(600, readingWpm));
  const readingTimeSeconds = words === 0 ? 0 : Math.max(1, Math.ceil((words / safeWpm) * 60));
  const speakingTimeSeconds = words === 0 ? 0 : Math.max(1, Math.ceil((words / 130) * 60));

  const totalWordChars = rawWords.reduce((sum, w) => sum + w.length, 0);
  const averageWordLength = words === 0 ? 0 : Number((totalWordChars / words).toFixed(1));

  const freqMap = new Map<string, number>();
  for (const w of rawWords) {
    const normalized = w.toLowerCase();
    if (excludeStopWords && STOP_WORDS.has(normalized)) {
      continue;
    }
    freqMap.set(normalized, (freqMap.get(normalized) ?? 0) + 1);
  }

  const wordFrequencies: WordFrequencyItem[] = Array.from(freqMap.entries())
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, 10)
    .map(([word, count]) => ({
      word,
      count,
      percentage: words === 0 ? 0 : Number(((count / words) * 100).toFixed(1)),
    }));

  return {
    words,
    characters,
    charactersNoSpaces,
    sentences,
    paragraphs,
    readingTimeSeconds,
    readingTimeFormatted: formatDuration(readingTimeSeconds),
    speakingTimeFormatted: formatDuration(speakingTimeSeconds),
    averageWordLength,
    wordFrequencies,
  };
}

export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function findSearchMatches(
  text: string,
  query: string,
  options: { caseSensitive: boolean; wholeWord: boolean }
): SearchMatch[] {
  const trimmedQuery = query.trim();
  if (!text || !trimmedQuery) {
    return [];
  }

  const escaped = escapeRegExp(trimmedQuery);
  const pattern = options.wholeWord ? `\\b${escaped}\\b` : escaped;
  const flags = options.caseSensitive ? 'g' : 'gi';

  try {
    const regex = new RegExp(pattern, flags);
    const matches: SearchMatch[] = [];
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text)) !== null) {
      if (match[0].length === 0) {
        regex.lastIndex += 1;
        continue;
      }
      matches.push({
        start: match.index,
        end: match.index + match[0].length,
      });
    }
    return matches;
  } catch {
    return [];
  }
}
