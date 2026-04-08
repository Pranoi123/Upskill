import { Router, Request, Response } from 'express';
import path from 'path';
import fs from 'fs';
import prisma from '../lib/prisma';
import { authenticate } from '../middleware/auth';

const router = Router();

router.get('/my', authenticate, async (req: Request, res: Response) => {
  try {
    const certs = await prisma.certificate.findMany({
      where: { userId: req.user!.userId },
      include: { course: { select: { title: true } } },
    });
    res.json(certs);
  } catch { res.status(500).json({ error: 'Failed to fetch certificates' }); }
});

router.get('/verify/:certId', async (req: Request, res: Response) => {
  try {
    const cert = await prisma.certificate.findUnique({
      where: { certId: req.params.certId },
      include: { user: { select: { name: true } }, course: { select: { title: true } } },
    });
    if (!cert) return res.status(404).json({ error: 'Certificate not found' }) as any;
    res.json({ valid: true, studentName: cert.user.name, courseName: cert.course.title, issuedAt: cert.issuedAt, certId: cert.certId });
  } catch { res.status(500).json({ error: 'Verification failed' }); }
});

router.get('/download/:certId', authenticate, async (req: Request, res: Response) => {
  try {
    const cert = await prisma.certificate.findFirst({
      where: { certId: req.params.certId, userId: req.user!.userId },
    });
    if (!cert) return res.status(404).json({ error: 'Certificate not found' }) as any;
    if (!fs.existsSync(cert.filePath)) return res.status(404).json({ error: 'Certificate file not ready yet' }) as any;
    res.download(cert.filePath, `skillup-certificate-${cert.certId}.pdf`);
  } catch { res.status(500).json({ error: 'Download failed' }); }
});

export default router;
