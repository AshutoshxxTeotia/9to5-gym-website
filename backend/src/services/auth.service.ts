import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import prisma from '../config/database';
import { env } from '../config/env';

interface RegisterInput {
  name: string;
  email: string;
  password: string;
  phone?: string;
}

interface LoginInput {
  email: string;
  password: string;
}

function signTokens(payload: { id: string; email: string; role: string }) {
  const accessToken = jwt.sign(payload, env.JWT_SECRET, { expiresIn: env.JWT_EXPIRES_IN as unknown as number });
  const refreshToken = jwt.sign(payload, env.JWT_REFRESH_SECRET, { expiresIn: env.JWT_REFRESH_EXPIRES_IN as unknown as number });
  return { accessToken, refreshToken };
}

export async function register(input: RegisterInput) {
  const existing = await prisma.user.findUnique({ where: { email: input.email } });
  if (existing) throw new Error('EMAIL_TAKEN');

  const hashed = await bcrypt.hash(input.password, 12);
  const user = await prisma.user.create({
    data: { name: input.name, email: input.email, password: hashed, phone: input.phone },
    select: { id: true, name: true, email: true, role: true, createdAt: true },
  });

  const tokens = signTokens({ id: user.id, email: user.email, role: user.role });
  return { user, ...tokens };
}

export async function login(input: LoginInput) {
  const user = await prisma.user.findUnique({ where: { email: input.email } });
  if (!user) throw new Error('INVALID_CREDENTIALS');

  const valid = await bcrypt.compare(input.password, user.password);
  if (!valid) throw new Error('INVALID_CREDENTIALS');

  const { password: _, ...safeUser } = user;
  const tokens = signTokens({ id: user.id, email: user.email, role: user.role });
  return { user: safeUser, ...tokens };
}

export async function refreshTokens(token: string) {
  try {
    const decoded = jwt.verify(token, env.JWT_REFRESH_SECRET) as { id: string; email: string; role: string };
    const user = await prisma.user.findUnique({ where: { id: decoded.id } });
    if (!user) throw new Error('USER_NOT_FOUND');
    return signTokens({ id: user.id, email: user.email, role: user.role });
  } catch {
    throw new Error('INVALID_REFRESH_TOKEN');
  }
}
