import prisma from '../config/database';

interface ContactInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  userId?: string;
}

export async function submitContact(input: ContactInput) {
  return prisma.contactMessage.create({ data: input });
}

export async function getMessages() {
  return prisma.contactMessage.findMany({
    orderBy: { createdAt: 'desc' },
    include: { user: { select: { id: true, name: true, email: true } } },
  });
}
