import express from 'express';
// 1. getUserInfo ko import mein add karo
import { registerUser, loginUser, getUserInfo } from '../controllers/authController.js';
// 2. protect middleware ko import karo
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.post('/register', registerUser);
router.post('/login', loginUser);

// 3. Naya route add karo (Dhyan do, protect middleware route aur controller ke beech mein laga hai)
router.get('/getUserInfo', protect, getUserInfo);

export default router;