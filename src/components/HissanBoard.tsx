import { HissanPuzzle } from '../types/drill';

interface HissanBoardProps {
  puzzle: HissanPuzzle;
  enteredDigits: (number | null)[];
  activeBlankIndex: number;
  isCelebrating: boolean;
  onSelectBlank: (blankIdx: number) => void;
}

export function HissanBoard({
  puzzle,
  enteredDigits,
  activeBlankIndex,
  isCelebrating,
  onSelectBlank,
}: HissanBoardProps) {
  const resultStr = String(puzzle.result);
  const hasHundreds = resultStr.length >= 3;
  const hundredsDigit = hasHundreds ? resultStr[0] : '';
  const tensDigit = hasHundreds ? resultStr[1] : resultStr[0];
  const onesDigit = hasHundreds ? resultStr[2] : resultStr[1];

  // Assign sequential blank indices matching evaluateHissanSubmission order
  let blankCursor = 0;
  const topBlankIndices = puzzle.topRow.map((d) =>
    d === null ? blankCursor++ : -1
  );
  const bottomBlankIndices = puzzle.bottomRow.map((d) =>
    d === null ? blankCursor++ : -1
  );

  const renderCell = (fixedDigit: number | null, blankIdx: number) => {
    if (fixedDigit !== null) {
      return (
        <span className="w-10 h-10 sm:w-15 sm:h-15 flex items-center justify-center font-math text-2xl sm:text-4xl font-extrabold text-[#4A2535]">
          {fixedDigit}
        </span>
      );
    }

    const digitValue = enteredDigits[blankIdx];
    const isActive = !isCelebrating && activeBlankIndex === blankIdx;

    const stateClass = isCelebrating
      ? 'border-teal-500 bg-teal-50 text-teal-700'
      : isActive
      ? 'border-pink-500 bg-pink-50 text-pink-700 ring-3 sm:ring-4 ring-pink-200/80 shadow-inner'
      : digitValue !== null && digitValue !== undefined
      ? 'border-pink-300 bg-[#FFF8FA] text-[#4A2535]'
      : 'border-pink-300 bg-pink-50/50 text-pink-700';

    return (
      <button
        type="button"
        disabled={isCelebrating}
        onClick={() => onSelectBlank(blankIdx)}
        className={`w-10 h-10 sm:w-15 sm:h-15 rounded-xl sm:rounded-2xl border-[2.5px] sm:border-[3px] font-math text-2xl sm:text-4xl font-extrabold flex items-center justify-center transition-all duration-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-pink-500 ${stateClass}`}
        aria-label={`あなうめ ${blankIdx + 1}`}
      >
        {digitValue !== null && digitValue !== undefined ? digitValue : ''}
      </button>
    );
  };

  return (
    <div
      className="inline-grid grid-cols-[1.75rem_2.5rem_2.5rem_2.5rem] sm:grid-cols-[2.75rem_3.75rem_3.75rem_3.75rem] items-center justify-items-center gap-x-1 sm:gap-x-2.5 gap-y-1 sm:gap-y-1.5 select-none"
      aria-label="ひっさんのもんだい"
    >
      {/* Row 1: Top addend */}
      <span />
      <span />
      {renderCell(puzzle.topRow[0], topBlankIndices[0])}
      {renderCell(puzzle.topRow[1], topBlankIndices[1])}

      {/* Row 2: Operator + Bottom addend */}
      <span className="font-math text-2xl sm:text-4xl font-extrabold text-pink-400">
        ＋
      </span>
      <span />
      {renderCell(puzzle.bottomRow[0], bottomBlankIndices[0])}
      {renderCell(puzzle.bottomRow[1], bottomBlankIndices[1])}

      {/* Horizontal bar */}
      <div className="col-span-4 w-full h-[2.5px] sm:h-[3px] rounded-full bg-[#4A2535] my-0.5" />

      {/* Row 3: Target sum */}
      <span />
      <span className="w-10 h-8 sm:w-15 sm:h-12 flex items-center justify-center font-math text-2xl sm:text-4xl font-extrabold text-[#4A2535]">
        {hundredsDigit}
      </span>
      <span className="w-10 h-8 sm:w-15 sm:h-12 flex items-center justify-center font-math text-2xl sm:text-4xl font-extrabold text-[#4A2535]">
        {tensDigit}
      </span>
      <span className="w-10 h-8 sm:w-15 sm:h-12 flex items-center justify-center font-math text-2xl sm:text-4xl font-extrabold text-[#4A2535]">
        {onesDigit}
      </span>
    </div>
  );
}
