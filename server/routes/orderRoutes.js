import express from 'express';
// 1. Saare functions import mein add karo
import { 
    placeOrder,
    getMyOrders,
    getAllOrders,
    updateOrderStatus
} from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
import { createOrder } from '../controllers/orderController.js'; // Controller import
// Pehle wale import ko replace karo isse:
import { getDashboardStats } from '../controllers/orderController.js';
import { admin } from '../middleware/adminMiddleware.js'

const router = express.Router();

// Customer Routes
router.post('/placeOrder', protect, authorizeRoles('customer'), placeOrder);
router.get('/getMyOrders', protect, authorizeRoles('customer'), getMyOrders);

// Admin Route (Get ALL orders)
router.get('/getAllOrders', protect, authorizeRoles('admin'), getAllOrders);

// Admin & Vendor Route (Update Tracking/Payment)
router.put('/updateOrderStatus/:ORDER_ID', protect, authorizeRoles('admin', 'vendor'), updateOrderStatus);

router.post('/', protect, createOrder);

router.get('/myorders', protect, getMyOrders);

router.get('/stats', protect, admin, getDashboardStats);

export default router;