import { Router } from 'express';
import { authenticate, requireAdmin } from '../middleware/auth.middleware';
import * as adminController from '../controllers/admin.controller';
import * as contactController from '../controllers/contact.controller';

const router = Router();

router.use(authenticate, requireAdmin);

router.get('/stats', adminController.getStats);
router.get('/members', adminController.getMembers);
router.get('/messages', contactController.getMessages);

export default router;
