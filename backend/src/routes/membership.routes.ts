import { Router } from 'express';
import { authenticate } from '../middleware/auth.middleware';
import * as membershipController from '../controllers/membership.controller';

const router = Router();

router.get('/plans', membershipController.getPlans);
router.get('/my', authenticate, membershipController.getMyMembership);
router.post('/subscribe', authenticate, membershipController.subscribe);
router.delete('/cancel', authenticate, membershipController.cancelMembership);

export default router;
