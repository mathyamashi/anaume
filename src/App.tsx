import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  RefreshCw,
  RotateCcw,
  Volume2,
  VolumeX,
  XCircle,
} from 'lucide-react';
import { HanamaruStamp } from './components/HanamaruStamp';
import { HissanBoard } from './components/HissanBoard';
import { MoleMascot } from './components/MoleMascot';
import { NumericKeypad } from './components/NumericKeypad';
import { StartScreen } from './components/StartScreen';
import {
  AnsweredProblem,
  CATEGORY_LABELS,
  DIFFICULTY_LABELS,
  DrillConfig,
  Problem,
  SessionRecord,
} from './types/drill';
import {
  evaluateHissanSubmission,
  formatProblemAsText,
  generateProblemSet,
} from './utils/problemGenerator';
import { playPinponSound, playTryAgainSound, unlockAudio } from './utils/sound';

const HISTORY_STORAGE_KEY = 'anaume_sansu_2nen_history_v1';
const AUTO_ADVANCE_MS = 950;

function loadHistory(): SessionRecord[] {
  try {
    const raw = localStorage.getItem(HISTORY_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveHistory(records: SessionRecord[]): void {
  try {
    localStorage.setItem(HISTORY_STORAGE_KEY, JSON.stringify(records.slice(0, 20)));
  } catch {
    // Ignore storage quota errors
  }
}

export default function App() {
  const [screen, setScreen] = useState<'start' | 'playing' | 'result'>('start');

  const [config, setConfig] = useState<DrillConfig>({
    category: 'addition',
    difficulty: 'normal',
    multiplicationScope: 'all',
    questionCount: 10,
  });

  const [problems, setProblems] = useState<Problem[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [inputValue, setInputValue] = useState('');
  const [hissanDigits, setHissanDigits] = useState<(number | null)[]>([]);
  const [activeHissanBlank, setActiveHissanBlank] = useState(0);
  const [currentAttempts, setCurrentAttempts] = useState(0);
  const [feedback, setFeedback] = useState<{
    isCorrect: boolean;
    submittedAnswer: number;
    message?: string;
  } | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);

  const [answers, setAnswers] = useState<AnsweredProblem[]>([]);
  const [startedAt, setStartedAt] = useState<number>(() => Date.now());
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [history, setHistory] = useState<SessionRecord[]>(() => loadHistory());

  const advanceTimerRef = useRef<number | null>(null);
  const currentProblem = problems[currentIndex];
  const isCelebrating = feedback?.isCorrect === true;

  const clearAdvanceTimer = useCallback(() => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearAdvanceTimer();
  }, [clearAdvanceTimer]);

  // Live timer during active drill
  useEffect(() => {
    if (screen !== 'playing') return;
    const interval = window.setInterval(() => {
      setElapsedSeconds(Math.floor((Date.now() - startedAt) / 1000));
    }, 1000);
    return () => window.clearInterval(interval);
  }, [screen, startedAt]);

  const resetHissanForProblem = useCallback((problem?: Problem) => {
    if (problem?.hissan) {
      setHissanDigits(
        Array<number | null>(problem.hissan.solutionDigits.length).fill(null)
      );
      setActiveHissanBlank(0);
    } else {
      setHissanDigits([]);
      setActiveHissanBlank(0);
    }
  }, []);

  const handleStartDrill = useCallback(
    (overrideConfig?: DrillConfig) => {
      clearAdvanceTimer();
      if (soundEnabled) unlockAudio();
      const targetConfig = overrideConfig ?? config;
      const nextProblems = generateProblemSet(targetConfig);
      setProblems(nextProblems);
      setCurrentIndex(0);
      setInputValue('');
      resetHissanForProblem(nextProblems[0]);
      setCurrentAttempts(0);
      setFeedback(null);
      setAnswers([]);
      setStartedAt(Date.now());
      setElapsedSeconds(0);
      setScreen('playing');
    },
    [clearAdvanceTimer, config, resetHissanForProblem, soundEnabled]
  );

  const handleBackToStart = useCallback(() => {
    clearAdvanceTimer();
    setScreen('start');
  }, [clearAdvanceTimer]);

  const updateConfig = useCallback((partial: Partial<DrillConfig>) => {
    setConfig((prev) => ({ ...prev, ...partial }));
  }, []);

  const handleDigit = useCallback(
    (digit: string) => {
      if (isCelebrating || screen !== 'playing') return;
      if (soundEnabled) unlockAudio();

      if (currentProblem?.hissan) {
        const len = currentProblem.hissan.solutionDigits.length;
        const nextDigits = [...hissanDigits];
        nextDigits[activeHissanBlank] = Number(digit);
        setHissanDigits(nextDigits);

        // Move focus to the next empty □ if any remain
        let nextFocus = activeHissanBlank;
        let foundEmpty = false;
        for (let offset = 1; offset <= len; offset++) {
          const candidate = (activeHissanBlank + offset) % len;
          if (nextDigits[candidate] === null || nextDigits[candidate] === undefined) {
            nextFocus = candidate;
            foundEmpty = true;
            break;
          }
        }
        if (!foundEmpty && activeHissanBlank + 1 < len) {
          nextFocus = activeHissanBlank + 1;
        }
        setActiveHissanBlank(nextFocus);
        return;
      }

      setInputValue((prev) => {
        if (prev.length >= 3) return prev;
        if (prev === '0') return digit;
        return prev + digit;
      });
    },
    [
      activeHissanBlank,
      currentProblem,
      hissanDigits,
      isCelebrating,
      screen,
      soundEnabled,
    ]
  );

  const handleBackspace = useCallback(() => {
    if (isCelebrating || screen !== 'playing') return;

    if (currentProblem?.hissan) {
      const nextDigits = [...hissanDigits];
      if (
        nextDigits[activeHissanBlank] !== null &&
        nextDigits[activeHissanBlank] !== undefined
      ) {
        nextDigits[activeHissanBlank] = null;
        setHissanDigits(nextDigits);
      } else if (activeHissanBlank > 0) {
        nextDigits[activeHissanBlank - 1] = null;
        setHissanDigits(nextDigits);
        setActiveHissanBlank(activeHissanBlank - 1);
      } else {
        let lastFilled = -1;
        for (let idx = nextDigits.length - 1; idx >= 0; idx--) {
          if (nextDigits[idx] !== null && nextDigits[idx] !== undefined) {
            lastFilled = idx;
            break;
          }
        }
        if (lastFilled !== -1) {
          nextDigits[lastFilled] = null;
          setHissanDigits(nextDigits);
          setActiveHissanBlank(lastFilled);
        }
      }
      return;
    }

    setInputValue((prev) => prev.slice(0, -1));
  }, [activeHissanBlank, currentProblem, hissanDigits, isCelebrating, screen]);

  const handleClearInput = useCallback(() => {
    if (isCelebrating || screen !== 'playing') return;
    if (currentProblem?.hissan) {
      resetHissanForProblem(currentProblem);
      return;
    }
    setInputValue('');
  }, [currentProblem, isCelebrating, resetHissanForProblem, screen]);

  const handleSubmit = useCallback(() => {
    if (!currentProblem || isCelebrating || screen !== 'playing') {
      return;
    }

    const totalAttempts = currentAttempts + 1;
    let userAnswerValue: number;
    let hissanEquation: string | undefined;

    if (currentProblem.hissan) {
      const evalResult = evaluateHissanSubmission(
        currentProblem.hissan,
        hissanDigits
      );
      if (!evalResult.isComplete) return;

      if (!evalResult.isCorrect) {
        if (soundEnabled) playTryAgainSound();
        setCurrentAttempts(totalAttempts);
        setFeedback({
          isCorrect: false,
          submittedAnswer: evalResult.actualSum,
          message: `たすと ${evalResult.actualSum} に なるよ！ もういちど！`,
        });
        return;
      }

      userAnswerValue = evalResult.actualSum;
      hissanEquation = evalResult.equationText;
    } else {
      if (inputValue.length === 0) return;
      const parsed = Number(inputValue);

      if (parsed !== currentProblem.answer) {
        // Wrong answer: encourage retry until correct, keep on same question
        if (soundEnabled) playTryAgainSound();
        setCurrentAttempts(totalAttempts);
        setFeedback({ isCorrect: false, submittedAnswer: parsed });
        setInputValue('');
        return;
      }

      userAnswerValue = parsed;
    }

    // Correct answer: show 〇, play ピンポン！, and auto-advance
    if (soundEnabled) playPinponSound();
    setFeedback({ isCorrect: true, submittedAnswer: userAnswerValue });

    const record: AnsweredProblem = {
      problem: currentProblem,
      userAnswer: userAnswerValue,
      hissanUserEquation: hissanEquation,
      isCorrect: totalAttempts === 1,
      attempts: totalAttempts,
    };

    const nextAnswers = [...answers, record];
    setAnswers(nextAnswers);

    clearAdvanceTimer();
    advanceTimerRef.current = window.setTimeout(() => {
      advanceTimerRef.current = null;
      if (currentIndex + 1 >= problems.length) {
        const totalElapsed = Math.max(
          1,
          Math.floor((Date.now() - startedAt) / 1000)
        );
        setElapsedSeconds(totalElapsed);
        setScreen('result');

        const firstTryCount = nextAnswers.filter((a) => a.isCorrect).length;
        const newRecord: SessionRecord = {
          id: `${Date.now()}`,
          timestamp: Date.now(),
          category: config.category,
          difficulty: config.difficulty,
          totalCount: problems.length,
          correctCount: firstTryCount,
          elapsedSeconds: totalElapsed,
        };
        setHistory((prev) => {
          const next = [newRecord, ...prev].slice(0, 20);
          saveHistory(next);
          return next;
        });
      } else {
        const nextProblem = problems[currentIndex + 1];
        setCurrentIndex((prev) => prev + 1);
        setInputValue('');
        resetHissanForProblem(nextProblem);
        setCurrentAttempts(0);
        setFeedback(null);
      }
    }, AUTO_ADVANCE_MS);
  }, [
    answers,
    clearAdvanceTimer,
    config.category,
    config.difficulty,
    currentAttempts,
    currentIndex,
    currentProblem,
    hissanDigits,
    inputValue,
    isCelebrating,
    problems,
    resetHissanForProblem,
    screen,
    soundEnabled,
    startedAt,
  ]);

  // Physical keyboard support during active drill
  useEffect(() => {
    if (screen !== 'playing') return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key >= '0' && e.key <= '9') {
        e.preventDefault();
        handleDigit(e.key);
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        handleBackspace();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        handleClearInput();
      } else if (e.key === 'Enter') {
        e.preventDefault();
        handleSubmit();
      } else if (
        currentProblem?.hissan &&
        (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
      ) {
        e.preventDefault();
        const len = currentProblem.hissan.solutionDigits.length;
        setActiveHissanBlank((prev) =>
          e.key === 'ArrowRight' ? (prev + 1) % len : (prev - 1 + len) % len
        );
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    currentProblem,
    handleBackspace,
    handleClearInput,
    handleDigit,
    handleSubmit,
    screen,
  ]);

  const handleRetryWrongOnly = () => {
    clearAdvanceTimer();
    const retryProblems = answers
      .filter((a) => !a.isCorrect)
      .map((a, idx) => ({
        ...a.problem,
        id: `retry-${Date.now()}-${idx}`,
      }));

    if (retryProblems.length === 0) return;

    setProblems(retryProblems);
    setCurrentIndex(0);
    setInputValue('');
    resetHissanForProblem(retryProblems[0]);
    setCurrentAttempts(0);
    setFeedback(null);
    setAnswers([]);
    setStartedAt(Date.now());
    setElapsedSeconds(0);
    setScreen('playing');
  };

  const firstTryCorrectCount = answers.filter((a) => a.isCorrect).length;
  const retryNeededCount = answers.filter((a) => !a.isCorrect).length;
  const scorePercent =
    problems.length > 0
      ? Math.round((firstTryCorrectCount / problems.length) * 100)
      : 0;
  const latestRecord = history[0];

  return (
    <div className="h-dvh w-full overflow-hidden flex flex-col bg-[#FFF5F8] text-[#4A2535]">
      {/* Compact Top Header */}
      <header className="h-12 sm:h-14 shrink-0 border-b-2 border-pink-100 bg-white px-3 sm:px-6 flex items-center justify-between gap-3">
        {screen === 'start' ? (
          <>
            <span className="font-display text-base sm:text-lg font-extrabold tracking-tight text-[#4A2535] whitespace-nowrap shrink-0">
              あなうめ算数ドリル
            </span>
            <div className="flex items-center gap-2 min-w-0">
              {latestRecord && (
                <span className="text-xs font-bold text-[#8A5B71] whitespace-nowrap truncate">
                  {`さいきん：${CATEGORY_LABELS[latestRecord.category]} ${latestRecord.correctCount}/${latestRecord.totalCount}問`}
                </span>
              )}
            </div>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleBackToStart}
              className="min-h-[36px] px-2.5 py-1 rounded-xl border-2 border-pink-200 bg-[#FFF8FA] text-xs sm:text-sm font-extrabold text-[#5C3647] flex items-center gap-1 hover:bg-pink-50 transition-colors whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>メニューに戻る</span>
            </button>

            <div className="text-xs sm:text-sm font-extrabold text-[#5C3647] whitespace-nowrap truncate">
              {CATEGORY_LABELS[config.category]}
              <span className="mx-1.5 text-pink-200" aria-hidden="true">
                ·
              </span>
              {DIFFICULTY_LABELS[config.difficulty]}
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="font-mono-tabular text-xs sm:text-sm font-bold text-[#8A5B71] whitespace-nowrap">
                {screen === 'playing'
                  ? `${currentIndex + 1}/${problems.length}問 · ${elapsedSeconds}秒`
                  : `${elapsedSeconds}秒`}
              </div>
              {screen === 'playing' && (
                <button
                  type="button"
                  onClick={() => setSoundEnabled((prev) => !prev)}
                  className="min-h-[34px] min-w-[34px] rounded-xl border-2 border-pink-100 bg-[#FFF8FA] text-[#7B5265] flex items-center justify-center hover:bg-pink-50 transition-colors"
                  aria-label={soundEnabled ? 'おとをけす' : 'おとをならす'}
                  title={soundEnabled ? 'おと：オン' : 'おと：オフ'}
                >
                  {soundEnabled ? (
                    <Volume2 className="w-4 h-4" />
                  ) : (
                    <VolumeX className="w-4 h-4 text-pink-300" />
                  )}
                </button>
              )}
            </div>
          </>
        )}
      </header>

      {/* Screen 1: Start / Course & Level Selection */}
      {screen === 'start' && (
        <StartScreen
          config={config}
          onChangeConfig={updateConfig}
          onStart={() => handleStartDrill()}
        />
      )}

      {/* Screen 2: Single-Screen Interactive Drill */}
      {screen === 'playing' && currentProblem && (
        <main className="flex-1 min-h-0 w-full max-w-5xl mx-auto px-3 sm:px-6 py-1.5 sm:py-5 flex flex-col lg:grid lg:grid-cols-12 gap-2 sm:gap-5">
          {/* Equation Stage */}
          <section className="relative flex-1 min-h-0 overflow-hidden lg:col-span-7 rounded-3xl border-2 border-pink-200 bg-white p-2.5 sm:p-6 flex flex-col justify-between">
            {/* Question Header with Mole Mascot in front */}
            <div className="shrink-0 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <MoleMascot
                  mood={
                    feedback
                      ? feedback.isCorrect
                        ? 'happy'
                        : 'oops'
                      : 'thinking'
                  }
                  className="w-9 h-9 sm:w-13 sm:h-13"
                />
                <span className="text-sm sm:text-base font-extrabold text-[#4A2535]">
                  だい {currentIndex + 1} もん
                </span>
              </div>
              <span className="font-mono-tabular text-xs sm:text-sm font-bold text-[#8A5B71]">
                {currentIndex + (isCelebrating ? 1 : 0)} / {problems.length}
              </span>
            </div>

            {/* Equation or Hissan Stage + Big 〇 Overlay on Correct */}
            <div className="relative flex-1 min-h-0 flex items-center justify-center py-0.5 sm:py-2">
              {currentProblem.hissan ? (
                <HissanBoard
                  puzzle={currentProblem.hissan}
                  enteredDigits={hissanDigits}
                  activeBlankIndex={activeHissanBlank}
                  isCelebrating={isCelebrating}
                  onSelectBlank={setActiveHissanBlank}
                />
              ) : (
                <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3.5 font-math text-4xl sm:text-5xl md:text-[54px] font-extrabold text-[#4A2535]">
                  {currentProblem.operators.map((op, i) => {
                    const isBlank = i === currentProblem.blankIndex;
                    return (
                      <span
                        key={i}
                        className="inline-flex items-center gap-2 sm:gap-3.5"
                      >
                        {isBlank ? (
                          <BlankSlot
                            inputValue={inputValue}
                            isCelebrating={isCelebrating}
                            correctAnswer={currentProblem.answer}
                          />
                        ) : (
                          <span>{currentProblem.numbers[i]}</span>
                        )}
                        <span className="text-pink-300">{op}</span>
                      </span>
                    );
                  })}

                  {currentProblem.operators.length ===
                  currentProblem.blankIndex ? (
                    <BlankSlot
                      inputValue={inputValue}
                      isCelebrating={isCelebrating}
                      correctAnswer={currentProblem.answer}
                    />
                  ) : (
                    <span>
                      {currentProblem.numbers[currentProblem.operators.length]}
                    </span>
                  )}

                  <span className="text-pink-300">=</span>

                  {currentProblem.numbers.length - 1 ===
                  currentProblem.blankIndex ? (
                    <BlankSlot
                      inputValue={inputValue}
                      isCelebrating={isCelebrating}
                      correctAnswer={currentProblem.answer}
                    />
                  ) : (
                    <span>
                      {
                        currentProblem.numbers[
                          currentProblem.numbers.length - 1
                        ]
                      }
                    </span>
                  )}
                </div>
              )}

              {/* Big Japanese 〇 (Maru) SVG on correct answer */}
              {isCelebrating && (
                <div
                  className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  aria-hidden="true"
                >
                  <svg
                    viewBox="0 0 120 120"
                    className="w-36 h-36 sm:w-44 sm:h-44 animate-pop-maru"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="46"
                      fill="none"
                      stroke="#F43F5E"
                      strokeWidth="12"
                    />
                  </svg>
                </div>
              )}
            </div>

            {/* Fixed-height Feedback Strip (shown only on wrong attempts) */}
            <div
              className={`h-9 sm:h-13 shrink-0 rounded-2xl px-3 sm:px-4 flex items-center justify-center gap-2 text-xs sm:text-base font-extrabold transition-colors ${
                feedback && !feedback.isCorrect
                  ? 'border-2 border-rose-300 bg-rose-50 text-rose-900'
                  : 'border-2 border-transparent bg-transparent'
              }`}
              role="status"
              aria-live="polite"
            >
              {feedback &&
                (feedback.isCorrect ? (
                  <span className="sr-only">せいかい</span>
                ) : (
                  <div className="flex items-center gap-1.5">
                    <XCircle className="w-4 h-4 sm:w-5 sm:h-5 text-rose-600 shrink-0" />
                    <span>
                      {feedback.message ??
                        `「${feedback.submittedAnswer}」は ちがうよ！ もういちど！`}
                    </span>
                  </div>
                ))}
            </div>
          </section>

          {/* Numeric Keypad */}
          <section className="shrink-0 lg:col-span-5 lg:self-center rounded-3xl border-2 border-pink-200 bg-white p-2.5 sm:p-5">
            <NumericKeypad
              value={inputValue}
              hasAnyInput={
                currentProblem.hissan
                  ? hissanDigits.some((d) => d !== null && d !== undefined)
                  : undefined
              }
              canSubmit={
                currentProblem.hissan
                  ? hissanDigits.length > 0 &&
                    hissanDigits.every((d) => d !== null && d !== undefined)
                  : undefined
              }
              locked={isCelebrating}
              onDigit={handleDigit}
              onBackspace={handleBackspace}
              onClear={handleClearInput}
              onSubmit={handleSubmit}
            />
          </section>
        </main>
      )}

      {/* Screen 3: Results & Review */}
      {screen === 'result' && (
        <main className="flex-1 min-h-0 w-full max-w-4xl mx-auto px-3 sm:px-6 py-3 sm:py-5 flex flex-col gap-2.5 sm:gap-4">
          {/* Top Score Summary Card */}
          <section className="shrink-0 rounded-3xl border-2 border-pink-200 bg-white p-3.5 sm:p-5 flex items-center justify-between gap-3 sm:gap-6">
            <div className="flex items-center gap-3 sm:gap-5 min-w-0">
              <HanamaruStamp scorePercent={scorePercent} size="sm" />
              <div className="min-w-0">
                <h1 className="text-lg sm:text-2xl font-extrabold text-[#4A2535] truncate">
                  {scorePercent === 100
                    ? 'パーフェクト！すごい！'
                    : scorePercent >= 80
                    ? 'よくできました！'
                    : 'さいごまで がんばったね！'}
                </h1>
                <p className="mt-1 font-math text-sm sm:text-lg font-extrabold text-[#5C3647]">
                  <span className="text-pink-600 text-xl sm:text-2xl">
                    {scorePercent}点
                  </span>
                  <span className="mx-2 text-pink-200" aria-hidden="true">
                    ·
                  </span>
                  <span>
                    1かいめ {firstTryCorrectCount}/{problems.length}もん
                  </span>
                  <span className="mx-2 text-pink-200" aria-hidden="true">
                    ·
                  </span>
                  <span>{elapsedSeconds}秒</span>
                </p>
              </div>
            </div>
            <MoleMascot
              mood={scorePercent >= 80 ? 'celebrate' : 'happy'}
              className="hidden sm:block w-20 h-20"
            />
          </section>

          {/* Internally scrollable Review List so outer page never scrolls */}
          <section className="flex-1 min-h-0 rounded-3xl border-2 border-pink-200 bg-white p-3.5 sm:p-5 flex flex-col">
            <div className="shrink-0 flex items-baseline justify-between gap-2 pb-2 border-b border-pink-100">
              <h2 className="text-sm sm:text-base font-extrabold text-[#4A2535]">
                まるつけ けっか
              </h2>
              <span className="font-mono-tabular text-xs font-bold text-[#8A5B71]">
                1かいめ {firstTryCorrectCount} · やりなおし {retryNeededCount}
              </span>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto divide-y divide-pink-50 pr-1">
              {answers.map((item, idx) => (
                <div
                  key={item.problem.id}
                  className="py-2.5 flex items-center justify-between gap-2 text-sm sm:text-base"
                >
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <span className="font-mono-tabular text-xs font-bold text-pink-400 w-6 shrink-0">
                      ({idx + 1})
                    </span>
                    <span className="font-math font-extrabold text-[#4A2535] truncate">
                      {item.hissanUserEquation ??
                        formatProblemAsText(item.problem)}
                    </span>
                  </div>

                  {item.isCorrect ? (
                    <span className="inline-flex items-center gap-1 font-bold text-teal-700 text-xs sm:text-sm shrink-0">
                      <CheckCircle2 className="w-4 h-4 shrink-0" />
                      <span className="font-math">
                        {item.problem.hissan ? '〇' : `〇 ${item.problem.answer}`}
                      </span>
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 font-bold text-rose-600 text-xs sm:text-sm shrink-0">
                      <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                      <span className="font-math">
                        {item.problem.hissan
                          ? `${item.attempts}かいめ`
                          : `${item.problem.answer}（${item.attempts}かいめ）`}
                      </span>
                    </span>
                  )}
                </div>
              ))}
            </div>
          </section>

          {/* Bottom Action Row */}
          <section className="shrink-0 grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
            {retryNeededCount > 0 && (
              <button
                type="button"
                onClick={handleRetryWrongOnly}
                className="h-12 sm:h-14 rounded-2xl border-b-4 border-purple-700 bg-purple-500 px-4 text-sm sm:text-base font-extrabold text-white flex items-center justify-center gap-1.5 hover:bg-purple-600 active:border-b-2 active:translate-y-[2px] transition-transform whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 shrink-0" />
                <span>やりなおした {retryNeededCount}もん</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => handleStartDrill()}
              className={`h-12 sm:h-14 rounded-2xl border-b-4 border-pink-700 bg-pink-500 px-4 text-sm sm:text-base font-extrabold text-white flex items-center justify-center gap-1.5 hover:bg-pink-600 active:border-b-2 active:translate-y-[2px] transition-transform whitespace-nowrap ${
                retryNeededCount === 0 ? 'sm:col-span-2' : ''
              }`}
            >
              <RefreshCw className="w-4 h-4 shrink-0" />
              <span>もう1かい とく</span>
            </button>

            <button
              type="button"
              onClick={handleBackToStart}
              className="h-12 sm:h-14 rounded-2xl border-2 border-pink-200 border-b-4 bg-white px-4 text-sm sm:text-base font-extrabold text-[#5C3647] flex items-center justify-center gap-1.5 hover:bg-pink-50 active:border-b-2 active:translate-y-[2px] transition-transform whitespace-nowrap"
            >
              <ArrowLeft className="w-4 h-4 shrink-0" />
              <span>メニューに戻る</span>
            </button>
          </section>
        </main>
      )}
    </div>
  );
}

interface BlankSlotProps {
  inputValue: string;
  isCelebrating: boolean;
  correctAnswer: number;
}

function BlankSlot({
  inputValue,
  isCelebrating,
  correctAnswer,
}: BlankSlotProps) {
  const stateClass = isCelebrating
    ? 'border-teal-500 bg-teal-50 text-teal-700'
    : 'border-pink-400 bg-pink-50 text-pink-700 shadow-inner';

  const display = isCelebrating ? String(correctAnswer) : inputValue;

  return (
    <span
      className={`inline-flex items-center justify-center min-w-[66px] sm:min-w-[88px] h-[58px] sm:h-[74px] px-2.5 rounded-2xl border-[3px] transition-colors duration-150 ${stateClass}`}
      aria-label="あなうめのしかく"
    >
      {display}
    </span>
  );
}
