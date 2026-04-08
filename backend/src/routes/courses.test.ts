import express from 'express';
import request from 'supertest';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const { mockPrisma } = vi.hoisted(() => ({
  mockPrisma: {
    course: { findUnique: vi.fn() },
    userSkillProgress: { findMany: vi.fn(), upsert: vi.fn() },
    enrollment: { findUnique: vi.fn(), create: vi.fn(), update: vi.fn() },
    session: { findFirst: vi.fn(), findMany: vi.fn(), count: vi.fn() },
    sessionProgress: { findMany: vi.fn(), upsert: vi.fn(), count: vi.fn() },
    quizAttempt: { findFirst: vi.fn() },
  },
}));

vi.mock('../lib/prisma', () => ({ default: mockPrisma }));
vi.mock('../middleware/auth', () => ({
  authenticate: (req: any, _res: any, next: any) => {
    req.user = { userId: 'user-1', role: 'STUDENT' };
    next();
  },
}));

import coursesRouter from './courses';

function buildApp() {
  const app = express();
  app.use(express.json());
  app.use('/api/courses', coursesRouter);
  return app;
}

describe('courses route progression gates', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('blocks session completion when quiz is not passed', async () => {
    mockPrisma.enrollment.findUnique.mockResolvedValue({ id: 'enroll-1' });
    mockPrisma.session.findFirst.mockResolvedValue({ id: 's1', order: 1, quiz: { id: 'quiz-1' } });
    mockPrisma.session.findMany.mockResolvedValue([]);
    mockPrisma.quizAttempt.findFirst.mockResolvedValue(null);

    const app = buildApp();
    const res = await request(app).post('/api/courses/course-1/sessions/s1/complete').send({});

    expect(res.status).toBe(403);
    expect(res.body.error).toContain('Pass the session quiz');
    expect(mockPrisma.sessionProgress.upsert).not.toHaveBeenCalled();
  });

  it('blocks session access when previous sessions are incomplete', async () => {
    mockPrisma.enrollment.findUnique.mockResolvedValue({ id: 'enroll-1' });
    mockPrisma.session.findFirst.mockResolvedValue({ id: 's2', order: 2, quiz: null, progress: [] });
    mockPrisma.session.findMany.mockResolvedValue([{ id: 's1' }]);
    mockPrisma.sessionProgress.findMany.mockResolvedValue([]);

    const app = buildApp();
    const res = await request(app).get('/api/courses/course-1/sessions/s2');

    expect(res.status).toBe(403);
    expect(res.body.error).toContain('Complete previous sessions first');
  });

  it('allows session completion when prerequisites and quiz gate are satisfied', async () => {
    mockPrisma.enrollment.findUnique.mockResolvedValue({ id: 'enroll-1' });
    mockPrisma.session.findFirst.mockResolvedValue({ id: 's2', order: 2, quiz: { id: 'quiz-2' } });
    mockPrisma.session.findMany.mockResolvedValue([{ id: 's1' }]);
    mockPrisma.sessionProgress.findMany.mockResolvedValue([{ sessionId: 's1' }]);
    mockPrisma.quizAttempt.findFirst.mockResolvedValue({ id: 'attempt-1' });
    mockPrisma.sessionProgress.upsert.mockResolvedValue({ id: 'sp-2' });
    mockPrisma.session.count.mockResolvedValue(2);
    mockPrisma.sessionProgress.count.mockResolvedValue(1);

    const app = buildApp();
    const res = await request(app).post('/api/courses/course-1/sessions/s2/complete').send({});

    expect(res.status).toBe(200);
    expect(res.body.completed).toBe(true);
    expect(mockPrisma.sessionProgress.upsert).toHaveBeenCalled();
  });
});
