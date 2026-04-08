import { Router, Request, Response } from 'express';
import bcrypt from 'bcryptjs';
import validator from 'validator';
import prisma from '../lib/prisma';
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from '../lib/jwt';
import { authenticate } from '../middleware/auth';

const router = Router();

// ─── Helpers ────────────────────────────────────────────────────────────────
async function updateLoginStreak(userId: string) {
  try {
    const streak = await prisma.loginStreak.findUnique({ where: { userId } });
    const now = new Date();
    if (!streak) { await prisma.loginStreak.create({ data: { userId } }); return; }
    const daysDiff = Math.floor((now.getTime() - new Date(streak.lastLoginDate).getTime()) / 86400000);
    if (daysDiff === 0) return;
    const newStreak = daysDiff === 1 ? streak.currentStreak + 1 : 1;
    await prisma.loginStreak.update({
      where: { userId },
      data: { currentStreak: newStreak, longestStreak: Math.max(newStreak, streak.longestStreak), lastLoginDate: now },
    });
  } catch {}
}

async function checkAndAwardBadges(userId: string) {
  try {
    const streak = await prisma.loginStreak.findUnique({ where: { userId } });
    const quizCount = await prisma.quizAttempt.count({ where: { userId, passed: true } });
    const courseCount = await prisma.enrollment.count({ where: { userId, completedAt: { not: null } } });
    const badges = await prisma.badge.findMany();
    for (const badge of badges) {
      const has = await prisma.userBadge.findFirst({ where: { userId, badgeId: badge.id } });
      if (has) continue;
      let award = false;
      if (badge.condition === '7_day_streak' && streak && streak.currentStreak >= 7) award = true;
      if (badge.condition === '30_day_streak' && streak && streak.currentStreak >= 30) award = true;
      if (badge.condition === 'first_course' && courseCount >= 1) award = true;
      if (badge.condition === 'quiz_master' && quizCount >= 10) award = true;
      if (award) await prisma.userBadge.create({ data: { userId, badgeId: badge.id } });
    }
  } catch {}
}

// ─── Routes ─────────────────────────────────────────────────────────────────
router.post('/register', async (req: Request, res: Response) => {
  try {
    const { email, password, name, skillTags = [] } = req.body;
    if (!email || !password || !name) return res.status(400).json({ error: 'Email, password and name required' }) as any;
    if (!validator.isEmail(email)) return res.status(400).json({ error: 'Invalid email' }) as any;
    if (password.length < 8) return res.status(400).json({ error: 'Password must be 8+ characters' }) as any;

    const existing = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (existing) return res.status(409).json({ error: 'Email already registered' }) as any;

    const passwordHash = await bcrypt.hash(password, 12);
    const user = await prisma.user.create({
      data: { email: email.toLowerCase(), passwordHash, name: validator.escape(name.trim()), skillTags, role: 'STUDENT' },
      select: { id: true, email: true, name: true, role: true, skillTags: true, avatar: true },
    });
    await prisma.loginStreak.create({ data: { userId: user.id } });

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);
    await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + 7 * 86400000) } });
    res.status(201).json({ user, accessToken, refreshToken });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Registration failed' }); }
});

router.post('/login', async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) return res.status(400).json({ error: 'Email and password required' }) as any;

    const user = await prisma.user.findUnique({ where: { email: email.toLowerCase() } });
    if (!user?.passwordHash) return res.status(401).json({ error: 'Invalid credentials' }) as any;

    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) return res.status(401).json({ error: 'Invalid credentials' }) as any;

    await updateLoginStreak(user.id);
    await checkAndAwardBadges(user.id);

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);
    await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + 7 * 86400000) } });

    const { passwordHash, ...safeUser } = user;
    res.json({ user: safeUser, accessToken, refreshToken });
  } catch (err) { console.error(err); res.status(500).json({ error: 'Login failed' }); }
});

router.post('/oauth/google', async (req: Request, res: Response) => {
  try {
    const { googleId, email, name, avatar } = req.body;
    if (!googleId || !email) return res.status(400).json({ error: 'Invalid OAuth data' }) as any;

    let user = await prisma.user.findFirst({ where: { OR: [{ googleId }, { email }] } });
    if (!user) {
      user = await prisma.user.create({ data: { googleId, email, name: name || email, avatar, skillTags: [] } });
      await prisma.loginStreak.create({ data: { userId: user.id } });
    } else if (!user.googleId) {
      user = await prisma.user.update({ where: { id: user.id }, data: { googleId, avatar } });
    }

    await updateLoginStreak(user.id);
    await checkAndAwardBadges(user.id);

    const accessToken = generateAccessToken(user.id, user.role);
    const refreshToken = generateRefreshToken(user.id);
    await prisma.refreshToken.create({ data: { token: refreshToken, userId: user.id, expiresAt: new Date(Date.now() + 7 * 86400000) } });

    const { passwordHash, ...safeUser } = user;
    res.json({ user: safeUser, accessToken, refreshToken });
  } catch (err) { console.error(err); res.status(500).json({ error: 'OAuth failed' }); }
});

router.post('/refresh', async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (!refreshToken) return res.status(401).json({ error: 'Refresh token required' }) as any;
    const payload = verifyRefreshToken(refreshToken);
    if (!payload) return res.status(401).json({ error: 'Invalid token' }) as any;
    const stored = await prisma.refreshToken.findUnique({ where: { token: refreshToken } });
    if (!stored || stored.expiresAt < new Date()) return res.status(401).json({ error: 'Token expired' }) as any;
    const user = await prisma.user.findUnique({ where: { id: payload.userId } });
    if (!user) return res.status(401).json({ error: 'User not found' }) as any;
    res.json({ accessToken: generateAccessToken(user.id, user.role) });
  } catch { res.status(401).json({ error: 'Token refresh failed' }); }
});

router.post('/logout', authenticate, async (req: Request, res: Response) => {
  try {
    const { refreshToken } = req.body;
    if (refreshToken) await prisma.refreshToken.deleteMany({ where: { token: refreshToken } });
    res.json({ message: 'Logged out successfully' });
  } catch { res.status(500).json({ error: 'Logout failed' }); }
});

router.get('/me', authenticate, async (req: Request, res: Response) => {
  try {
    const user = await prisma.user.findUnique({
      where: { id: req.user!.userId },
      select: { id: true, email: true, name: true, role: true, skillTags: true, avatar: true, createdAt: true },
    });
    if (!user) return res.status(404).json({ error: 'User not found' }) as any;
    await updateLoginStreak(user.id);
    res.json(user);
  } catch { res.status(500).json({ error: 'Failed to get user' }); }
});

router.patch('/profile', authenticate, async (req: Request, res: Response) => {
  try {
    const { name, skillTags } = req.body;
    const user = await prisma.user.update({
      where: { id: req.user!.userId },
      data: { ...(name && { name: validator.escape(name.trim()) }), ...(skillTags && { skillTags }) },
      select: { id: true, email: true, name: true, role: true, skillTags: true, avatar: true },
    });
    res.json(user);
  } catch { res.status(500).json({ error: 'Failed to update profile' }); }
});

export { updateLoginStreak, checkAndAwardBadges };
export default router;
