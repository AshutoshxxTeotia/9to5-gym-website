import { Request, Response } from 'express';
import * as adminService from '../services/admin.service';

const ok = (res: Response, data: unknown) =>
  res.json({ success: true, data, timestamp: new Date().toISOString() });

export async function getStats(_req: Request, res: Response): Promise<void> {
  const stats = await adminService.getStats();
  ok(res, stats);
}

export async function getMembers(req: Request, res: Response): Promise<void> {
  const page = parseInt(req.query.page as string) || 1;
  const limit = parseInt(req.query.limit as string) || 20;
  const data = await adminService.getAllMembers(page, limit);
  ok(res, data);
}
