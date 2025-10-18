import express from 'express';
import {
  getPatients,
  getPatientDetails,
  getAllAlerts,
  assignDoctorToPatient,
  getDoctorDashboard,
} from '../controllers/doctorController.js';
import { protect, authorize } from '../middleware/auth.js';

const router = express.Router();

router.use(protect);
router.use(authorize('doctor'));

router.get('/dashboard', getDoctorDashboard);
router.get('/patients', getPatients);
router.get('/patients/:id', getPatientDetails);
router.put('/patients/:id/assign', assignDoctorToPatient);
router.get('/alerts', getAllAlerts);

export default router;
