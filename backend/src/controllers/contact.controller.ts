import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { AuthRequest } from '../middleware/auth.middleware';
import * as contactService from '../services/contact.service';

const ok = (res: Response, data: unknown, status = 200) =>
  res.status(status).json({ success: true, data, timestamp: new Date().toISOString() });

const fail = (res: Response, code: string, message: string, status = 400) =>
  res.status(status).json({ success: false, error: { code, message }, timestamp: new Date().toISOString() });

export async function submit(req: Request, res: Response): Promise<void> {
  const errors = validationResult(req);
  if (!errors.isEmpty()) { fail(res, 'VALIDATION_ERROR', errors.array()[0].msg); return; }

  try {
    const userId = (req as AuthRequest).user?.id;
    const message = await contactService.submitContact({ ...req.body, userId });
    ok(res, message, 201);
  } catch {
    fail(res, 'CONTACT_ERROR', 'Failed to send message', 500);
  }
}

export async function getMessages(_req: Request, res: Response): Promise<void> {
  const messages = await contactService.getMessages();
  ok(res, messages);
}
