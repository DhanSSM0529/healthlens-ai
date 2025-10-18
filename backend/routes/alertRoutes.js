import express from 'express';
import {
  getAlerts,
  markAlertAsRead,
  markAllAlertsAsRead,
  resolveAlert,
  deleteAlert,
} from '../controllers/alertController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.get('/', getAlerts);
router.put('/read-all', markAllAlertsAsRead);
router.put('/:id/read', markAlertAsRead);
router.put('/:id/resolve', authorize('doctor'), resolveAlert);
router.delete('/:id', deleteAlert);

export default router;
