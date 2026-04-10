import express from 'express';
import { getProfile, getComparison } from '../controllers/profileController.js';

const router = express.Router();

// GET /api/profile/:username
router.get('/:username', getProfile);

// GET /api/compare?u1=user1&u2=user2
router.get('/compare', getComparison);

export default router;

