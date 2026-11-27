export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  metricHint: string;
  spanWide?: boolean;
}

export interface HowItWorksStep {
  stepNumber: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const FEATURES: FeatureItem[] = [
  {
    id: 'realtime',
    title: 'Instant Real-Time Counting',
    description:
      'Every keystroke, paste, or deletion updates total words, characters with and without spaces, sentences, and paragraphs with zero lag.',
    metricHint: '6 core metrics updated on every keystroke',
    spanWide: true,
  },
  {
    id: 'frequency',
    title: 'Word Frequency Analyser',
    description:
      'Spot overused terms at a glance. Filter out common stop words and click any ranked term to highlight every occurrence in your draft.',
    metricHint: 'Top 10 keyword density breakdown',
  },
  {
    id: 'search',
    title: 'In-Editor Search & Highlight',
    description:
      'Locate specific words or phrases directly inside the editor with optional case sensitivity and whole-word matching.',
    metricHint: 'Live match count and visual highlights',
  },
  {
    id: 'reading',
    title: 'Custom Reading Time Calculator',
    description:
      'Adjust words-per-minute speed between 100 and 400 WPM to estimate silent reading and spoken presentation durations accurately.',
    metricHint: 'Reading & speaking time estimates',
  },
  {
    id: 'files',
    title: 'TXT Upload & Instant Export',
    description:
      'Drop or upload plain text files directly into the workspace, copy your cleaned draft with one click, or download it back as a TXT file.',
    metricHint: '100% browser-based file handling',
    spanWide: true,
  },
];

export const HOW_IT_WORKS_STEPS: HowItWorksStep[] = [
  {
    stepNumber: '01',
    title: 'Enter or paste your text',
    description:
      'Type directly into the editor, paste content from any document, or upload a .txt file from your device.',
  },
  {
    stepNumber: '02',
    title: 'Get instant text statistics',
    description:
      'Review live word, character, sentence, and paragraph counts alongside reading time and keyword frequency.',
  },
  {
    stepNumber: '03',
    title: 'Copy or download your results',
    description:
      'Highlight and refine repeated terms, then copy your text to the clipboard or download it as a clean .txt file.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'How does the Free Online Text Counter calculate word count?',
    answer:
      'Our word counter online splits your text into words by identifying whitespace boundaries and punctuation separators, ignoring stray symbols and extra spaces so contractions and hyphenated terms are counted reliably.',
  },
  {
    question: 'What is the difference between characters with spaces and characters without spaces?',
    answer:
      'Total characters counts every letter, number, punctuation mark, space, and line break. Characters without spaces excludes all spaces, tabs, and newline breaks, which is helpful for academic submissions or translation billing.',
  },
  {
    question: 'How are sentences and paragraphs counted?',
    answer:
      'Sentences are detected at terminal punctuation marks such as periods, exclamation points, and question marks while accounting for decimals and common abbreviations. Paragraphs are counted by identifying non-empty text blocks separated by line breaks.',
  },
  {
    question: 'How is estimated reading time calculated?',
    answer:
      'Reading time divides your total word count by your chosen reading speed in words per minute (WPM). The default speed is 200 WPM for average silent reading, and you can adjust it from 100 to 400 WPM.',
  },
  {
    question: 'Is my text stored on any server when using this online word count tool?',
    answer:
      'No. All word counting, character analysis, file uploads, and TXT downloads run 100% locally inside your web browser. Nothing you type or paste is ever sent to or stored on an external server.',
  },
];
