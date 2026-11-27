import {
  Check,
  Clock,
  Copy,
  Download,
  FileText,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { type ChangeEvent, type DragEvent, Fragment, useMemo, useRef, useState } from 'react';
import {
  analyzeText,
  findSearchMatches,
  SAMPLE_TEXT,
  type SearchMatch,
} from '../utils/textAnalytics';

const WPM_PRESETS = [
  { label: 'Slow', wpm: 150 },
  { label: 'Average', wpm: 200 },
  { label: 'Fast', wpm: 250 },
  { label: 'Speed', wpm: 300 },
];

const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB plain-text safeguard

export function TextCounterWorkspace() {
  const [text, setText] = useState<string>('');
  const [lastClearedText, setLastClearedText] = useState<string | null>(null);
  const [readingWpm, setReadingWpm] = useState<number>(200);
  const [excludeStopWords, setExcludeStopWords] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [caseSensitive, setCaseSensitive] = useState<boolean>(false);
  const [wholeWord, setWholeWord] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [fileError, setFileError] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const backdropRef = useRef<HTMLDivElement>(null);

  const stats = useMemo(
    () => analyzeText(text, readingWpm, excludeStopWords),
    [text, readingWpm, excludeStopWords]
  );

  const searchMatches: SearchMatch[] = useMemo(
    () => findSearchMatches(text, searchQuery, { caseSensitive, wholeWord }),
    [text, searchQuery, caseSensitive, wholeWord]
  );

  const hasText = text.length > 0;
  const hasActiveHighlights = searchQuery.trim().length > 0 && searchMatches.length > 0;

  const highlightedSegments = useMemo(() => {
    if (!hasActiveHighlights) {
      return null;
    }
    const nodes: Array<{ text: string; highlighted: boolean }> = [];
    let cursor = 0;
    for (const m of searchMatches) {
      if (m.start > cursor) {
        nodes.push({ text: text.slice(cursor, m.start), highlighted: false });
      }
      nodes.push({ text: text.slice(m.start, m.end), highlighted: true });
      cursor = m.end;
    }
    if (cursor < text.length) {
      nodes.push({ text: text.slice(cursor), highlighted: false });
    }
    return nodes;
  }, [text, searchMatches, hasActiveHighlights]);

  const handleScrollSync = () => {
    if (textareaRef.current && backdropRef.current) {
      backdropRef.current.scrollTop = textareaRef.current.scrollTop;
      backdropRef.current.scrollLeft = textareaRef.current.scrollLeft;
    }
  };

  const handleCopy = async () => {
    if (!hasText) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback selection copy
      if (textareaRef.current) {
        textareaRef.current.select();
        document.execCommand('copy');
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    }
  };

  const handleDownloadTxt = () => {
    if (!hasText) return;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'text-counter-export.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    if (!hasText) return;
    setLastClearedText(text);
    setText('');
    setUploadedFileName(null);
    setFileError(null);
    textareaRef.current?.focus();
  };

  const handleUndoClear = () => {
    if (lastClearedText !== null) {
      setText(lastClearedText);
      setLastClearedText(null);
    }
  };

  const handleLoadSample = () => {
    setText(SAMPLE_TEXT);
    setLastClearedText(null);
    setUploadedFileName(null);
    setFileError(null);
  };

  const processFile = async (file: File) => {
    setFileError(null);
    const isTextLike =
      file.type.startsWith('text/') ||
      /\.(txt|md|csv|log)$/i.test(file.name);

    if (!isTextLike) {
      setFileError('Please upload a plain text (.txt, .md, or .csv) file.');
      return;
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      setFileError('File exceeds the 2 MB browser limit. Please upload a smaller text file.');
      return;
    }

    try {
      const content = await file.text();
      setText(content);
      setUploadedFileName(file.name);
      setLastClearedText(null);
    } catch {
      setFileError('Could not read the selected file. Please try another .txt file.');
    }
  };

  const handleFileChange = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      await processFile(file);
    }
    event.target.value = '';
  };

  const handleDrop = async (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      await processFile(file);
    }
  };

  const handleWordClick = (word: string) => {
    setSearchQuery(word);
    setWholeWord(true);
    textareaRef.current?.focus();
  };

  const statCards = [
    {
      label: 'Total Words',
      value: stats.words.toLocaleString(),
      accent: true,
    },
    {
      label: 'Total Characters',
      value: stats.characters.toLocaleString(),
      accent: false,
    },
    {
      label: 'Characters (No Spaces)',
      value: stats.charactersNoSpaces.toLocaleString(),
      accent: false,
    },
    {
      label: 'Sentences',
      value: stats.sentences.toLocaleString(),
      accent: false,
    },
    {
      label: 'Paragraphs',
      value: stats.paragraphs.toLocaleString(),
      accent: false,
    },
    {
      label: 'Estimated Reading Time',
      value: stats.readingTimeFormatted,
      accent: true,
    },
  ];

  return (
    <section
      aria-label="Interactive Text Counter Workspace"
      className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        {/* Left Column: Text Editor + Search & Actions */}
        <div className="lg:col-span-7 flex flex-col gap-4">
          <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900 overflow-hidden">
            {/* Top Editor Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 bg-sky-50/60 px-4 py-3 dark:border-slate-800 dark:bg-slate-900/90">
              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".txt,.md,.csv,text/plain"
                  onChange={handleFileChange}
                  className="hidden"
                  aria-label="Upload TXT file"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:bg-slate-700/80 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Upload className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                  <span>Upload TXT</span>
                </button>

                {!hasText && (
                  <button
                    type="button"
                    onClick={handleLoadSample}
                    className="inline-flex h-10 items-center gap-2 rounded-lg border border-sky-200 bg-sky-100/70 px-3.5 text-sm font-medium text-sky-800 hover:bg-sky-100 dark:border-sky-800 dark:bg-sky-950/60 dark:text-sky-300 dark:hover:bg-sky-900/60 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Sparkles className="h-4 w-4" />
                    <span>Sample Text</span>
                  </button>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!hasText}
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-sky-700 dark:hover:bg-slate-700/80 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                      <span className="text-emerald-700 dark:text-emerald-400">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                      <span>Copy Text</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  disabled={!hasText}
                  className="inline-flex h-10 items-center gap-2 rounded-lg bg-sky-600 px-4 text-sm font-medium text-white hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-45 dark:bg-sky-500 dark:hover:bg-sky-400 dark:text-slate-950 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Download TXT</span>
                </button>

                <button
                  type="button"
                  onClick={handleClear}
                  disabled={!hasText}
                  aria-label="Clear all text"
                  className="inline-flex h-10 items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 text-sm font-medium text-slate-700 hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 disabled:cursor-not-allowed disabled:opacity-45 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-rose-900/60 dark:hover:bg-rose-950/50 dark:hover:text-rose-300 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Trash2 className="h-4 w-4" />
                  <span>Clear All</span>
                </button>
              </div>
            </div>

            {/* Search & Highlight Toolbar */}
            <div className="flex flex-wrap items-center gap-2.5 border-b border-slate-200/80 bg-white px-4 py-2.5 dark:border-slate-800 dark:bg-slate-900">
              <div className="relative flex-1 min-w-[200px]">
                <Search
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search and highlight words in your text..."
                  aria-label="Search and highlight words"
                  className="h-10 w-full rounded-lg border border-slate-200 bg-slate-50/70 pl-9 pr-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-sky-400 dark:focus:bg-slate-800"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search query"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-1 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  onClick={() => setCaseSensitive((prev) => !prev)}
                  aria-pressed={caseSensitive}
                  title="Match exact letter case"
                  className={`h-10 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    caseSensitive
                      ? 'border-sky-500 bg-sky-50 text-sky-700 dark:border-sky-400 dark:bg-sky-950/70 dark:text-sky-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  Match Case
                </button>
                <button
                  type="button"
                  onClick={() => setWholeWord((prev) => !prev)}
                  aria-pressed={wholeWord}
                  title="Match whole words only"
                  className={`h-10 rounded-lg border px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    wholeWord
                      ? 'border-sky-500 bg-sky-50 text-sky-700 dark:border-sky-400 dark:bg-sky-950/70 dark:text-sky-300'
                      : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  Whole Word
                </button>
              </div>

              {searchQuery.trim().length > 0 && (
                <div
                  aria-live="polite"
                  className="font-mono text-xs font-medium tabular-nums text-sky-700 dark:text-sky-300 whitespace-nowrap shrink-0"
                >
                  {searchMatches.length} {searchMatches.length === 1 ? 'match' : 'matches'}
                </div>
              )}
            </div>

            {/* File Status or Undo Banner */}
            {(fileError || uploadedFileName || lastClearedText !== null) && (
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200/80 bg-sky-50/40 px-4 py-2 text-xs dark:border-slate-800 dark:bg-slate-800/40">
                {fileError ? (
                  <span role="alert" className="font-medium text-rose-600 dark:text-rose-400">
                    {fileError}
                  </span>
                ) : uploadedFileName ? (
                  <span className="text-slate-600 dark:text-slate-300">
                    Loaded file: <strong className="font-semibold text-slate-900 dark:text-white">{uploadedFileName}</strong>
                  </span>
                ) : (
                  <span className="text-slate-600 dark:text-slate-300">
                    Text cleared.
                  </span>
                )}

                {lastClearedText !== null && !hasText && (
                  <button
                    type="button"
                    onClick={handleUndoClear}
                    className="inline-flex items-center gap-1.5 font-medium text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>Undo clear</span>
                  </button>
                )}
              </div>
            )}

            {/* Main Textarea + Highlight Backdrop + Drag/Drop Zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`relative min-h-[380px] sm:min-h-[430px] transition-colors ${
                isDragging ? 'bg-sky-50/70 dark:bg-sky-950/30' : 'bg-white dark:bg-slate-900'
              }`}
            >
              {/* Synchronized Highlight Layer (only active when matches exist) */}
              {hasActiveHighlights && highlightedSegments && (
                <div
                  ref={backdropRef}
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 overflow-y-auto whitespace-pre-wrap break-words p-5 font-sans text-[15px] leading-[1.7] tracking-normal text-slate-900 dark:text-slate-100"
                >
                  {highlightedSegments.map((seg, idx) =>
                    seg.highlighted ? (
                      <mark
                        key={idx}
                        className="rounded-xs bg-sky-200/95 text-slate-950 dark:bg-sky-500/45 dark:text-white"
                      >
                        {seg.text}
                      </mark>
                    ) : (
                      <Fragment key={idx}>{seg.text}</Fragment>
                    )
                  )}
                  {text.endsWith('\n') ? '\n' : null}
                </div>
              )}

              <textarea
                ref={textareaRef}
                value={text}
                onChange={(e) => {
                  setText(e.target.value);
                  if (lastClearedText !== null) setLastClearedText(null);
                }}
                onScroll={handleScrollSync}
                placeholder="Start typing or paste your text here to count words, characters, sentences, and paragraphs in real time..."
                aria-label="Text counter input area"
                spellCheck
                className={`relative z-10 block h-[380px] sm:h-[430px] w-full resize-y bg-transparent p-5 font-sans text-[15px] leading-[1.7] tracking-normal focus:outline-none ${
                  hasActiveHighlights
                    ? 'text-transparent caret-sky-600 dark:caret-sky-400 selection:bg-sky-200/50 dark:selection:bg-sky-500/30'
                    : 'text-slate-900 placeholder:text-slate-400 dark:text-slate-100 dark:placeholder:text-slate-500'
                }`}
              />

              {/* Friendly Empty State Prompt (non-blocking inside bottom of empty editor) */}
              {!hasText && !isDragging && (
                <div className="pointer-events-none absolute inset-x-5 bottom-5 z-20 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-dashed border-sky-200 bg-sky-50/70 p-4 dark:border-slate-700 dark:bg-slate-800/60">
                  <div className="flex items-start gap-3">
                    <FileText
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-sky-600 dark:text-sky-400"
                    />
                    <div>
                      <p className="text-sm font-semibold text-slate-800 dark:text-slate-100">
                        Your workspace is ready
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-400">
                        Type above, drag and drop a .txt file, or load sample text to test every metric.
                      </p>
                    </div>
                  </div>
                  <div className="pointer-events-auto flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={handleLoadSample}
                      className="h-9 rounded-lg bg-white px-3 text-xs font-semibold text-sky-700 border border-sky-200 hover:bg-sky-50 dark:bg-slate-900 dark:border-slate-700 dark:text-sky-300 dark:hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Load Sample
                    </button>
                  </div>
                </div>
              )}

              {/* Drag-and-drop Active Indicator */}
              {isDragging && (
                <div className="pointer-events-none absolute inset-3 z-30 flex items-center justify-center rounded-xl border-2 border-dashed border-sky-500 bg-sky-50/90 dark:bg-slate-900/90">
                  <p className="font-display text-base font-semibold text-sky-700 dark:text-sky-300">
                    Drop your .txt file to load it into the editor
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column: Live Statistics Dashboard, Reading Time Calculator & Word Frequency */}
        <aside
          aria-label="Live Text Statistics Dashboard"
          className="lg:col-span-5 flex flex-col gap-5"
        >
          {/* 6 Core Real-Time Statistics */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Live Statistics
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400 tabular-nums">
                Avg. word: {stats.averageWordLength} chars
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {statCards.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl border p-4 transition-colors ${
                    item.accent
                      ? 'border-sky-200/80 bg-sky-50/60 dark:border-sky-900/70 dark:bg-sky-950/35'
                      : 'border-slate-200/80 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                  }`}
                >
                  <div className="text-xs font-medium text-slate-600 dark:text-slate-400">
                    {item.label}
                  </div>
                  <div
                    aria-live="polite"
                    className={`mt-1.5 font-mono text-2xl font-semibold tracking-tight tabular-nums ${
                      item.accent
                        ? 'text-sky-700 dark:text-sky-300'
                        : 'text-slate-900 dark:text-white'
                    }`}
                  >
                    {item.value}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Reading Time Calculator */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <Clock className="h-4 w-4 text-sky-600 dark:text-sky-400" />
                <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                  Reading Time Calculator
                </h2>
              </div>
              <span className="font-mono text-xs font-medium tabular-nums text-sky-700 dark:text-sky-300">
                {readingWpm} WPM
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5 mb-3">
              {WPM_PRESETS.map((preset) => (
                <button
                  key={preset.wpm}
                  type="button"
                  onClick={() => setReadingWpm(preset.wpm)}
                  className={`h-8 rounded-lg px-2.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    readingWpm === preset.wpm
                      ? 'bg-sky-600 text-white dark:bg-sky-500 dark:text-slate-950'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-sky-700 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {preset.label} ({preset.wpm})
                </button>
              ))}
            </div>

            <label className="block">
              <span className="sr-only">Reading speed in words per minute</span>
              <input
                type="range"
                min={100}
                max={400}
                step={10}
                value={readingWpm}
                onChange={(e) => setReadingWpm(Number(e.target.value))}
                className="w-full accent-sky-600 dark:accent-sky-400 cursor-pointer"
              />
            </label>

            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-400">
              <span>
                Silent reading:{' '}
                <strong className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                  {stats.readingTimeFormatted}
                </strong>
              </span>
              <span>
                Speaking (130 WPM):{' '}
                <strong className="font-mono font-semibold tabular-nums text-slate-900 dark:text-white">
                  {stats.speakingTimeFormatted}
                </strong>
              </span>
            </div>
          </div>

          {/* Word Frequency Analyser */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Word Frequency
              </h2>
              <button
                type="button"
                onClick={() => setExcludeStopWords((prev) => !prev)}
                className="text-xs font-medium text-sky-700 hover:text-sky-800 dark:text-sky-400 dark:hover:text-sky-300 transition-colors cursor-pointer"
              >
                {excludeStopWords ? 'Showing key words · Show all' : 'Showing all words · Hide common'}
              </button>
            </div>

            {stats.wordFrequencies.length === 0 ? (
              <div className="rounded-xl border border-dashed border-slate-200 bg-slate-50/70 p-6 text-center dark:border-slate-800 dark:bg-slate-800/40">
                <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                  No words analysed yet
                </p>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  Enter or paste text to view your most frequent words and click any term to highlight it.
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">
                  Click any word below to highlight it in the editor.
                </p>
                {stats.wordFrequencies.map((item) => {
                  const maxCount = stats.wordFrequencies[0]?.count || 1;
                  const barWidth = Math.max(8, Math.round((item.count / maxCount) * 100));
                  const isActiveQuery =
                    searchQuery.trim().toLowerCase() === item.word.toLowerCase();

                  return (
                    <button
                      key={item.word}
                      type="button"
                      onClick={() => handleWordClick(item.word)}
                      className={`group w-full rounded-lg border px-3 py-2 text-left transition-colors cursor-pointer ${
                        isActiveQuery
                          ? 'border-sky-400 bg-sky-50/80 dark:border-sky-600 dark:bg-sky-950/50'
                          : 'border-slate-100 bg-slate-50/60 hover:border-sky-200 hover:bg-sky-50/50 dark:border-slate-800 dark:bg-slate-800/40 dark:hover:border-sky-800 dark:hover:bg-slate-800'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-sm">
                        <span className="font-medium text-slate-800 dark:text-slate-100 truncate">
                          {item.word}
                        </span>
                        <span className="font-mono text-xs tabular-nums text-slate-600 dark:text-slate-300 shrink-0">
                          {item.count} ({item.percentage}%)
                        </span>
                      </div>
                      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-slate-200/80 dark:bg-slate-700/60">
                        <div
                          className="h-full rounded-full bg-sky-500 dark:bg-sky-400 transition-all duration-200"
                          style={{ width: `${barWidth}%` }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
