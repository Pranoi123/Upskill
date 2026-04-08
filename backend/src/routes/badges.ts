import { Router, Request, Response } from 'express';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/', authenticate, async (req: Request, res: Response) => {
  try {
    const userId = req.user!.userId;
    const [allBadges, userBadges, streak] = await Promise.all([
      prisma.badge.findMany(),
      prisma.userBadge.findMany({ where: { userId }, include: { badge: true } }),
      prisma.loginStreak.findUnique({ where: { userId } }),
    ]);
    res.json({ badges: allBadges, earned: userBadges, streak });
  } catch { res.status(500).json({ error: 'Failed to fetch badges' }); }
});

export default router;
