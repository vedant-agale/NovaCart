import express from 'express';
// Saare controllers ek hi baar import kiye hain
import { 
    createProduct,
    getAllProducts,
    getProductById,
    getMyProducts,
    searchProducts,
    filterProducts,
    sortProducts,
    updateProduct,
    deleteProduct,
    createProductReview
} from '../controllers/productController.js';

// Saare middlewares ek hi baar import kiye hain
import { protect } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';
import { uploadProduct } from '../middleware/uploadMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = express.Router();

// --- POST Routes ---

// Create Product (Vendor/Admin)
router.post(
    '/createProduct',
    protect,
    authorizeRoles('admin', 'vendor'),
    uploadProduct.fields([
        { name: 'mainImage', maxCount: 1 },
        { name: 'productImages', maxCount: 5 } 
    ]),
    createProduct
);

// General Create Product (Admin Only)
router.post('/', protect, admin, createProduct);

// --- READ Routes ---

router.get('/getAllProducts', getAllProducts);
router.get('/search', searchProducts);
router.get('/filter', filterProducts);
router.get('/sort', sortProducts);

// Dynamic Route (Static routes ke neeche)
router.get('/getProductById/:PRODUCT_ID', getProductById);

// Vendor Specific Route
router.get('/getMyProducts', protect, authorizeRoles('vendor'), getMyProducts);

// --- UPDATE/DELETE Routes ---

router.put(
    '/updateProduct/:PRODUCT_ID',
    protect,
    authorizeRoles('admin', 'vendor'),
    uploadProduct.fields([
        { name: 'mainImage', maxCount: 1 },
        { name: 'productImages', maxCount: 5 }
    ]),
    updateProduct
);

router.delete(
    '/deleteProduct/:PRODUCT_ID',
    protect,
    authorizeRoles('admin', 'vendor'),
    deleteProduct
);

// --- Review Route ---
router.post(
    '/reviews/:PRODUCT_ID',
    protect,
    authorizeRoles('customer'),
    createProductReview
);

export default router;