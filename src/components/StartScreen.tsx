import { Heart } from 'lucide-react';
import { MoleMascot } from './MoleMascot';
import {
  CATEGORY_LABELS,
  CATEGORY_SYMBOLS,
  DIFFICULTY_LABELS,
  DifficultyLevel,
  DrillCategory,
  DrillConfig,
  MULTIPLICATION_SCOPE_LABELS,
  MultiplicationScope,
} from '../types/drill';

interface StartScreenProps {
  config: DrillConfig;
  onChangeConfig: (partial: Partial<DrillConfig>) => void;
  onStart: () => void;
}

const CATEGORIES: DrillCategory[] = [
  'addition',
  'subtraction',
  'mixed',
  'multiplication',
  'hissan',
];

const DIFFICULTIES: DifficultyLevel[] = ['easy', 'normal', 'challenge'];
const MULTIPLICATION_SCOPES: MultiplicationScope[] = [
  'all',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
];

const CATEGORY_STYLES: Record<
  DrillCategory,
  {
    activeCard: string;
    inactiveCard: string;
    symbolBox: string;
  }
> = {
  addition: {
    activeCard:
      'border-pink-400 border-b-pink-500 bg-pink-50 text-rose-950 ring-2 ring-pink-200',
    inactiveCard:
      'border-pink-200 border-b-pink-300 bg-white text-rose-950 hover:border-pink-300 hover:bg-pink-50/50',
    symbolBox: 'bg-pink-400 text-white',
  },
  subtraction: {
    activeCard:
      'border-purple-400 border-b-purple-500 bg-purple-50 text-purple-950 ring-2 ring-purple-200',
    inactiveCard:
      'border-pink-200 border-b-pink-300 bg-white text-rose-950 hover:border-purple-300 hover:bg-purple-50/50',
    symbolBox: 'bg-purple-400 text-white',
  },
  mixed: {
    activeCard:
      'border-orange-300 border-b-orange-400 bg-orange-50 text-amber-950 ring-2 ring-orange-200',
    inactiveCard:
      'border-pink-200 border-b-pink-300 bg-white text-rose-950 hover:border-orange-300 hover:bg-orange-50/50',
    symbolBox: 'bg-orange-400 text-white',
  },
  multiplication: {
    activeCard:
      'border-teal-400 border-b-teal-500 bg-teal-50 text-teal-950 ring-2 ring-teal-200',
    inactiveCard:
      'border-pink-200 border-b-pink-300 bg-white text-rose-950 hover:border-teal-300 hover:bg-teal-50/50',
    symbolBox: 'bg-teal-400 text-white',
  },
  hissan: {
    activeCard:
      'border-sky-400 border-b-sky-500 bg-sky-50 text-sky-950 ring-2 ring-sky-200',
    inactiveCard:
      'border-pink-200 border-b-pink-300 bg-white text-rose-950 hover:border-sky-300 hover:bg-sky-50/50',
    symbolBox: 'bg-sky-400 text-white',
  },
};

export function StartScreen({
  config,
  onChangeConfig,
  onStart,
}: StartScreenProps) {
  return (
    <div className="flex-1 min-h-0 w-full max-w-4xl mx-auto px-3 sm:px-6 py-1.5 sm:py-5 flex flex-col justify-between gap-1.5 sm:gap-4">
      {/* Compact Heading with Cute Mole Mascot */}
      <div className="flex items-center justify-center gap-2.5 sm:gap-3 shrink-0">
        <MoleMascot mood="idle" className="w-12 h-12 sm:w-20 sm:h-20" />
        <h1 className="text-lg sm:text-3xl font-extrabold tracking-tight text-[#4A2535] text-balance">
          コースと レベルを えらぼう！
        </h1>
      </div>

      {/* 5 Pastel Pop Course Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 sm:gap-3 shrink-0">
        {CATEGORIES.map((cat) => {
          const active = config.category === cat;
          const style = CATEGORY_STYLES[cat];
          const mobileSpanClass =
            cat === 'hissan' ? 'col-span-2 sm:col-span-1' : '';
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onChangeConfig({ category: cat })}
              className={`rounded-2xl sm:rounded-3xl border-2 border-b-[3px] sm:border-b-4 p-2 sm:p-4 text-left flex sm:flex-col items-center sm:items-start gap-2 sm:gap-2 transition-all duration-100 active:translate-y-[2px] active:border-b-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 ${mobileSpanClass} ${
                active ? style.activeCard : style.inactiveCard
              }`}
            >
              <span
                className={`w-9 h-9 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl font-math text-base sm:text-2xl font-extrabold flex items-center justify-center shrink-0 ${style.symbolBox}`}
                aria-hidden="true"
              >
                {CATEGORY_SYMBOLS[cat]}
              </span>
              <div className="min-w-0">
                <div className="text-sm sm:text-lg font-extrabold leading-tight whitespace-nowrap">
                  {CATEGORY_LABELS[cat]}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Level Settings Panel */}
      <div className="rounded-2xl sm:rounded-3xl border-2 border-pink-200 bg-white p-2.5 sm:p-5 space-y-2 sm:space-y-4 shrink-0">
        <div>
          <div className="text-xs font-extrabold text-[#7B5265] mb-1">
            レベル
          </div>
          <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
            {DIFFICULTIES.map((diff) => {
              const active = config.difficulty === diff;
              return (
                <button
                  key={diff}
                  type="button"
                  onClick={() => onChangeConfig({ difficulty: diff })}
                  className={`min-h-[38px] sm:min-h-[48px] px-2 py-1 rounded-xl sm:rounded-2xl border-2 border-b-[3px] sm:border-b-4 text-xs sm:text-sm font-extrabold transition-all duration-100 active:translate-y-[1px] whitespace-nowrap ${
                    active
                      ? 'border-pink-500 border-b-pink-600 bg-pink-500 text-white'
                      : 'border-pink-100 border-b-pink-200 bg-[#FFF8FA] text-[#5C3647] hover:bg-pink-50'
                  }`}
                >
                  {DIFFICULTY_LABELS[diff]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Multiplication Dan Selector (only when multiplication is active) */}
        {config.category === 'multiplication' && (
          <div className="pt-1.5 border-t border-pink-100">
            <div className="text-xs font-extrabold text-[#7B5265] mb-1">
              れんしゅうする 段
            </div>
            <div className="grid grid-cols-5 md:grid-cols-9 gap-1 sm:gap-1.5">
              {MULTIPLICATION_SCOPES.map((scope) => {
                const active = config.multiplicationScope === scope;
                const shortLabel = scope === 'all' ? 'ぜんぶ' : `${scope}段`;
                return (
                  <button
                    key={scope}
                    type="button"
                    onClick={() =>
                      onChangeConfig({ multiplicationScope: scope })
                    }
                    className={`min-h-[32px] sm:min-h-[38px] px-1 py-0.5 rounded-xl border-2 text-[11px] sm:text-xs font-extrabold transition-colors whitespace-nowrap ${
                      active
                        ? 'border-teal-400 bg-teal-400 text-white'
                        : 'border-pink-100 bg-[#FFF8FA] text-[#5C3647] hover:bg-pink-50'
                    }`}
                  >
                    <span className="sm:hidden">{shortLabel}</span>
                    <span className="hidden sm:inline">
                      {MULTIPLICATION_SCOPE_LABELS[scope]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Big Tactile Start CTA */}
      <div className="shrink-0 pb-0.5">
        <button
          type="button"
          onClick={onStart}
          className="w-full h-11.5 sm:h-16 rounded-2xl sm:rounded-3xl border-b-4 border-pink-700 bg-pink-500 px-6 text-base sm:text-xl font-extrabold text-white flex items-center justify-center gap-2 transition-transform duration-100 hover:bg-pink-600 active:border-b-2 active:translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600"
        >
          <Heart className="w-5 h-5 sm:w-6 sm:h-6 fill-current shrink-0" />
          <span>ドリルを はじめる！</span>
        </button>
      </div>
    </div>
  );
}
