import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, BookOpen, CheckCircle2, RotateCcw } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { resolveLocalizedText } from '../../data/librarySchema';
import type { ProphetStory } from '../../types/prophets';

interface StoryActivitiesProps {
  story: ProphetStory;
  completedKeys: string[];
  onCompleteActivity: (key: string) => void;
  onNavigate: (path: string) => void;
}

type ActivityTab = 'sequence' | 'match' | 'reference' | 'word' | 'source';

export function StoryActivities({
  story,
  completedKeys,
  onCompleteActivity,
  onNavigate,
}: StoryActivitiesProps) {
  const { locale, learningDir, learningMeta } = useLanguage();
  const [tab, setTab] = useState<ActivityTab>('sequence');

  // 1. Chronological ordering state (intentionally scrambled initially)
  const initialSeq = useMemo(() => {
    const copy = [...story.activities.sequence];
    return copy.length > 1 ? [copy[copy.length - 1], ...copy.slice(0, copy.length - 1)] : copy;
  }, [story.activities.sequence]);

  const [seqItems, setSeqItems] = useState(initialSeq);
  const [seqFeedback, setSeqFeedback] = useState<'correct' | 'retry' | null>(null);

  // 2. Match lessons with explanations state
  const shuffledExplanations = useMemo(() => {
    const list = story.lessons.map((l) => ({ id: l.id, text: l.explanation }));
    return list.length > 1 ? [...list.slice(1), list[0]] : list;
  }, [story.lessons]);
  const [lessonChoices, setLessonChoices] = useState<Record<string, string>>({});
  const [matchFeedback, setMatchFeedback] = useState<'correct' | 'retry' | null>(null);

  // 3. Quran Reference finder state
  const refItem = story.activities.referenceMatch[0];
  const [selectedRef, setSelectedRef] = useState<string>('');
  const [refFeedback, setRefFeedback] = useState<'correct' | 'retry' | null>(null);

  // 4. Word puzzle state
  const [wordInput, setWordInput] = useState('');
  const [wordFeedback, setWordFeedback] = useState<'correct' | 'retry' | null>(null);

  // 5. Source matching state
  const sourceOptions = useMemo(
    () => story.activities.sourceMatches.map((m) => m.sourceLabel),
    [story.activities.sourceMatches],
  );
  const [sourceChoices, setSourceChoices] = useState<Record<string, string>>({});
  const [sourceFeedback, setSourceFeedback] = useState<'correct' | 'retry' | null>(null);

  const isDone = (suffix: ActivityTab) => completedKeys.includes(`${story.slug}:${suffix}`);

  const moveSeqItem = (index: number, delta: -1 | 1) => {
    const nextIdx = index + delta;
    if (nextIdx < 0 || nextIdx >= seqItems.length) return;
    setSeqItems((prev) => {
      const next = [...prev];
      const temp = next[index];
      next[index] = next[nextIdx];
      next[nextIdx] = temp;
      return next;
    });
    setSeqFeedback(null);
  };

  const checkSequence = () => {
    const correct = seqItems.every((item, idx) => item.order === idx + 1);
    setSeqFeedback(correct ? 'correct' : 'retry');
    if (correct) onCompleteActivity(`${story.slug}:sequence`);
  };

  const checkLessonMatch = () => {
    const allMatched = story.lessons.every((lesson) => lessonChoices[lesson.id] === lesson.id);
    setMatchFeedback(allMatched ? 'correct' : 'retry');
    if (allMatched) onCompleteActivity(`${story.slug}:match`);
  };

  const checkReference = () => {
    if (!refItem) return;
    const correct = selectedRef === refItem.correctOptionId;
    setRefFeedback(correct ? 'correct' : 'retry');
    if (correct) onCompleteActivity(`${story.slug}:ref`);
  };

  const checkWordPuzzle = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = wordInput.trim().toUpperCase();
    const correct = cleaned === story.activities.wordPuzzle.term.toUpperCase();
    setWordFeedback(correct ? 'correct' : 'retry');
    if (correct) onCompleteActivity(`${story.slug}:word`);
  };

  const checkSourceMatch = () => {
    const allCorrect = story.activities.sourceMatches.every(
      (m) => sourceChoices[m.id] === m.sourceLabel,
    );
    setSourceFeedback(allCorrect ? 'correct' : 'retry');
    if (allCorrect) onCompleteActivity(`${story.slug}:source`);
  };

  const tabs: Array<{ id: ActivityTab; label: string }> = [
    { id: 'sequence', label: '1. Event Order' },
    { id: 'match', label: '2. Lesson Match' },
    { id: 'reference', label: '3. Find Reference' },
    { id: 'word', label: '4. Word Puzzle' },
    { id: 'source', label: '5. Source Match' },
  ];

  return (
    <section
      aria-labelledby="activities-heading"
      className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 sm:p-8 space-y-6"
    >
      <div className="space-y-1.5">
        <p className="text-xs font-semibold uppercase tracking-wide text-[var(--accent-primary)]">
          Interactive Learning Activities
        </p>
        <h2
          id="activities-heading"
          className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]"
        >
          Explore &amp; Practise
        </h2>
        <p className="text-xs text-[var(--text-secondary)]">
          Calm, non-competitive activities focused on sequence, lessons, verified terminology, and Quran references.
        </p>
      </div>

      {/* Activity Tabs — always English UI controls */}
      <div
        role="tablist"
        aria-label="Interactive activity types"
        className="flex flex-wrap gap-2 border-b border-[var(--border-subtle)] pb-4"
      >
        {tabs.map((item) => {
          const active = tab === item.id;
          const done = isDone(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                active
                  ? 'border-[var(--accent-primary)] bg-[var(--accent-primary)] text-[var(--accent-text)]'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-primary)] hover:border-[var(--border-strong)]'
              }`}
            >
              <span>{item.label}</span>
              {done && <CheckCircle2 className="w-3.5 h-3.5" aria-label="Completed" />}
            </button>
          );
        })}
      </div>

      {/* 1. Chronological Order */}
      {tab === 'sequence' && (
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Use the arrow buttons to arrange these story themes in their chronological Quranic sequence.
          </p>
          <ol className="space-y-2.5">
            {seqItems.map((item, idx) => (
              <li
                key={item.id}
                className="flex items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
              >
                <div className="flex items-start gap-3 min-w-0">
                  <span className="text-xs font-semibold tabular-nums text-[var(--accent-primary)] mt-0.5">
                    {idx + 1}.
                  </span>
                  <span
                    dir={learningDir}
                    lang={learningMeta.htmlLang}
                    className="text-sm text-[var(--text-primary)]"
                  >
                    {resolveLocalizedText(item.label, locale).value}
                  </span>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => moveSeqItem(idx, -1)}
                    disabled={idx === 0}
                    aria-label="Move item up"
                    className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => moveSeqItem(idx, 1)}
                    disabled={idx === seqItems.length - 1}
                    aria-label="Move item down"
                    className="inline-flex h-8 w-8 items-center justify-center rounded border border-[var(--border-subtle)] text-[var(--text-primary)] disabled:opacity-35"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              </li>
            ))}
          </ol>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={checkSequence}
              className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)]"
            >
              Check Sequence
            </button>
            <button
              type="button"
              onClick={() => {
                setSeqItems(initialSeq);
                setSeqFeedback(null);
              }}
              className="inline-flex items-center gap-1 rounded-md border border-[var(--border-strong)] px-3 py-2 text-xs text-[var(--text-primary)]"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
            {seqFeedback === 'correct' && (
              <span className="text-xs font-medium text-[var(--accent-primary)]">
                Correct order confirmed. Activity completed.
              </span>
            )}
            {seqFeedback === 'retry' && (
              <span className="text-xs text-[#8A2E2E] dark:text-[#E59898]">
                Not quite in order yet — review the chapter timeline above and try again.
              </span>
            )}
          </div>
        </div>
      )}

      {/* 2. Match Lessons to Explanations */}
      {tab === 'match' && (
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Match each educational lesson with its corresponding explanation.
          </p>
          <div className="space-y-3">
            {story.lessons.map((lesson) => (
              <div
                key={lesson.id}
                className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-2"
              >
                <p
                  dir={learningDir}
                  lang={learningMeta.htmlLang}
                  className="text-sm font-semibold text-[var(--text-primary)]"
                >
                  {resolveLocalizedText(lesson.title, locale).value}
                </p>
                <select
                  aria-label={`Select explanation for ${lesson.title.en}`}
                  value={lessonChoices[lesson.id] ?? ''}
                  onChange={(e) => {
                    setLessonChoices((prev) => ({ ...prev, [lesson.id]: e.target.value }));
                    setMatchFeedback(null);
                  }}
                  className="w-full rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs sm:text-sm text-[var(--text-primary)]"
                >
                  <option value="">Choose matching explanation…</option>
                  {shuffledExplanations.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {resolveLocalizedText(opt.text, locale).value}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={checkLessonMatch}
              className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)]"
            >
              Check Matches
            </button>
            {matchFeedback === 'correct' && (
              <span className="text-xs font-medium text-[var(--accent-primary)]">
                All lessons matched accurately. Lesson Discoverer badge unlocked!
              </span>
            )}
            {matchFeedback === 'retry' && (
              <span className="text-xs text-[#8A2E2E] dark:text-[#E59898]">
                Review one or more pairings and check again.
              </span>
            )}
          </div>
        </div>
      )}

      {/* 3. Find the Quran Reference */}
      {tab === 'reference' && refItem && (
        <div className="space-y-4">
          <p
            dir={learningDir}
            lang={learningMeta.htmlLang}
            className="text-sm font-medium text-[var(--text-primary)]"
          >
            {resolveLocalizedText(refItem.prompt, locale).value}
          </p>
          <div className="space-y-2">
            {refItem.options.map((opt) => (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selectedRef === opt.id}
                onClick={() => {
                  setSelectedRef(opt.id);
                  setRefFeedback(null);
                }}
                className={`w-full rounded-lg border px-4 py-3 text-start text-sm transition-colors ${
                  selectedRef === opt.id
                    ? 'border-[var(--accent-primary)] bg-[var(--bg-canvas)] font-medium text-[var(--text-primary)]'
                    : 'border-[var(--border-subtle)] hover:border-[var(--border-strong)] text-[var(--text-secondary)]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={checkReference}
              disabled={!selectedRef}
              className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)] disabled:opacity-45"
            >
              Verify Reference
            </button>
            <button
              type="button"
              onClick={() => onNavigate(`#/quran/surah/${refItem.surahNumber}?v=${refItem.ayahNumber}`)}
              className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border-strong)] px-3.5 py-2 text-xs font-medium text-[var(--text-primary)] hover:bg-[var(--bg-surface-muted)]"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Open Surah {refItem.surahNumber}:{refItem.ayahNumber}</span>
            </button>
            {refFeedback === 'correct' && (
              <span className="text-xs font-medium text-[var(--accent-primary)]">
                Correct reference found! Quran Reference Finder badge unlocked.
              </span>
            )}
            {refFeedback === 'retry' && (
              <span className="text-xs text-[#8A2E2E] dark:text-[#E59898]">
                Not that passage — check the Primary Quran References or open the Surah to confirm.
              </span>
            )}
          </div>
        </div>
      )}

      {/* 4. Verified Terminology Word Puzzle */}
      {tab === 'word' && (
        <form onSubmit={checkWordPuzzle} className="space-y-4">
          <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-5 space-y-2 text-center">
            <p className="text-xs uppercase tracking-widest text-[var(--text-muted)]">
              Unscramble Islamic Term
            </p>
            <p className="font-serif text-3xl tracking-[0.28em] text-[var(--accent-primary)] font-semibold">
              {story.activities.wordPuzzle.scrambled}
            </p>
            <p
              dir={learningDir}
              lang={learningMeta.htmlLang}
              className="text-xs sm:text-sm text-[var(--text-secondary)] max-w-md mx-auto"
            >
              Clue: {resolveLocalizedText(story.activities.wordPuzzle.clue, locale).value}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <input
              type="text"
              value={wordInput}
              onChange={(e) => {
                setWordInput(e.target.value);
                setWordFeedback(null);
              }}
              placeholder="Enter term…"
              aria-label="Unscrambled Islamic term"
              className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2 text-sm text-[var(--text-primary)] uppercase tracking-wider focus:outline-none focus:border-[var(--accent-primary)]"
            />
            <button
              type="submit"
              className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)]"
            >
              Check Word
            </button>
            {wordFeedback === 'correct' && (
              <span className="text-xs font-medium text-[var(--accent-primary)]">
                Well done! Term confirmed: {story.activities.wordPuzzle.term}.
              </span>
            )}
            {wordFeedback === 'retry' && (
              <span className="text-xs text-[#8A2E2E] dark:text-[#E59898]">
                Try rearranging the letters using the clue above.
              </span>
            )}
          </div>
        </form>
      )}

      {/* 5. Source-to-Section Matching */}
      {tab === 'source' && (
        <div className="space-y-4">
          <p className="text-sm text-[var(--text-secondary)]">
            Match each story section to its verified Quranic source reference.
          </p>
          <div className="space-y-3">
            {story.activities.sourceMatches.map((m) => (
              <div
                key={m.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4"
              >
                <span
                  dir={learningDir}
                  lang={learningMeta.htmlLang}
                  className="text-sm font-medium text-[var(--text-primary)]"
                >
                  {resolveLocalizedText(m.sectionLabel, locale).value}
                </span>
                <select
                  aria-label={`Select source for ${m.sectionLabel.en}`}
                  value={sourceChoices[m.id] ?? ''}
                  onChange={(e) => {
                    setSourceChoices((prev) => ({ ...prev, [m.id]: e.target.value }));
                    setSourceFeedback(null);
                  }}
                  className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs text-[var(--text-primary)] sm:w-56"
                >
                  <option value="">Choose source…</option>
                  {sourceOptions.map((src) => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={checkSourceMatch}
              className="rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)]"
            >
              Check Sources
            </button>
            {sourceFeedback === 'correct' && (
              <span className="text-xs font-medium text-[var(--accent-primary)]">
                Sources matched accurately! Activity completed.
              </span>
            )}
            {sourceFeedback === 'retry' && (
              <span className="text-xs text-[#8A2E2E] dark:text-[#E59898]">
                Check the chapter references above and try again.
              </span>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
