import { CognitiveLevel, Question, QuizAttempt } from '../types/mpi';

function normalizeText(str: string): string {
  return str
    .toLowerCase()
    .replace(/['’`.,!?;:()\-"]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export interface QuestionGradeResult {
  earned: number;
  maxScore: number;
  isFullyCorrect: boolean;
  rubricBreakdown?: { aspek: string; earned: number; max: number; matched: boolean }[];
  matchingBreakdown?: { id: string; left: string; expected: string; chosen: string; correct: boolean }[];
}

export function gradeQuestion(question: Question, rawAnswer: string | undefined): QuestionGradeResult {
  const answer = (rawAnswer ?? '').trim();

  if (question.type === 'pg' || question.type === 'bs') {
    const isCorrect = answer === question.correctAnswer;
    return {
      earned: isCorrect ? question.maxScore : 0,
      maxScore: question.maxScore,
      isFullyCorrect: isCorrect,
    };
  }

  if (question.type === 'isian') {
    const norm = normalizeText(answer);
    const validList = (question.acceptedAnswers ?? [question.correctAnswer]).map(normalizeText);
    const isCorrect = norm.length > 0 && validList.some((v) => norm === v || norm.includes(v));
    return {
      earned: isCorrect ? question.maxScore : 0,
      maxScore: question.maxScore,
      isFullyCorrect: isCorrect,
    };
  }

  if (question.type === 'menjodohkan') {
    let parsedUser: Record<string, string> = {};
    try {
      if (answer) parsedUser = JSON.parse(answer);
    } catch {
      parsedUser = {};
    }
    let parsedKey: Record<string, string> = {};
    try {
      parsedKey = JSON.parse(question.correctAnswer);
    } catch {
      parsedKey = {};
    }

    const pairs = question.matchingPairs ?? [];
    let correctPairs = 0;
    const matchingBreakdown = pairs.map((p) => {
      const chosen = parsedUser[p.id] ?? '';
      const expected = parsedKey[p.id] ?? p.right;
      const correct = chosen === expected;
      if (correct) correctPairs += 1;
      return { id: p.id, left: p.left, expected, chosen, correct };
    });

    const ratio = pairs.length > 0 ? correctPairs / pairs.length : 0;
    const earned = Number((ratio * question.maxScore).toFixed(2));
    return {
      earned,
      maxScore: question.maxScore,
      isFullyCorrect: pairs.length > 0 && correctPairs === pairs.length,
      matchingBreakdown,
    };
  }

  // Uraian: rubrik analitik berbasis indikator & kata kunci
  const norm = normalizeText(answer);
  const criteria = question.rubricCriteria ?? [];
  let totalEarned = 0;
  const rubricBreakdown = criteria.map((c) => {
    const matched =
      norm.length > 0 && c.kataKunci.some((kw) => norm.includes(normalizeText(kw)));
    const pts = matched ? c.poinMaks : 0;
    totalEarned += pts;
    return { aspek: c.aspek, earned: pts, max: c.poinMaks, matched };
  });

  return {
    earned: Math.min(totalEarned, question.maxScore),
    maxScore: question.maxScore,
    isFullyCorrect: totalEarned >= question.maxScore,
    rubricBreakdown,
  };
}

export function buildQuizAttempt(
  mode: 'latihan' | 'adaptif' | 'uas',
  babFilter: string,
  questions: Question[],
  answers: Record<string, string>,
  durationSeconds: number
): QuizAttempt {
  let score = 0;
  let maxScore = 0;
  let correctCount = 0;

  const perBab: QuizAttempt['perBab'] = {};
  const perIktp: QuizAttempt['perIktp'] = {};
  const perCognitive: QuizAttempt['perCognitive'] = {
    C1: { correct: 0, total: 0 },
    C2: { correct: 0, total: 0 },
    C3: { correct: 0, total: 0 },
    C4: { correct: 0, total: 0 },
  };

  for (const q of questions) {
    const res = gradeQuestion(q, answers[q.id]);
    score += res.earned;
    maxScore += res.maxScore;
    if (res.isFullyCorrect) correctCount += 1;

    if (!perBab[q.babId]) {
      perBab[q.babId] = { earned: 0, max: 0, correct: 0, total: 0 };
    }
    perBab[q.babId].earned = Number((perBab[q.babId].earned + res.earned).toFixed(2));
    perBab[q.babId].max += res.maxScore;
    perBab[q.babId].total += 1;
    if (res.isFullyCorrect) perBab[q.babId].correct += 1;

    if (!perIktp[q.iktpId]) {
      perIktp[q.iktpId] = { earned: 0, max: 0, correct: 0, total: 0 };
    }
    perIktp[q.iktpId].earned = Number((perIktp[q.iktpId].earned + res.earned).toFixed(2));
    perIktp[q.iktpId].max += res.maxScore;
    perIktp[q.iktpId].total += 1;
    if (res.isFullyCorrect) perIktp[q.iktpId].correct += 1;

    const cog: CognitiveLevel = q.cognitiveLevel;
    perCognitive[cog].total += 1;
    if (res.isFullyCorrect) perCognitive[cog].correct += 1;
  }

  const roundedScore = Math.round(score * 10) / 10;
  const percentage = maxScore > 0 ? Math.round((roundedScore / maxScore) * 100) : 0;

  return {
    id: `attempt-${Date.now()}`,
    mode,
    babFilter,
    dateISO: new Date().toISOString(),
    durationSeconds,
    score: roundedScore,
    maxScore,
    percentage,
    correctCount,
    totalQuestions: questions.length,
    perBab,
    perIktp,
    perCognitive,
    answers,
  };
}
