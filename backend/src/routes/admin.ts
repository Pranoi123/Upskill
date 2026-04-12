import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';
import { requireAdmin } from '../middleware/rbac';
import validator from 'validator';

const router = Router();
router.use(authenticate, requireAdmin);

// ── Analytics (legacy) ───────────────────────────────────────────────────────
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

// ── Stats (new) ───────────────────────────────────────────────────────────────
router.get('/stats', async (_req: Request, res: Response) => {
  try {
    const [totalUsers, totalCourses, totalEnrollments, totalCertificates] = await Promise.all([
      prisma.user.count(),
      prisma.course.count({ where: { isPublished: true } }),
      prisma.enrollment.count(),
      prisma.certificate.count(),
    ]);

    // Goal distribution via skillTags
    const users = await prisma.user.findMany({ select: { skillTags: true } });
    const goalDistribution: Record<string, number> = { AIML: 0, CLOUD: 0, CYBERSEC: 0, DATA_ANALYTICS: 0 };
    const goalKeywords: Record<string, string[]> = {
      AIML: ['aiml', 'ai', 'ml', 'machine learning', 'artificial intelligence'],
      CLOUD: ['cloud', 'aws', 'azure', 'gcp', 'devops'],
      CYBERSEC: ['cybersec', 'security', 'cyber', 'hacking'],
      DATA_ANALYTICS: ['data', 'analytics', 'data analytics', 'bi', 'sql'],
    };
    users.forEach(u => {
      u.skillTags.forEach(tag => {
        const lower = tag.toLowerCase();
        for (const [goal, keys] of Object.entries(goalKeywords)) {
          if (keys.some(k => lower.includes(k))) {
            goalDistribution[goal]++;
          }
        }
      });
    });

    // Weekly activity (enrollments per day for last 7 days as proxy)
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
    const recentEnrollments = await prisma.enrollment.findMany({
      where: { enrolledAt: { gte: sevenDaysAgo } },
      select: { enrolledAt: true },
    });
    const weeklyActivity: number[] = Array(7).fill(0);
    recentEnrollments.forEach(e => {
      const dayDiff = Math.floor((Date.now() - new Date(e.enrolledAt).getTime()) / 86400000);
      if (dayDiff >= 0 && dayDiff < 7) weeklyActivity[6 - dayDiff]++;
    });

    res.json({ totalUsers, totalCourses, totalEnrollments, totalCertificates, goalDistribution, weeklyActivity });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to fetch stats' }); }
});

// ── Recent Enrollments ────────────────────────────────────────────────────────
router.get('/recent-enrollments', async (_req: Request, res: Response) => {
  try {
    const enrollments = await prisma.enrollment.findMany({
      orderBy: { enrolledAt: 'desc' },
      take: 10,
      include: {
        user: { select: { name: true, email: true } },
        course: { select: { title: true, sessions: { select: { id: true } } } },
        sessionProgress: { select: { completed: true } },
      },
    });

    const result = enrollments.map(e => {
      const totalSessions = e.course.sessions.length;
      const completedSessions = e.sessionProgress.filter(sp => sp.completed).length;
      const progress = totalSessions > 0 ? Math.round((completedSessions / totalSessions) * 100) : 0;
      return {
        studentName: e.user.name,
        studentEmail: e.user.email,
        courseTitle: e.course.title,
        enrolledAt: e.enrolledAt,
        progress,
      };
    });

    res.json(result);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to fetch recent enrollments' }); }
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

router.patch('/skills/:id', async (req: Request, res: Response) => {
  try {
    const { name, description, icon, color } = req.body;
    const skill = await prisma.skill.update({
      where: { id: req.params.id },
      data: {
        ...(name && { name: validator.escape(name.trim()) }),
        ...(description !== undefined && { description }),
        ...(icon !== undefined && { icon }),
        ...(color !== undefined && { color }),
      },
    });
    res.json(skill);
  } catch { res.status(500).json({ error: 'Failed to update skill' }); }
});

router.delete('/skills/:id', async (req: Request, res: Response) => {
  try {
    const courseCount = await prisma.course.count({ where: { skillId: req.params.id } });
    if (courseCount > 0) return res.status(400).json({ error: 'Cannot delete skill with linked courses' }) as any;
    await prisma.skill.delete({ where: { id: req.params.id } });
    res.json({ message: 'Deleted' });
  } catch { res.status(500).json({ error: 'Failed to delete skill' }); }
});

// ── Courses CRUD ──────────────────────────────────────────────────────────────
router.get('/courses', async (_req, res) => {
  const courses = await prisma.course.findMany({
    include: { skill: { select: { name: true, color: true, icon: true } }, _count: { select: { sessions: true, enrollments: true } } },
    orderBy: { createdAt: 'desc' },
  });
  res.json(courses);
});

router.post('/courses', async (req: Request, res: Response) => {
  try {
    const { title, description, skillId, thumbnail, difficulty, duration, isPublished } = req.body;
    if (!title || !skillId) return res.status(400).json({ error: 'Title and skillId required' }) as any;
    const course = await prisma.course.create({ data: { title: validator.escape(title.trim()), description, skillId, thumbnail, difficulty, duration: duration ?? 60, isPublished: isPublished ?? false } });
    res.status(201).json(course);
  } catch { res.status(500).json({ error: 'Failed to create course' }); }
});

router.put('/courses/:id', async (req: Request, res: Response) => {
  try {
    const { title, description, skillId, difficulty, duration, isPublished, thumbnail } = req.body;
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: { ...(title && { title: validator.escape(title.trim()) }), description, skillId, difficulty, duration, isPublished, thumbnail },
    });
    res.json(course);
  } catch { res.status(500).json({ error: 'Failed to update course' }); }
});

router.patch('/courses/:id', async (req: Request, res: Response) => {
  try {
    const { title, description, skillId, difficulty, duration, isPublished, thumbnail } = req.body;
    const course = await prisma.course.update({
      where: { id: req.params.id },
      data: {
        ...(title !== undefined && { title: validator.escape(title.trim()) }),
        ...(description !== undefined && { description }),
        ...(skillId !== undefined && { skillId }),
        ...(difficulty !== undefined && { difficulty }),
        ...(duration !== undefined && { duration }),
        ...(isPublished !== undefined && { isPublished }),
        ...(thumbnail !== undefined && { thumbnail }),
      },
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
  const sessions = await prisma.session.findMany({ where: { courseId: req.params.courseId }, orderBy: { order: 'asc' }, include: { quiz: { select: { id: true, questions: true } } } });
  res.json(sessions);
});

router.post('/sessions', async (req: Request, res: Response) => {
  try {
    const { courseId, title, order, youtubeUrl, content } = req.body;
    if (!courseId || !title) return res.status(400).json({ error: 'courseId and title required' }) as any;
    const session = await prisma.session.create({
      data: { courseId, title, content: content ?? [], order: order ?? 1, youtubeUrl },
    });
    res.status(201).json(session);
  } catch { res.status(500).json({ error: 'Failed to create session' }); }
});

// Legacy nested route
router.post('/courses/:courseId/sessions', async (req: Request, res: Response) => {
  try {
    const { title, content, order, youtubeUrl } = req.body;
    const session = await prisma.session.create({ data: { courseId: req.params.courseId, title, content: content ?? [], order: order ?? 1, youtubeUrl } });
    res.status(201).json(session);
  } catch { res.status(500).json({ error: 'Failed to create session' }); }
});

router.put('/sessions/:id', async (req: Request, res: Response) => {
  try {
    const session = await prisma.session.update({ where: { id: req.params.id }, data: req.body });
    res.json(session);
  } catch { res.status(500).json({ error: 'Failed to update session' }); }
});

router.patch('/sessions/:id', async (req: Request, res: Response) => {
  try {
    const { title, order, youtubeUrl, content } = req.body;
    const session = await prisma.session.update({
      where: { id: req.params.id },
      data: {
        ...(title !== undefined && { title }),
        ...(order !== undefined && { order }),
        ...(youtubeUrl !== undefined && { youtubeUrl }),
        ...(content !== undefined && { content }),
      },
    });
    res.json(session);
  } catch { res.status(500).json({ error: 'Failed to update session' }); }
});

router.patch('/sessions/:id/reorder', async (req: Request, res: Response) => {
  try {
    const { order } = req.body;
    const session = await prisma.session.update({ where: { id: req.params.id }, data: { order } });
    res.json(session);
  } catch { res.status(500).json({ error: 'Failed to reorder session' }); }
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

// New flat routes for quiz questions
router.post('/quiz-questions', async (req: Request, res: Response) => {
  try {
    const { sessionId, text, options, correctIndex, explanation } = req.body;
    if (!sessionId || !text || !options || correctIndex === undefined) {
      return res.status(400).json({ error: 'sessionId, text, options, correctIndex required' }) as any;
    }
    // Upsert quiz for session
    const quiz = await prisma.quiz.upsert({
      where: { sessionId },
      update: {},
      create: { sessionId },
    });
    const q = await prisma.question.create({ data: { quizId: quiz.id, text, options, correctIndex, explanation } });
    res.status(201).json(q);
  } catch { res.status(500).json({ error: 'Failed to create quiz question' }); }
});

router.patch('/quiz-questions/:id', async (req: Request, res: Response) => {
  try {
    const { text, options, correctIndex, explanation } = req.body;
    const q = await prisma.question.update({
      where: { id: req.params.id },
      data: {
        ...(text !== undefined && { text }),
        ...(options !== undefined && { options }),
        ...(correctIndex !== undefined && { correctIndex }),
        ...(explanation !== undefined && { explanation }),
      },
    });
    res.json(q);
  } catch { res.status(500).json({ error: 'Failed to update quiz question' }); }
});

router.delete('/quiz-questions/:id', async (req: Request, res: Response) => {
  try { await prisma.question.delete({ where: { id: req.params.id } }); res.json({ message: 'Deleted' }); }
  catch { res.status(500).json({ error: 'Failed to delete quiz question' }); }
});

router.delete('/questions/:id', async (req: Request, res: Response) => {
  try { await prisma.question.delete({ where: { id: req.params.id } }); res.json({ message: 'Deleted' }); }
  catch { res.status(500).json({ error: 'Failed to delete question' }); }
});

// ── Exam Questions ────────────────────────────────────────────────────────────
router.get('/exam-questions/:courseId', async (req: Request, res: Response) => {
  try {
    const questions = await prisma.examQuestion.findMany({ where: { courseId: req.params.courseId } });
    res.json(questions);
  } catch { res.status(500).json({ error: 'Failed to fetch exam questions' }); }
});

router.post('/exam-questions', async (req: Request, res: Response) => {
  try {
    const { courseId, text, options, correctIndex, explanation } = req.body;
    if (!courseId || !text || !options || correctIndex === undefined) {
      return res.status(400).json({ error: 'courseId, text, options, correctIndex required' }) as any;
    }
    const q = await prisma.examQuestion.create({ data: { courseId, text, options, correctIndex, explanation } });
    res.status(201).json(q);
  } catch { res.status(500).json({ error: 'Failed to create exam question' }); }
});

router.patch('/exam-questions/:id', async (req: Request, res: Response) => {
  try {
    const { text, options, correctIndex, explanation } = req.body;
    const q = await prisma.examQuestion.update({
      where: { id: req.params.id },
      data: {
        ...(text !== undefined && { text }),
        ...(options !== undefined && { options }),
        ...(correctIndex !== undefined && { correctIndex }),
        ...(explanation !== undefined && { explanation }),
      },
    });
    res.json(q);
  } catch { res.status(500).json({ error: 'Failed to update exam question' }); }
});

router.delete('/exam-questions/:id', async (req: Request, res: Response) => {
  try { await prisma.examQuestion.delete({ where: { id: req.params.id } }); res.json({ message: 'Deleted' }); }
  catch { res.status(500).json({ error: 'Failed to delete exam question' }); }
});

router.post('/exam-questions/bulk', async (req: Request, res: Response) => {
  try {
    const { courseId, questions } = req.body as { courseId: string; questions: { text: string; options: string[]; correctIndex: number; explanation?: string }[] };
    if (!courseId || !Array.isArray(questions)) return res.status(400).json({ error: 'courseId and questions array required' }) as any;
    const created = await prisma.$transaction(
      questions.map(q => prisma.examQuestion.create({ data: { courseId, text: q.text, options: q.options, correctIndex: q.correctIndex, explanation: q.explanation } }))
    );
    res.status(201).json(created);
  } catch { res.status(500).json({ error: 'Failed to bulk import exam questions' }); }
});

// ── Users ─────────────────────────────────────────────────────────────────────
router.get('/users', async (req: Request, res: Response) => {
  try {
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;
    const search = (req.query.search as string) || '';
    const role = (req.query.role as string) || '';
    const sort = (req.query.sort as string) || 'newest';

    const where: Record<string, unknown> = {};
    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { email: { contains: search, mode: 'insensitive' } },
      ];
    }
    if (role && ['STUDENT', 'ADMIN', 'GUEST'].includes(role)) {
      where.role = role;
    }

    const orderBy: Record<string, string> = sort === 'oldest' ? { createdAt: 'asc' } : sort === 'name' ? { name: 'asc' } : { createdAt: 'desc' };

    const [users, total] = await Promise.all([
      prisma.user.findMany({
        where,
        orderBy,
        skip: (page - 1) * limit,
        take: limit,
        select: {
          id: true, name: true, email: true, role: true, skillTags: true,
          createdAt: true, avatar: true,
          _count: { select: { enrollments: true, certificates: true } },
          streak: { select: { currentStreak: true } },
        },
      }),
      prisma.user.count({ where }),
    ]);

    res.json({ users, total, page, totalPages: Math.ceil(total / limit) });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to fetch users' }); }
});

router.get('/users/:id', async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.params.id },
      include: {
        streak: true,
        enrollments: {
          include: {
            course: { select: { id: true, title: true, sessions: { select: { id: true } } } },
            sessionProgress: { select: { completed: true } },
          },
        },
        certificates: { include: { course: { select: { title: true } } } },
        examAttempts: { include: { course: { select: { title: true } } } },
        quizAttempts: { include: { quiz: { include: { session: { select: { title: true } } } } } },
      },
    });
    if (!user) return res.status(404).json({ error: 'User not found' }) as any;
    res.json(user);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to fetch user' }); }
});

router.patch('/users/:id/role', async (req: Request, res: Response) => {
  try {
    const { role } = req.body;
    if (!['STUDENT', 'ADMIN', 'GUEST'].includes(role)) return res.status(400).json({ error: 'Invalid role' }) as any;
    const user = await prisma.user.update({ where: { id: req.params.id }, data: { role } });
    res.json(user);
  } catch { res.status(500).json({ error: 'Failed to update role' }); }
});

router.delete('/users/:id', async (req: Request, res: Response) => {
  try { await prisma.user.delete({ where: { id: req.params.id } }); res.json({ message: 'Deleted' }); }
  catch { res.status(500).json({ error: 'Failed to delete user' }); }
});

// ── Certificates ──────────────────────────────────────────────────────────────
router.get('/certificates', async (req: Request, res: Response) => {
  try {
    const search = (req.query.search as string) || '';
    const from = req.query.from as string;
    const to = req.query.to as string;

    const where: Record<string, unknown> = {};
    if (search) {
      where.OR = [
        { user: { name: { contains: search, mode: 'insensitive' } } },
        { course: { title: { contains: search, mode: 'insensitive' } } },
      ];
    }
    if (from || to) {
      where.issuedAt = {
        ...(from && { gte: new Date(from) }),
        ...(to && { lte: new Date(to) }),
      };
    }

    const certificates = await prisma.certificate.findMany({
      where,
      orderBy: { issuedAt: 'desc' },
      include: {
        user: { select: { name: true, email: true } },
        course: { select: { title: true } },
      },
    });
    res.json(certificates);
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to fetch certificates' }); }
});

router.delete('/certificates/:id', async (req: Request, res: Response) => {
  try { await prisma.certificate.delete({ where: { id: req.params.id } }); res.json({ message: 'Revoked' }); }
  catch { res.status(500).json({ error: 'Failed to revoke certificate' }); }
});

// ── Danger Zone ───────────────────────────────────────────────────────────────
router.delete('/reset-progress', async (_req: Request, res: Response) => {
  try {
    await prisma.$transaction([
      prisma.sessionProgress.deleteMany({}),
      prisma.quizAttempt.deleteMany({}),
      prisma.examAttempt.deleteMany({}),
      prisma.certificate.deleteMany({}),
      prisma.enrollment.deleteMany({}),
    ]);
    res.json({ message: 'All user progress reset' });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to reset progress' }); }
});

router.post('/unpublish-all', async (_req: Request, res: Response) => {
  try {
    await prisma.course.updateMany({ data: { isPublished: false } });
    res.json({ message: 'All courses unpublished' });
  } catch { res.status(500).json({ error: 'Failed to unpublish courses' }); }
});

export default router;
