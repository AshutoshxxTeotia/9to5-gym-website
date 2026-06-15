import prisma from '../config/database';

export async function getStats() {
  const [totalMembers, activeMembers, totalMessages] = await Promise.all([
    prisma.user.count({ where: { role: 'MEMBER' } }),
    prisma.membership.count({ where: { status: 'ACTIVE' } }),
    prisma.contactMessage.count(),
  ]);

  const recentMembers = await prisma.user.findMany({
    where: { role: 'MEMBER' },
    orderBy: { createdAt: 'desc' },
    take: 5,
    select: { id: true, name: true, email: true, createdAt: true, membership: { include: { plan: true } } },
  });

  return { totalMembers, activeMembers, totalMessages, recentMembers };
}

export async function getAllMembers(page = 1, limit = 20) {
  const skip = (page - 1) * limit;
  const [members, total] = await Promise.all([
    prisma.user.findMany({
      where: { role: 'MEMBER' },
      skip,
      take: limit,
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, email: true, phone: true, createdAt: true, membership: { include: { plan: true } } },
    }),
    prisma.user.count({ where: { role: 'MEMBER' } }),
  ]);

  return { members, total, page, pages: Math.ceil(total / limit) };
}
