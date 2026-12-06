import {
  DifficultyLevel,
  DrillConfig,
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
    if (scope === '1to5') return [1, 2, 3, 4, 5];
    if (scope === '6to9') return [6, 7, 8, 9];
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

function problemSignature(p: Problem): string {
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
