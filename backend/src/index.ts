import 'dotenv/config';
import app from './app';
import prisma from './lib/prisma';

const PORT = Number(process.env.PORT) || 5000;

async function main() {
  await prisma.$connect();
  console.log('✅ Database connected');

  app.listen(PORT, () => {
    console.log(`🚀 SkillUp API running on http://localhost:${PORT}`);
    console.log(`   Environment: ${process.env.NODE_ENV}`);
    console.log(`   Health: http://localhost:${PORT}/health`);
  });
}

main().catch(err => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
