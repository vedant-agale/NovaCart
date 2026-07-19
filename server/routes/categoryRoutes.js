import express from 'express';
// 1. Saare functions import mein add karo
import { 
    createCategory, getAllCategories, getActiveCategories, getCategoryById,
    updateCategory, deleteCategory, updateCategoryStatus 
} from '../controllers/categoryController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
import { uploadCategory } from '../middleware/uploadMiddleware.js';

const router = express.Router();

// Create & Read (Purane)
router.post('/createCategory', protect, authorizeRoles('admin'), uploadCategory.single('categoryImage'), createCategory);
router.get('/getAllCategories', getAllCategories);
router.get('/getActiveCategories', getActiveCategories);
router.get('/getCategoryById/:CATEGORY_ID', getCategoryById);

// --- NAYE ROUTES YAHAN HAIN ---

// Update Category (Upload middleware lagaya kyunki image aa sakti hai)
router.put('/updateCategory/:CATEGORY_ID', protect, authorizeRoles('admin'), uploadCategory.single('categoryImage'), updateCategory);

// Status Toggle (Sirf text data, image nahi chahiye)
router.put('/updateCategoryStatus/:CATEGORY_ID', protect, authorizeRoles('admin'), updateCategoryStatus);

// Hard Delete
router.delete('/deleteCategory/:CATEGORY_ID', protect, authorizeRoles('admin'), deleteCategory);

export default router;