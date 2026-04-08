import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/quiz/:quizId — questions without correct answers
router.get('/:quizId', authenticate, async (req: Request, res: Response) => {
  try {
    const quiz = await prisma.quiz.findUnique({
      where: { id: req.params.quizId },
      include: { questions: { select: { id: true, text: true, options: true } } },
    });
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' }) as any;
    res.json(quiz);
  } catch { res.status(500).json({ error: 'Failed to fetch quiz' }); }
});

// POST /api/quiz/:quizId/submit
router.post('/:quizId/submit', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { answers } = req.body; // { [questionId]: selectedIndex }
    if (!answers) return res.status(400).json({ error: 'Answers required' }) as any;

    const quiz = await prisma.quiz.findUnique({ where: { id: req.params.quizId }, include: { questions: true } });
    if (!quiz) return res.status(404).json({ error: 'Quiz not found' }) as any;

    let correct = 0;
    const results = quiz.questions.map(q => {
      const selected = answers[q.id];
      const isCorrect = selected === q.correctIndex;
      if (isCorrect) correct++;
      return { questionId: q.id, selected, correct: isCorrect, explanation: q.explanation };
    });

    const score = Math.round((correct / quiz.questions.length) * 100);
    const passed = score >= 80;

    const attempt = await prisma.quizAttempt.create({
      data: { userId, quizId: quiz.id, answers: Object.values(answers), score, passed },
    });

    res.json({ attemptId: attempt.id, score, passed, correct, total: quiz.questions.length, results });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to submit quiz' }); }
});

// GET /api/quiz/:quizId/attempts — user's past attempts
router.get('/:quizId/attempts', authenticate, async (req: Request, res: Response) => {
  try {
    const attempts = await prisma.quizAttempt.findMany({
      where: { userId: req.user!.userId, quizId: req.params.quizId },
      orderBy: { createdAt: 'desc' },
      select: { id: true, score: true, passed: true, createdAt: true },
    });
    res.json(attempts);
  } catch { res.status(500).json({ error: 'Failed to fetch attempts' }); }
});

export default router;
