import express from 'express';
import {
  getHealthData,
  getLatestHealthData,
  createHealthData,
  getHealthStats,
  deleteHealthData,
} from '../controllers/healthDataController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);

router.route('/')
  .get(getHealthData)
  .post(createHealthData);

router.get('/latest', getLatestHealthData);
router.get('/stats', getHealthStats);
router.delete('/:id', deleteHealthData);

export default router;
