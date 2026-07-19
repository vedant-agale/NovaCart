import express from 'express';
// 1. Teeno naye controllers import karo
import { 
    createBrand, getAllBrands, getActiveBrands, getBrandById, 
    updateBrand, deleteBrand, updateBrandStatus 
} from '../controllers/brandController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
import { uploadBrand } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Create & Read Routes (Purane wale)
router.post('/createBrand', protect, authorizeRoles('admin'), uploadBrand.single('brandImage'), createBrand);
router.get('/getAllBrands', getAllBrands);
router.get('/getActiveBrands', getActiveBrands);
router.get('/getBrandById/:BRAND_ID', getBrandById);

// --- NAYE ROUTES YAHAN HAIN ---

// Update Brand (Image change ho sakti hai isliye uploadBrand middleware lagaya)
router.put('/updateBrand/:BRAND_ID', protect, authorizeRoles('admin'), uploadBrand.single('brandImage'), updateBrand);

// Update Brand Status (Isme image nahi hai, sirf data change hoga)
router.put('/updateBrandStatus/:BRAND_ID', protect, authorizeRoles('admin'), updateBrandStatus);

// Delete Brand 
router.delete('/deleteBrand/:BRAND_ID', protect, authorizeRoles('admin'), deleteBrand);

export default router;