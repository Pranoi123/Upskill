import { PrismaClient } from '@prisma/client';
const p = new PrismaClient();
p.skillPrereq.deleteMany({ where: { skillId: 'skill-ml' } })
  .then(r => { console.log('Deleted', r.count, 'ML prereq(s)'); })
  .catch(console.error)
  .finally(() => p.$disconnect());
