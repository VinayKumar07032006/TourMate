import express from 'express';
import { addAnalytics, getAnalytics } from '../controllers/analyticsController.js';
import { protect } from '../middleware/auth.js';

const router = express.Router();

router.post('/', protect, addAnalytics);
router.get('/', protect, getAnalytics);

export default router;
