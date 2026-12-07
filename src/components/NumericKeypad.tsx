import { Check, Delete, RotateCcw } from 'lucide-react';

interface NumericKeypadProps {
  value: string;
  hasAnyInput?: boolean;
  canSubmit?: boolean;
  locked: boolean;
  onDigit: (digit: string) => void;
  onBackspace: () => void;
  onClear: () => void;
  onSubmit: () => void;
}

const DIGITS = ['1', '2', '3', '4', '5', '6', '7', '8', '9'];

export function NumericKeypad({
  value,
  hasAnyInput,
  canSubmit,
  locked,
  onDigit,
  onBackspace,
  onClear,
  onSubmit,
}: NumericKeypadProps) {
  const hasInput = hasAnyInput ?? value.length > 0;
  const submitReady = canSubmit ?? value.length > 0;

  return (
    <div className="select-none w-full">
      <div className="grid grid-cols-3 gap-1 sm:gap-2">
        {DIGITS.map((digit) => (
          <button
            key={digit}
            type="button"
            disabled={locked}
            onClick={() => onDigit(digit)}
            className="h-8.5 sm:h-12 md:h-13 rounded-xl sm:rounded-2xl border-2 border-pink-200 border-b-[3px] sm:border-b-4 bg-white font-math text-lg sm:text-2xl font-extrabold text-[#4A2535] transition-transform duration-100 hover:bg-pink-50 hover:border-pink-300 active:border-b-2 active:translate-y-[2px] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
          >
            {digit}
          </button>
        ))}

        {/* Bottom row: Clear, 0, Backspace */}
        <button
          type="button"
          disabled={locked || !hasInput}
          onClick={onClear}
          className="h-8.5 sm:h-12 md:h-13 rounded-xl sm:rounded-2xl border-2 border-amber-200 border-b-[3px] sm:border-b-4 bg-amber-50 text-[11px] sm:text-sm font-extrabold text-amber-800 flex items-center justify-center gap-1 transition-transform duration-100 hover:bg-amber-100 active:border-b-2 active:translate-y-[2px] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-500 whitespace-nowrap"
          aria-label="ぜんぶけす"
        >
          <RotateCcw className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>けす</span>
        </button>

        <button
          type="button"
          disabled={locked}
          onClick={() => onDigit('0')}
          className="h-8.5 sm:h-12 md:h-13 rounded-xl sm:rounded-2xl border-2 border-pink-200 border-b-[3px] sm:border-b-4 bg-white font-math text-lg sm:text-2xl font-extrabold text-[#4A2535] transition-transform duration-100 hover:bg-pink-50 hover:border-pink-300 active:border-b-2 active:translate-y-[2px] disabled:opacity-45 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500"
        >
          0
        </button>

        <button
          type="button"
          disabled={locked || !hasInput}
          onClick={onBackspace}
          className="h-8.5 sm:h-12 md:h-13 rounded-xl sm:rounded-2xl border-2 border-purple-200 border-b-[3px] sm:border-b-4 bg-purple-50 text-[11px] sm:text-sm font-extrabold text-purple-700 flex items-center justify-center gap-1 transition-transform duration-100 hover:bg-purple-100 active:border-b-2 active:translate-y-[2px] disabled:opacity-40 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple-500 whitespace-nowrap"
          aria-label="1もじもどす"
        >
          <Delete className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
          <span>もどす</span>
        </button>
      </div>

      <button
        type="button"
        disabled={locked || !submitReady}
        onClick={onSubmit}
        className="mt-1.5 sm:mt-2.5 w-full h-9.5 sm:h-12 rounded-xl sm:rounded-2xl border-b-[3px] sm:border-b-4 border-pink-700 bg-pink-500 px-4 text-sm sm:text-base font-extrabold text-white flex items-center justify-center gap-1.5 transition-transform duration-100 hover:bg-pink-600 active:border-b-2 active:translate-y-[2px] disabled:bg-pink-100 disabled:border-pink-200 disabled:text-pink-300 disabled:pointer-events-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-600 whitespace-nowrap"
      >
        <Check className="w-4 h-4 sm:w-5 sm:h-5 shrink-0" />
        <span>こたえあわせ</span>
      </button>
    </div>
  );
}
