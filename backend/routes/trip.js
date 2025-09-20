import express from 'express';
import { createTrip, getTrips } from '../controllers/tripController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, createTrip);
router.get('/', protect, getTrips);

export default router;