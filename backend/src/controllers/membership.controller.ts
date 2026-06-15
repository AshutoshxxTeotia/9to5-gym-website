import { Response } from 'express';
import { AuthRequest } from '../middleware/auth.middleware';
import * as membershipService from '../services/membership.service';

const ok = (res: Response, data: unknown, status = 200) =>
  res.status(status).json({ success: true, data, timestamp: new Date().toISOString() });

const fail = (res: Response, code: string, message: string, status = 400) =>
  res.status(status).json({ success: false, error: { code, message }, timestamp: new Date().toISOString() });

export async function getPlans(_req: AuthRequest, res: Response): Promise<void> {
  const plans = await membershipService.getPlans();
  ok(res, plans);
}

export async function subscribe(req: AuthRequest, res: Response): Promise<void> {
  if (!req.user) { fail(res, 'UNAUTHORIZED', 'Not authenticated', 401); return; }
  try {
    const membership = await membershipService.subscribe(req.user.id, req.body.planId);
    ok(res, membership, 201);
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : '';
    if (msg === 'PLAN_NOT_FOUND') { fail(res, 'PLAN_NOT_FOUND', 'Plan not found', 404); return; }
    fail(res, 'SUBSCRIBE_ERROR', 'Subscription failed', 500);
  }
}

export async function getMyMembership(req: AuthRequest, res: Response): Promise<void> {
  if (!req.user) { fail(res, 'UNAUTHORIZED', 'Not authenticated', 401); return; }
  const membership = await membershipService.getMyMembership(req.user.id);
  ok(res, membership);
}

export async function cancelMembership(req: AuthRequest, res: Response): Promise<void> {
  if (!req.user) { fail(res, 'UNAUTHORIZED', 'Not authenticated', 401); return; }
  try {
    await membershipService.cancelMembership(req.user.id);
    ok(res, { message: 'Membership cancelled' });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : '';
    if (msg === 'NO_MEMBERSHIP') { fail(res, 'NO_MEMBERSHIP', 'No active membership found', 404); return; }
    fail(res, 'CANCEL_ERROR', 'Cancellation failed', 500);
  }
}
