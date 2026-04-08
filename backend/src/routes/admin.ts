import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';
import { requireAdmin } from '../middleware/rbac';
import validator from 'validator';

const router = Router();
router.use(authenticate, requireAdmin);

// ── Analytics ────────────────────────────────────────────────────────────────
router.get('/analytics', async (_req: Request, res: Response) => {
  try {
    const [totalUsers, totalCourses, totalEnrollments, passedExams] = await Promise.all([
      prisma.user.count({ where: { role: 'STUDENT' } }),
      prisma.course.count({ where: { isPublished: true } }),
      prisma.enrollment.count(),
      prisma.examAttempt.count({ where: { passed: true } }),
    ]);

    const completions = await prisma.enrollment.groupBy({
      by: ['courseId'], _count: { _all: true },
      where: { completedAt: { not: null } },
    });
    const courseCompletionData = await Promise.all(completions.map(async c => {
      const course = await prisma.course.findUnique({ where: { id: c.courseId }, select: { title: true } });
      const total = await prisma.enrollment.count({ where: { courseId: c.courseId } });
      return { courseTitle: course?.title ?? 'Unknown', completed: c._count._all, total, rate: total > 0 ? Math.round((c._count._all / total) * 100) : 0 };
    }));

    const recentUsers = await prisma.user.findMany({
      where: { role: 'STUDENT' }, orderBy: { createdAt: 'desc' },
      take: 10, select: { id: true, name: true, email: true, createdAt: true, skillTags: true },
    });

    res.json({ totalUsers, totalCourses, totalEnrollments, passedExams, courseCompletionData, recentUsers });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to fetch analytics' }); }
});

// ── Skills CRUD ──────────────────────────────────────────────────────────────
router.get('/skills', async (_req, res) => {
  const skills = await prisma.skill.findMany({ include: { prerequisites: true, _count: { select: { courses: true } } } });
  res.json(skills);
});

router.post('/skills', async (req: Request, res: Response) => {
  try {
    const { name, description, icon, color, prereqIds = [] } = req.body;
    if (!name) return res.status(400).json({ error: 'Name required' }) as any;
    const skill = await prisma.skill.create({
      data: {
        name: validator.escape(name.trim()), description, icon, color,
        prerequisites: { create: prereqIds.map((id: string) => ({ prereqId: id })) },
      },
    });
    res.status(201).json(skill);
  } catch { res.status(500).json({ error: 'Failed to create skill' }); }
});

// ── Courses CRUD ──────────────────────────────────────────────────────────────
router.get('/courses', async (_req, res) => {
  const courses = await prisma.course.findMany({
    include: { skill: { select: { name: true } }, _count: { select: { sessions: true, enrollments: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(courses);
});

router.post('/courses', async (req: Request, res: Response) => {
  try {
    const { title, description, skillId, difficulty, duration, isPublished } = req.body;
    if (!title || !skillId) return res.status(400).json({ error: 'Title and skillId required' }) as any;
    const course = await prisma.course.create({ data: { title: validator.escape(title.trim()), description, skillId, difficulty, duration: duration ?? 60, isPublished: isPublished ?? false } });
    res.status(201).json(course);
  } catch { res.status(500).json({ error: 'Failed to create course' }); }
});

router.put('/courses/:id', async (req: Request, res: Response) => {
  try {
    const { title, description, skillId, difficulty, duration, isPublished } = req.body;
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: { ...(title && { title: validator.escape(title.trim()) }), description, skillId, difficulty, duration, isPublished },
    });
    res.json(course);
  } catch { res.status(500).json({ error: 'Failed to update course' }); }
});

router.delete('/courses/:id', async (req: Request, res: Response) => {
  try { await prisma.course.delete({ where: { id: req.params.id } }); res.json({ message: 'Deleted' }); }
  catch { res.status(500).json({ error: 'Failed to delete course' }); }
});

// ── Sessions CRUD ─────────────────────────────────────────────────────────────
router.get('/courses/:courseId/sessions', async (req: Request, res: Response) => {
  const sessions = await prisma.session.findMany({ where: { courseId: req.params.courseId }, orderBy: { order: 'asc' }, include: { quiz: { select: { id: true } } } });
  res.json(sessions);
});

router.post('/courses/:courseId/sessions', async (req: Request, res: Response) => {
  try {
    const { title, content, order } = req.body;
    const session = await prisma.session.create({ data: { courseId: req.params.courseId, title, content, order: order ?? 1 } });
    res.status(201).json(session);
  } catch { res.status(500).json({ error: 'Failed to create session' }); }
});

router.put('/sessions/:id', async (req: Request, res: Response) => {
  try {
    const session = await prisma.session.update({ where: { id: req.params.id }, data: req.body });
    res.json(session);
  } catch { res.status(500).json({ error: 'Failed to update session' }); }
});

router.delete('/sessions/:id', async (req: Request, res: Response) => {
  try { await prisma.session.delete({ where: { id: req.params.id } }); res.json({ message: 'Deleted' }); }
  catch { res.status(500).json({ error: 'Failed to delete session' }); }
});

// ── Quiz/Question CRUD ────────────────────────────────────────────────────────
router.post('/sessions/:sessionId/quiz', async (req: Request, res: Response) => {
  try {
    const quiz = await prisma.quiz.upsert({ where: { sessionId: req.params.sessionId }, update: {}, create: { sessionId: req.params.sessionId } });
    res.status(201).json(quiz);
  } catch { res.status(500).json({ error: 'Failed to create quiz' }); }
});

router.post('/quiz/:quizId/questions', async (req: Request, res: Response) => {
  try {
    const { text, options, correctIndex, explanation } = req.body;
    const q = await prisma.question.create({ data: { quizId: req.params.quizId, text, options, correctIndex, explanation } });
    res.status(201).json(q);
  } catch { res.status(500).json({ error: 'Failed to create question' }); }
});

router.delete('/questions/:id', async (req: Request, res: Response) => {
  try { await prisma.question.delete({ where: { id: req.params.id } }); res.json({ message: 'Deleted' }); }
  catch { res.status(500).json({ error: 'Failed to delete question' }); }
});

// ── Users ─────────────────────────────────────────────────────────────────────
router.get('/users', async (_req, res) => {
  const users = await prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, skillTags: true, createdAt: true },
    orderBy: { createdAt: 'desc' },
  });
  res.json(users);
});

export default router;
