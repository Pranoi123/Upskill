import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

// GET /api/courses — list published courses
router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const courses = await prisma.course.findMany({
      where: { isPublished: true },
      include: { skill: { select: { id: true, name: true, icon: true, color: true } }, _count: { select: { sessions: true } } },
      orderBy: { createdAt: 'asc' },
    });
    res.json(courses);
  } catch { res.status(500).json({ error: 'Failed to fetch courses' }); }
});

// GET /api/courses/:id — course detail + enrollment status
router.get('/:id', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const course = await prisma.course.findUnique({
      where: { id: req.params.id },
      include: {
        skill: true,
        sessions: { orderBy: { order: 'asc' }, select: { id: true, title: true, order: true } },
        _count: { select: { sessions: true, enrollments: true } },
      },
    });
    if (!course) return res.status(404).json({ error: 'Course not found' }) as any;
    if (!course.isPublished) return res.status(403).json({ error: 'Course not available' }) as any;

    // Verify skill is not locked
    const skill = await prisma.skill.findUnique({ where: { id: course.skillId }, include: { prerequisites: true } });
    if (skill?.prerequisites.length) {
      const userProgress = await prisma.userSkillProgress.findMany({ where: { userId, skillId: { in: skill.prerequisites.map(p => p.prereqId) } } });
      const allDone = skill.prerequisites.every(p => userProgress.find(up => up.skillId === p.prereqId)?.completed);
      if (!allDone) return res.status(403).json({ error: 'Complete prerequisite skills first' }) as any;
    }

    const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId: req.params.id } }, include: { sessionProgress: true } });
    res.json({ ...course, enrollment });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to fetch course' }); }
});

// POST /api/courses/:id/enroll
router.post('/:id/enroll', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const courseId = req.params.id;
    const course = await prisma.course.findUnique({ where: { id: courseId }, include: { skill: { include: { prerequisites: true } } } });
    if (!course || !course.isPublished) return res.status(404).json({ error: 'Course not found' }) as any;

    const prereqs = course.skill?.prerequisites ?? [];
    if (prereqs.length) {
      const userProgress = await prisma.userSkillProgress.findMany({
        where: { userId, skillId: { in: prereqs.map(p => p.prereqId) } },
      });
      const allDone = prereqs.every(p => userProgress.find(up => up.skillId === p.prereqId)?.completed);
      if (!allDone) return res.status(403).json({ error: 'Complete prerequisite skills first' }) as any;
    }

    const existing = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
    if (existing) return res.json(existing) as any;
    const enrollment = await prisma.enrollment.create({ data: { userId, courseId } });
    res.status(201).json(enrollment);
  } catch { res.status(500).json({ error: 'Failed to enroll' }); }
});

// GET /api/courses/:id/sessions/:sessionId
router.get('/:id/sessions/:sessionId', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { id: courseId, sessionId } = req.params;

    // Must be enrolled
    const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
    if (!enrollment) return res.status(403).json({ error: 'Enroll in the course first' }) as any;

    const session = await prisma.session.findFirst({
      where: { id: sessionId, courseId },
      select: {
        id: true, title: true, order: true, content: true, youtubeUrl: true,
        quiz: { select: { id: true } },
        progress: { where: { enrollmentId: enrollment.id } },
      },
    });
    if (!session) return res.status(404).json({ error: 'Session not found' }) as any;

    const previousSessions = await prisma.session.findMany({
      where: { courseId, order: { lt: session.order } },
      orderBy: { order: 'asc' },
      select: { id: true },
    });
    if (previousSessions.length > 0) {
      const prevProgress = await prisma.sessionProgress.findMany({
        where: { enrollmentId: enrollment.id, sessionId: { in: previousSessions.map(s => s.id) }, completed: true },
        select: { sessionId: true },
      });
      if (prevProgress.length < previousSessions.length) {
        return res.status(403).json({ error: 'Complete previous sessions first' }) as any;
      }
    }

    let quizPassed = true;
    if (session.quiz?.id) {
      const passAttempt = await prisma.quizAttempt.findFirst({
        where: { userId, quizId: session.quiz.id, passed: true },
        select: { id: true },
      });
      quizPassed = !!passAttempt;
    }

    res.json({ ...session, quizPassed });
  } catch { res.status(500).json({ error: 'Failed to fetch session' }); }
});

// POST /api/courses/:id/sessions/:sessionId/complete
router.post('/:id/sessions/:sessionId/complete', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const { id: courseId, sessionId } = req.params;
    const enrollment = await prisma.enrollment.findUnique({ where: { userId_courseId: { userId, courseId } } });
    if (!enrollment) return res.status(403).json({ error: 'Not enrolled' }) as any;

    const session = await prisma.session.findFirst({
      where: { id: sessionId, courseId },
      include: { quiz: { select: { id: true } } },
    });
    if (!session) return res.status(404).json({ error: 'Session not found' }) as any;

    const previousSessions = await prisma.session.findMany({
      where: { courseId, order: { lt: session.order } },
      orderBy: { order: 'asc' },
      select: { id: true },
    });
    if (previousSessions.length > 0) {
      const prevProgress = await prisma.sessionProgress.findMany({
        where: { enrollmentId: enrollment.id, sessionId: { in: previousSessions.map(s => s.id) }, completed: true },
        select: { sessionId: true },
      });
      if (prevProgress.length < previousSessions.length) {
        return res.status(403).json({ error: 'Complete previous sessions first' }) as any;
      }
    }

    if (session.quiz?.id) {
      const passAttempt = await prisma.quizAttempt.findFirst({
        where: { userId, quizId: session.quiz.id, passed: true },
        select: { id: true },
      });
      if (!passAttempt) return res.status(403).json({ error: 'Pass the session quiz (80%+) first' }) as any;
    }

    await prisma.sessionProgress.upsert({
      where: { enrollmentId_sessionId: { enrollmentId: enrollment.id, sessionId } },
      update: { completed: true, completedAt: new Date() },
      create: { enrollmentId: enrollment.id, sessionId, completed: true, completedAt: new Date() },
    });

    // Check if all sessions completed → complete enrollment → award badge
    const totalSessions = await prisma.session.count({ where: { courseId } });
    const completedSessions = await prisma.sessionProgress.count({ where: { enrollmentId: enrollment.id, completed: true } });
    if (completedSessions >= totalSessions) {
      await prisma.enrollment.update({ where: { id: enrollment.id }, data: { completedAt: new Date() } });
      // Mark skill as completed
      const course = await prisma.course.findUnique({ where: { id: courseId } });
      if (course) {
        await prisma.userSkillProgress.upsert({
          where: { userId_skillId: { userId, skillId: course.skillId } },
          update: { completed: true, completedAt: new Date() },
          create: { userId, skillId: course.skillId, completed: true, completedAt: new Date() },
        });
      }
    }
    res.json({ completed: true, totalSessions, completedSessions: Math.min(completedSessions, totalSessions) });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to mark complete' }); }
});

export default router;
