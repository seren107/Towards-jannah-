import { useMemo, useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { PLATFORM_LITERACY_QUIZ, QUIZ_TOPICS } from '../../data/learningCatalog';

export function QuizEngine() {
  const [selectedTopic, setSelectedTopic] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const questions = useMemo(() => {
    if (selectedTopic === 'all') return PLATFORM_LITERACY_QUIZ;
    return PLATFORM_LITERACY_QUIZ.filter((q) => q.topicId === selectedTopic);
  }, [selectedTopic]);

  const activeQuestion = questions[currentIndex];
  const isAnswered = selectedOption !== null;

  const resetQuiz = (topicId = selectedTopic) => {
    setSelectedTopic(topicId);
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setFinished(false);
  };

  const handleSelectOption = (optionIndex: number) => {
    if (isAnswered || !activeQuestion) return;
    setSelectedOption(optionIndex);
    if (optionIndex === activeQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setFinished(true);
    }
  };

  return (
    <div className="rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 sm:p-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-[var(--accent-primary)]">
            Interactive Study Quiz · Platform Literacy Only
          </p>
          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[var(--text-primary)]">
            Source & Verification Check
          </h3>
          <p className="text-xs leading-relaxed text-[var(--text-secondary)]">
            This interactive quiz tests verified platform literacy and review standards. Scholar-reviewed religious knowledge quizzes are not yet added.
          </p>
        </div>

        <button
          type="button"
          onClick={() => resetQuiz(selectedTopic)}
          className="inline-flex items-center gap-1.5 self-start rounded-md border border-[var(--border-strong)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] hover:bg-[#092D24]/5 dark:hover:bg-[#F5F0E5]/8"
        >
          <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
          <span>Restart</span>
        </button>
      </div>

      {/* Topic selection */}
      <div className="flex flex-wrap gap-2" role="group" aria-label="Select quiz topic">
        {QUIZ_TOPICS.map((topic) => {
          const active = selectedTopic === topic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => resetQuiz(topic.id)}
              aria-pressed={active}
              className={`rounded-md border px-3.5 py-2 text-xs font-medium transition-colors ${
                active
                  ? 'border-[#174B3B] bg-[#174B3B] text-[#FAF7F0] dark:border-[#C6A45B] dark:bg-[#C6A45B] dark:text-[#061F19]'
                  : 'border-[var(--border-subtle)] bg-[#F5F0E5]/70 dark:bg-[#061F19]/50 text-[var(--text-secondary)] hover:border-[#C6A45B]'
              }`}
            >
              {topic.title}
            </button>
          );
        })}
      </div>

      {finished ? (
        <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/60 p-6 sm:p-8 text-center space-y-4">
          <p className="text-xs font-medium text-[var(--accent-primary)]">
            Quiz complete
          </p>
          <h4 className="font-serif text-4xl font-medium text-[var(--text-primary)] tabular-nums">
            {score} / {questions.length}
          </h4>
          <p className="text-sm text-[var(--text-secondary)] max-w-md mx-auto">
            {score === questions.length
              ? 'Excellent grasp of the platform verification workflow and reference standards.'
              : 'Review the explanations on any missed items and retry anytime.'}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => resetQuiz(selectedTopic)}
              className="inline-flex items-center gap-2 rounded-md bg-[var(--accent-primary)] px-5 py-2.5 text-sm font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Retry Quiz</span>
            </button>
          </div>
        </div>
      ) : activeQuestion ? (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs text-[var(--text-muted)] tabular-nums">
            <span>
              Question {currentIndex + 1} of {questions.length}
            </span>
            <span>Score: {score}</span>
          </div>

          <h4 className="font-serif text-2xl font-medium text-[var(--text-primary)] leading-snug">
            {activeQuestion.prompt}
          </h4>

          <div className="grid grid-cols-1 gap-2.5">
            {activeQuestion.options.map((opt, idx) => {
              const isCorrect = idx === activeQuestion.correctIndex;
              const isChosen = idx === selectedOption;

              let style =
                'border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/50 text-[var(--text-primary)] hover:border-[#C6A45B]';
              if (isAnswered) {
                if (isCorrect) {
                  style =
                    'border-[#174B3B] bg-[#174B3B]/10 dark:border-[#9FD8BE] dark:bg-[#9FD8BE]/15 text-[var(--text-primary)]';
                } else if (isChosen) {
                  style =
                    'border-[#8A2E2E] bg-[#8A2E2E]/10 dark:border-[#E59898] dark:bg-[#E59898]/15 text-[var(--text-primary)]';
                } else {
                  style =
                    'border-[var(--border-subtle)] bg-[#F5F0E5]/30 dark:bg-[#061F19]/30 text-[var(--text-muted)] opacity-75';
                }
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => handleSelectOption(idx)}
                  className={`flex w-full items-center justify-between gap-3 rounded-md border px-4 py-3.5 text-start text-sm transition-colors ${style} ${
                    isAnswered ? 'cursor-default' : 'cursor-pointer'
                  }`}
                >
                  <span>{opt}</span>
                  {isAnswered && isCorrect && (
                    <CheckCircle2 className="w-4 h-4 text-[#174B3B] dark:text-[#9FD8BE] shrink-0" />
                  )}
                  {isAnswered && isChosen && !isCorrect && (
                    <XCircle className="w-4 h-4 text-[#8A2E2E] dark:text-[#E59898] shrink-0" />
                  )}
                </button>
              );
            })}
          </div>

          {isAnswered && (
            <div className="rounded-md border border-[var(--border-subtle)] bg-[var(--bg-surface-muted)]/70 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1 text-xs leading-relaxed">
                <p className="font-semibold text-[var(--text-primary)]">
                  {selectedOption === activeQuestion.correctIndex ? 'Correct' : 'Explanation'}
                </p>
                <p className="text-[var(--text-secondary)]">{activeQuestion.explanation}</p>
              </div>
              <button
                type="button"
                onClick={handleNext}
                className="self-start sm:self-center shrink-0 rounded-md bg-[var(--accent-primary)] px-4 py-2 text-xs font-medium text-[var(--accent-text)] hover:bg-[#092D24] dark:hover:bg-[#d8ba78] transition-colors"
              >
                {currentIndex + 1 < questions.length ? 'Next Question' : 'View Score'}
              </button>
            </div>
          )}
        </div>
      ) : null}
    </div>
  );
}
