import express from 'express';
// 1. uploadProfileImage controller ko add karo
import { getAllUsers, uploadProfileImage } from '../controllers/userController.js'; 
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
// 2. multer config ko import karo
import { uploadProfile } from '../middleware/uploadMiddleware.js';

const router = express.Router();

router.get('/getAllUsers', protect, authorizeRoles('admin'), getAllUsers);

// 3. Upload Profile Image Route 
// Isme 'protect' user check karega, 'uploadProfile.single()' image capture karega.
// 'profileImage' frontend se aane wale form-data field ka naam hoga.
router.put('/uploadProfileImage', protect, uploadProfile.single('profileImage'), uploadProfileImage);

export default router;