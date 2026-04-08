import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const skills = await prisma.skill.findMany({ include: { prerequisites: true, dependents: true, courses: { select: { id: true, isPublished: true } } } });
    const userProgress = await prisma.userSkillProgress.findMany({ where: { userId }, select: { skillId: true, completed: true } });
    const progressMap = new Map(userProgress.map(p => [p.skillId, p.completed]));

    const nodes = skills.map(skill => {
      const prereqIds = skill.prerequisites.map(p => p.prereqId);
      const allPrereqsDone = prereqIds.every(id => progressMap.get(id) === true);
      return {
        id: skill.id, name: skill.name, description: skill.description,
        icon: skill.icon, color: skill.color,
        completed: progressMap.get(skill.id) ?? false,
        locked: prereqIds.length > 0 && !allPrereqsDone,
        prereqIds,
        courseIds: skill.courses.filter(c => c.isPublished).map(c => c.id),
      };
    });

    const edges = skills.flatMap(skill =>
      skill.prerequisites.map(p => ({ source: p.prereqId, target: skill.id }))
    );

    res.json({ nodes, edges });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Failed to load roadmap' }); }
});

export default router;
