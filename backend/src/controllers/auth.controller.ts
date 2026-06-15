import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import * as authService from '../services/auth.service';

const ok = (res: Response, data: unknown, status = 200) =>
  res.status(status).json({ success: true, data, timestamp: new Date().toISOString() });

const fail = (res: Response, code: string, message: string, status = 400) =>
  res.status(status).json({ success: false, error: { code, message }, timestamp: new Date().toISOString() });

export async function register(req: Request, res: Response): Promise<void> {
  const errors = validationResult(req);
  if (!errors.isEmpty()) { fail(res, 'VALIDATION_ERROR', errors.array()[0].msg); return; }

  try {
    const result = await authService.register(req.body);
    ok(res, result, 201);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : '';
    if (msg === 'EMAIL_TAKEN') { fail(res, 'EMAIL_TAKEN', 'Email already in use'); return; }
    fail(res, 'REGISTER_ERROR', 'Registration failed', 500);
  }
}

export async function login(req: Request, res: Response): Promise<void> {
  const errors = validationResult(req);
  if (!errors.isEmpty()) { fail(res, 'VALIDATION_ERROR', errors.array()[0].msg); return; }

  try {
    const result = await authService.login(req.body);
    ok(res, result);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : '';
    if (msg === 'INVALID_CREDENTIALS') { fail(res, 'INVALID_CREDENTIALS', 'Invalid email or password', 401); return; }
    fail(res, 'LOGIN_ERROR', 'Login failed', 500);
  }
}

export async function refresh(req: Request, res: Response): Promise<void> {
  const { refreshToken } = req.body;
  if (!refreshToken) { fail(res, 'NO_TOKEN', 'Refresh token required'); return; }

  try {
    const tokens = await authService.refreshTokens(refreshToken);
    ok(res, tokens);
  } catch {
    fail(res, 'INVALID_REFRESH_TOKEN', 'Invalid or expired refresh token', 401);
  }
}
