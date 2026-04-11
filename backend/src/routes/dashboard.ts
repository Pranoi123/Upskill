import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const user = await prisma.user.findUnique({ where: { id: userId }, select: { skillTags: true } });

    const [enrollments, badges, certificates, streakData] = await Promise.all([
      prisma.enrollment.findMany({
        where: { userId },
        include: {
          course: { include: { sessions: { select: { id: true } }, skill: { select: { name: true, icon: true } } } },
          sessionProgress: { where: { completed: true } },
        },
      }),
      prisma.userBadge.findMany({ where: { userId }, include: { badge: true }, orderBy: { earnedAt: 'desc' } }),
      prisma.certificate.findMany({ where: { userId }, include: { course: { select: { title: true } } }, orderBy: { issuedAt: 'desc' } }),
      prisma.loginStreak.findUnique({ where: { userId } }),
    ]);

    // Compute progress
    const coursesWithProgress = enrollments.map(e => ({
      courseId: e.courseId,
      courseTitle: e.course.title,
      courseSkill: e.course.skill,
      totalSessions: e.course.sessions.length,
      completedSessions: e.sessionProgress.length,
      progress: e.course.sessions.length > 0 ? Math.round((e.sessionProgress.length / e.course.sessions.length) * 100) : 0,
      completedAt: e.completedAt,
      enrolledAt: e.enrolledAt,
    }));

    // Recommend: prefer skill-tag matches, fall back to all published non-enrolled courses
    const enrolledCourseIds = enrollments.map(e => e.courseId);
    const hasSkillTags = (user?.skillTags ?? []).length > 0;
    const recommended = await prisma.course.findMany({
      where: {
        isPublished: true,
        id: { notIn: enrolledCourseIds },
        ...(hasSkillTags ? { skill: { name: { in: user!.skillTags } } } : {}),
      },
      include: { skill: { select: { name: true, icon: true, color: true } } },
      take: 6,
    });

    res.json({
      courses: coursesWithProgress,
      badges: badges.map(ub => ub.badge),
      certificates,
      recommended,
      streak: streakData,
    });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to load dashboard' }); }
});

export default router;
