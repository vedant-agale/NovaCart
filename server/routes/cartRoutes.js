import express from 'express';
// 1. Naye controllers import mein add karo
import { addToCart, getCart, removeFromCart } from '../controllers/cartController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

// POST Route (Add to Cart)
// Client requirement: Only logged-in customers should access cart APIs
router.post('/addToCart', protect, authorizeRoles('customer'), addToCart);

// --- NAYE ROUTES ---
router.get('/getCart', protect, authorizeRoles('customer'), getCart);
router.delete('/removeFromCart/:PRODUCT_ID', protect, authorizeRoles('customer'), removeFromCart);

export default router;