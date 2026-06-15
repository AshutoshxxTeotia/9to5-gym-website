import prisma from '../config/database';

export async function getPlans() {
  return prisma.plan.findMany({ where: { isActive: true }, orderBy: { price: 'asc' } });
}

export async function subscribe(userId: string, planId: string) {
  const plan = await prisma.plan.findUnique({ where: { id: planId } });
  if (!plan) throw new Error('PLAN_NOT_FOUND');

  const endDate = new Date();
  endDate.setDate(endDate.getDate() + plan.durationDays);

  const existing = await prisma.membership.findUnique({ where: { userId } });
  if (existing) {
    return prisma.membership.update({
      where: { userId },
      data: { planId, status: 'ACTIVE', startDate: new Date(), endDate },
      include: { plan: true },
    });
  }

  return prisma.membership.create({
    data: { userId, planId, endDate },
    include: { plan: true },
  });
}

export async function getMyMembership(userId: string) {
  const membership = await prisma.membership.findUnique({
    where: { userId },
    include: { plan: true },
  });

  if (!membership) return null;

  if (membership.endDate < new Date() && membership.status === 'ACTIVE') {
    await prisma.membership.update({ where: { userId }, data: { status: 'EXPIRED' } });
    membership.status = 'EXPIRED';
  }

  return membership;
}

export async function cancelMembership(userId: string) {
  const membership = await prisma.membership.findUnique({ where: { userId } });
  if (!membership) throw new Error('NO_MEMBERSHIP');
  return prisma.membership.update({ where: { userId }, data: { status: 'CANCELLED' } });
}
