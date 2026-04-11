import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';
import { checkAndAwardBadges } from './auth';
import { certificateQueue } from '../lib/queue';
import { generateCertificatePDF } from '../lib/pdf';
import { v4 as uuidv4 } from 'uuid';

const router = Router();
const EXAM_DURATION_SECONDS = 30 * 60; // 30 minutes

// POST /api/exam/:courseId/start
router.post('/:courseId/start', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const courseId = req.params.courseId;

    // Must be enrolled and have completed all sessions
    const enrollment = await prisma.enrollment.findUnique({
      where: { userId_courseId: { userId, courseId } },
      include: { sessionProgress: true },
    });
    if (!enrollment) return res.status(403).json({ error: 'Enroll in the course first' }) as any;

    const totalSessions = await prisma.session.count({ where: { courseId } });
    const completedSessions = enrollment.sessionProgress.filter(p => p.completed).length;
    if (completedSessions < totalSessions) return res.status(403).json({ error: 'Complete all sessions first' }) as any;

    // One attempt per course
    const existing = await prisma.examAttempt.findUnique({ where: { userId_courseId: { userId, courseId } } });
    if (existing?.passed) return res.status(409).json({ error: 'Already passed this exam' }) as any;

    const attempt = existing ?? await prisma.examAttempt.create({ data: { userId, courseId } });

    const questions = await prisma.examQuestion.findMany({
      where: { courseId },
      select: { id: true, text: true, options: true },
    });

    const timeRemaining = EXAM_DURATION_SECONDS - Math.floor((Date.now() - new Date(attempt.startedAt).getTime()) / 1000);
    res.json({ attemptId: attempt.id, questions, durationSeconds: EXAM_DURATION_SECONDS, timeRemaining: Math.max(0, timeRemaining), startedAt: attempt.startedAt });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to start exam' }); }
});

// POST /api/exam/:courseId/submit
router.post('/:courseId/submit', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const courseId = req.params.courseId;
    const { answers, autoSubmitted = false } = req.body;

    const attempt = await prisma.examAttempt.findUnique({ where: { userId_courseId: { userId, courseId } } });
    if (!attempt) return res.status(404).json({ error: 'No active exam found' }) as any;
    if (attempt.submittedAt) return res.status(409).json({ error: 'Exam already submitted' }) as any;

    // Server-side time validation
    const elapsed = (Date.now() - new Date(attempt.startedAt).getTime()) / 1000;
    if (elapsed > EXAM_DURATION_SECONDS + 30) {
      // Grace of 30 seconds for network latency
      return res.status(400).json({ error: 'Exam time has expired' }) as any;
    }

    const questions = await prisma.examQuestion.findMany({ where: { courseId } });
    let correct = 0;
    const results = questions.map(q => {
      const selected = answers?.[q.id];
      const isCorrect = selected === q.correctIndex;
      if (isCorrect) correct++;
      return { questionId: q.id, selected, correct: isCorrect, explanation: q.explanation };
    });

    const score = questions.length > 0 ? Math.round((correct / questions.length) * 100) : 0;
    const passed = score >= 80;

    const updated = await prisma.examAttempt.update({
      where: { id: attempt.id },
      data: { submittedAt: new Date(), answers, score, passed, autoSubmitted },
    });

    // If passed → queue certificate generation
    if (passed) {
      await checkAndAwardBadges(userId);
      const course = await prisma.course.findUnique({ where: { id: courseId } });
      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (course && user) {
        const certId = uuidv4();
        certificateQueue.add(async () => {
          const filePath = await generateCertificatePDF({
            studentName: user.name,
            courseName: course.title,
            completionDate: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
            certId,
          });
          await prisma.certificate.upsert({
            where: { userId_courseId: { userId, courseId } },
            update: { certId, filePath, issuedAt: new Date() },
            create: { userId, courseId, certId, filePath },
          });
        });
      }
    }

    // Build correctAnswers map for frontend per-question breakdown
    const correctAnswers: Record<string, number> = {};
    questions.forEach(q => { correctAnswers[q.id] = q.correctIndex; });

    res.json({ score, passed, correct, total: questions.length, results, autoSubmitted, correctAnswers });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to submit exam' }); }
});

// POST /api/exam/:courseId/flag — log tab switch
router.post('/:courseId/flag', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const attempt = await prisma.examAttempt.findUnique({ where: { userId_courseId: { userId, courseId: req.params.courseId } } });
    if (!attempt) return res.status(404).json({ error: 'No exam in progress' }) as any;
    await prisma.examAttempt.update({ where: { id: attempt.id }, data: { tabSwitches: { increment: 1 } } });
    res.json({ tabSwitches: attempt.tabSwitches + 1 });
  } catch { res.status(500).json({ error: 'Failed to log flag' }); }
});

export default router;
