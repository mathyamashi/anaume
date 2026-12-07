import {
  DifficultyLevel,
  DrillConfig,
  HissanPuzzle,
  MathOperator,
  MultiplicationScope,
  Problem,
} from '../types/drill';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function pickRandomBlankIndex(termCount: number): number {
  return randInt(0, termCount - 2);
}

function makeAdditionProblem(
  difficulty: DifficultyLevel,
  id: string
): Problem {
  if (difficulty === 'easy') {
    // Sums up to 10
    const a = randInt(1, 8);
    const b = randInt(1, 10 - a);
    const result = a + b;
    const numbers = [a, b, result];
    const blankIndex = pickRandomBlankIndex(3);
    return {
      id,
      category: 'addition',
      numbers,
      operators: ['+'],
      blankIndex,
      answer: numbers[blankIndex],
    };
  }

  if (difficulty === 'normal') {
    // Sums 11..20 (encouraging carrying over 10)
    const forceCarry = Math.random() < 0.7;
    let a = randInt(3, 15);
    let b = randInt(Math.max(2, 11 - a), 20 - a);
    if (forceCarry) {
      a = randInt(2, 9);
      b = randInt(11 - a, 9);
    }
    const result = a + b;
    const numbers = [a, b, result];
    const blankIndex = pickRandomBlankIndex(3);
    return {
      id,
      category: 'addition',
      numbers,
      operators: ['+'],
      blankIndex,
      answer: numbers[blankIndex],
    };
  }

  // Challenge: 2-term up to 24 OR 3-term up to 22
  if (Math.random() < 0.55) {
    const a = randInt(6, 16);
    const b = randInt(Math.max(4, 14 - a), 24 - a);
    const result = a + b;
    const numbers = [a, b, result];
    const blankIndex = pickRandomBlankIndex(3);
    return {
      id,
      category: 'addition',
      numbers,
      operators: ['+'],
      blankIndex,
      answer: numbers[blankIndex],
    };
  } else {
    const a = randInt(3, 9);
    const b = randInt(3, 9);
    const c = randInt(2, Math.max(2, 22 - a - b));
    const result = a + b + c;
    const numbers = [a, b, c, result];
    const blankIndex = pickRandomBlankIndex(4);
    return {
      id,
      category: 'addition',
      numbers,
      operators: ['+', '+'],
      blankIndex,
      answer: numbers[blankIndex],
    };
  }
}

function makeSubtractionProblem(
  difficulty: DifficultyLevel,
  id: string
): Problem {
  if (difficulty === 'easy') {
    // Within 10
    const a = randInt(3, 10);
    const b = randInt(1, a - 1);
    const result = a - b;
    const numbers = [a, b, result];
    const blankIndex = pickRandomBlankIndex(3);
    return {
      id,
      category: 'subtraction',
      numbers,
      operators: ['-'],
      blankIndex,
      answer: numbers[blankIndex],
    };
  }

  if (difficulty === 'normal') {
    // Minuend 11..20 (encouraging borrowing over 10)
    const forceBorrow = Math.random() < 0.7;
    let a = randInt(11, 20);
    let b = randInt(2, a - 2);
    if (forceBorrow) {
      a = randInt(11, 18);
      const aOnes = a - 10;
      b = randInt(aOnes + 1, 9);
    }
    const result = a - b;
    const numbers = [a, b, result];
    const blankIndex = pickRandomBlankIndex(3);
    return {
      id,
      category: 'subtraction',
      numbers,
      operators: ['-'],
      blankIndex,
      answer: numbers[blankIndex],
    };
  }

  // Challenge: 2-term up to 24 OR 3-term up to 22
  if (Math.random() < 0.55) {
    const a = randInt(14, 24);
    const b = randInt(4, a - 3);
    const result = a - b;
    const numbers = [a, b, result];
    const blankIndex = pickRandomBlankIndex(3);
    return {
      id,
      category: 'subtraction',
      numbers,
      operators: ['-'],
      blankIndex,
      answer: numbers[blankIndex],
    };
  } else {
    const a = randInt(12, 22);
    const b = randInt(3, Math.floor(a / 2));
    const c = randInt(2, a - b - 1);
    const result = a - b - c;
    const numbers = [a, b, c, result];
    const blankIndex = pickRandomBlankIndex(4);
    return {
      id,
      category: 'subtraction',
      numbers,
      operators: ['-', '-'],
      blankIndex,
      answer: numbers[blankIndex],
    };
  }
}

function makeMixedProblem(
  difficulty: DifficultyLevel,
  id: string,
  index: number
): Problem {
  if (difficulty === 'easy' || difficulty === 'normal') {
    const useAddition = index % 2 === 0 ? Math.random() < 0.75 : Math.random() < 0.25;
    return useAddition
      ? makeAdditionProblem(difficulty, id)
      : makeSubtractionProblem(difficulty, id);
  }

  // Challenge mixed: 3-term within ~22 (~60%) + 2-term within ~20 (~40%)
  if (Math.random() < 0.6) {
    const plusFirst = Math.random() < 0.5;
    if (plusFirst) {
      const a = randInt(4, 12);
      const b = randInt(3, 20 - a);
      const c = randInt(2, a + b - 2);
      const result = a + b - c;
      const numbers = [a, b, c, result];
      const operators: MathOperator[] = ['+', '-'];
      const blankIndex = pickRandomBlankIndex(4);
      return {
        id,
        category: 'addition',
        numbers,
        operators,
        blankIndex,
        answer: numbers[blankIndex],
      };
    } else {
      const a = randInt(10, 20);
      const b = randInt(2, a - 2);
      const diff = a - b;
      const c = randInt(2, Math.max(2, 22 - diff));
      const result = diff + c;
      const numbers = [a, b, c, result];
      const operators: MathOperator[] = ['-', '+'];
      const blankIndex = pickRandomBlankIndex(4);
      return {
        id,
        category: 'subtraction',
        numbers,
        operators,
        blankIndex,
        answer: numbers[blankIndex],
      };
    }
  }

  return Math.random() < 0.5
    ? makeAdditionProblem('normal', id)
    : makeSubtractionProblem('normal', id);
}

function getAllowedDans(scope: MultiplicationScope, difficulty: DifficultyLevel): number[] {
  if (scope !== 'all') {
    return [Number(scope)];
  }

  if (difficulty === 'easy') return [1, 2, 3, 4, 5];
  if (difficulty === 'normal') return [2, 3, 4, 5, 6, 7, 8, 9];
  return [6, 7, 8, 9];
}

function makeMultiplicationProblem(
  difficulty: DifficultyLevel,
  scope: MultiplicationScope,
  id: string
): Problem {
  const dans = getAllowedDans(scope, difficulty);
  const a = dans[randInt(0, dans.length - 1)];
  const b = randInt(1, 9);
  const result = a * b;
  const numbers = [a, b, result];
  const blankIndex = pickRandomBlankIndex(3);

  return {
    id,
    category: 'multiplication',
    numbers,
    operators: ['×'],
    blankIndex,
    answer: numbers[blankIndex],
  };
}

function buildHissanProblem(
  top: number,
  bottom: number,
  blankMaskTop: [boolean, boolean],
  blankMaskBottom: [boolean, boolean],
  id: string
): Problem {
  const topDigits = [Math.floor(top / 10), top % 10];
  const bottomDigits = [Math.floor(bottom / 10), bottom % 10];
  const topRow: (number | null)[] = [
    blankMaskTop[0] ? null : topDigits[0],
    blankMaskTop[1] ? null : topDigits[1],
  ];
  const bottomRow: (number | null)[] = [
    blankMaskBottom[0] ? null : bottomDigits[0],
    blankMaskBottom[1] ? null : bottomDigits[1],
  ];

  const solutionDigits: number[] = [];
  if (topRow[0] === null) solutionDigits.push(topDigits[0]);
  if (topRow[1] === null) solutionDigits.push(topDigits[1]);
  if (bottomRow[0] === null) solutionDigits.push(bottomDigits[0]);
  if (bottomRow[1] === null) solutionDigits.push(bottomDigits[1]);

  const result = top + bottom;
  const hissan: HissanPuzzle = {
    topRow,
    bottomRow,
    operator: '+',
    result,
    solutionDigits,
  };

  return {
    id,
    category: 'hissan',
    numbers: [top, bottom, result],
    operators: ['+'],
    blankIndex: 0,
    answer: result,
    hissan,
  };
}

function makeHissanProblem(difficulty: DifficultyLevel, id: string): Problem {
  if (difficulty === 'easy') {
    // 2-digit + 2-digit = 2-digit (no carry), 2 blanks on opposite places
    const t1 = randInt(1, 7);
    const t2 = randInt(1, 9 - t1);
    const u1 = randInt(1, 8);
    const u2 = randInt(1, 9 - u1);
    const top = t1 * 10 + u1;
    const bottom = t2 * 10 + u2;
    const patternA = Math.random() < 0.5;
    return buildHissanProblem(
      top,
      bottom,
      patternA ? [false, true] : [true, false],
      patternA ? [true, false] : [false, true],
      id
    );
  }

  if (difficulty === 'normal') {
    // 2-digit + 2-digit = 3-digit (100..185) like ひっ算をつくろう①
    let top = 71;
    let bottom = 52;
    for (let tries = 0; tries < 40; tries++) {
      const a = randInt(25, 95);
      const b = randInt(Math.max(18, 102 - a), 96);
      if (a + b >= 102 && a + b <= 185) {
        top = a;
        bottom = b;
        break;
      }
    }
    const patternA = Math.random() < 0.5;
    return buildHissanProblem(
      top,
      bottom,
      patternA ? [false, true] : [true, false],
      patternA ? [true, false] : [false, true],
      id
    );
  }

  // Challenge: mix of 3-blank puzzles (like □□ + □0 = 150) and carry-to-0/round-sum 2-blank puzzles (like 6□ + □7 = 150)
  if (Math.random() < 0.55) {
    // 3-blank puzzle where multiple valid digit combinations exist
    const targetSum = randInt(11, 18) * 10 + (Math.random() < 0.35 ? 5 : 0);
    const bottomOnes = targetSum % 10 === 5 ? (Math.random() < 0.5 ? 0 : 5) : 0;
    const minTopTens = Math.max(2, Math.ceil((targetSum - 90 - 9) / 10));
    const maxTopTens = Math.min(9, Math.floor((targetSum - 10) / 10));
    const t1 = randInt(minTopTens, Math.max(minTopTens, maxTopTens));
    const u1 = (targetSum - bottomOnes) % 10;
    const remaining = targetSum - (t1 * 10 + u1) - bottomOnes;
    const t2 = Math.floor(remaining / 10);

    if (t1 >= 1 && t1 <= 9 && t2 >= 1 && t2 <= 9) {
      const top = t1 * 10 + u1;
      const bottom = t2 * 10 + bottomOnes;
      const blankTopTwo = Math.random() < 0.5;
      return buildHissanProblem(
        top,
        bottom,
        blankTopTwo ? [true, true] : [true, false],
        blankTopTwo ? [true, false] : [true, true],
        id
      );
    }
  }

  // 2-blank carry puzzle where ones carry (sum ends in 0..4, like 6□ + □7 = 150)
  let top = 63;
  let bottom = 87;
  for (let tries = 0; tries < 50; tries++) {
    const u1 = randInt(2, 9);
    const u2 = randInt(10 - u1, 9);
    const t1 = randInt(2, 9);
    const t2 = randInt(Math.max(2, 10 - t1), 9);
    const candTop = t1 * 10 + u1;
    const candBottom = t2 * 10 + u2;
    if (candTop + candBottom >= 110 && candTop + candBottom <= 185) {
      top = candTop;
      bottom = candBottom;
      break;
    }
  }
  const patternA = Math.random() < 0.5;
  return buildHissanProblem(
    top,
    bottom,
    patternA ? [false, true] : [true, false],
    patternA ? [true, false] : [false, true],
    id
  );
}

export function evaluateHissanSubmission(
  puzzle: HissanPuzzle,
  filledDigits: (number | null)[]
): {
  isComplete: boolean;
  isCorrect: boolean;
  topNumber: number;
  bottomNumber: number;
  actualSum: number;
  equationText: string;
} {
  let blankCursor = 0;
  let complete = true;

  const resolveRow = (row: (number | null)[]) => {
    const digits = row.map((cell) => {
      if (cell !== null) return cell;
      const entered = filledDigits[blankCursor++];
      if (entered === null || entered === undefined) {
        complete = false;
        return 0;
      }
      return entered;
    });
    return digits[0] * 10 + digits[1];
  };

  const topNumber = resolveRow(puzzle.topRow);
  const bottomNumber = resolveRow(puzzle.bottomRow);
  const actualSum = topNumber + bottomNumber;
  const isCorrect = complete && actualSum === puzzle.result;

  return {
    isComplete: complete,
    isCorrect,
    topNumber,
    bottomNumber,
    actualSum,
    equationText: `${topNumber} ＋ ${bottomNumber} ＝ ${puzzle.result}`,
  };
}

function problemSignature(p: Problem): string {
  if (p.hissan) {
    return `hissan::${p.hissan.topRow.join(',')}::${p.hissan.bottomRow.join(',')}::${p.hissan.result}`;
  }
  return `${p.numbers.join(',')}::${p.operators.join(',')}::${p.blankIndex}`;
}

export function generateProblemSet(config: DrillConfig): Problem[] {
  const problems: Problem[] = [];
  const seen = new Set<string>();
  const batchId = Date.now().toString(36);

  let attempts = 0;
  while (problems.length < config.questionCount && attempts < config.questionCount * 20) {
    attempts++;
    const idx = problems.length;
    const id = `${batchId}-${idx}-${attempts}`;
    let p: Problem;

    switch (config.category) {
      case 'addition':
        p = makeAdditionProblem(config.difficulty, id);
        break;
      case 'subtraction':
        p = makeSubtractionProblem(config.difficulty, id);
        break;
      case 'mixed':
        p = makeMixedProblem(config.difficulty, id, idx);
        break;
      case 'multiplication':
        p = makeMultiplicationProblem(
          config.difficulty,
          config.multiplicationScope,
          id
        );
        break;
      case 'hissan':
        p = makeHissanProblem(config.difficulty, id);
        break;
    }

    const sig = problemSignature(p);
    if (!seen.has(sig) || attempts > config.questionCount * 12) {
      seen.add(sig);
      problems.push(p);
    }
  }

  return problems;
}

export function formatProblemAsText(problem: Problem): string {
  if (problem.hissan) {
    const topStr = problem.hissan.topRow.map((d) => (d === null ? '□' : String(d))).join('');
    const bottomStr = problem.hissan.bottomRow
      .map((d) => (d === null ? '□' : String(d)))
      .join('');
    return `${topStr} ＋ ${bottomStr} ＝ ${problem.hissan.result}`;
  }
  const leftParts: string[] = [];
  for (let i = 0; i < problem.operators.length; i++) {
    leftParts.push(i === problem.blankIndex ? '□' : String(problem.numbers[i]));
    leftParts.push(problem.operators[i]);
  }
  const lastLeftIdx = problem.operators.length;
  leftParts.push(
    lastLeftIdx === problem.blankIndex ? '□' : String(problem.numbers[lastLeftIdx])
  );
  const resultIdx = problem.numbers.length - 1;
  const rightPart =
    resultIdx === problem.blankIndex ? '□' : String(problem.numbers[resultIdx]);
  return `${leftParts.join(' ')} = ${rightPart}`;
}
