import multer from 'multer';
import path from 'path';
import fs from 'fs';

// Ensure directory exists, agar nahi hai toh create karo
const profileStoragePath = 'uploads/profiles/';
if (!fs.existsSync(profileStoragePath)) {
    fs.mkdirSync(profileStoragePath, { recursive: true });
}

// Storage Engine setup kar rahe hain
const storage = multer.diskStorage({
    destination(req, file, cb) {
        // File kahan save hogi
        cb(null, profileStoragePath);
    },
    filename(req, file, cb) {
        // File ka unique naam (e.g., user_123456789.jpg)
        cb(null, `user_${Date.now()}${path.extname(file.originalname)}`);
    }
});

// File validation rule (Sirf specific images allow karenge)
function checkFileType(file, cb) {
    // Allowed extensions (Client Requirement)
    const filetypes = /jpg|jpeg|png|webp/;

    // Extension check (e.g., .jpg)
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    // MimeType check (e.g., image/jpeg)
    const mimetype = filetypes.test(file.mimetype);

    if (extname && mimetype) {
        return cb(null, true); // Allow file
    } else {
        cb(new Error('Images only! Allowed types: jpg, jpeg, png, webp')); // Reject file
    }
}

// Final Multer Middleware
export const uploadProfile = multer({
    storage,
    limits: { fileSize: 2 * 1024 * 1024 }, // Max 2MB size limit
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

// --- NAYA CODE BRAND UPLOAD KE LIYE ---

const brandStoragePath = 'uploads/brands/';
if (!fs.existsSync(brandStoragePath)) {
    fs.mkdirSync(brandStoragePath, { recursive: true });
}

const brandStorage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, brandStoragePath);
    },
    filename(req, file, cb) {
        // e.g., brand_1684534.jpg
        cb(null, `brand_${Date.now()}${path.extname(file.originalname)}`);
    }
});

export const uploadBrand = multer({
    storage: brandStorage,
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb); // Same validation logic reuse ho raha hai
    }
});

// --- NAYA CODE CATEGORY UPLOAD KE LIYE ---

const categoryStoragePath = 'uploads/categories/';
if (!fs.existsSync(categoryStoragePath)) {
    fs.mkdirSync(categoryStoragePath, { recursive: true });
}

const categoryStorage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, categoryStoragePath);
    },
    filename(req, file, cb) {
        // e.g., category_1684534.jpg
        cb(null, `category_${Date.now()}${path.extname(file.originalname)}`);
    }
});

export const uploadCategory = multer({
    storage: categoryStorage,
    limits: { fileSize: 2 * 1024 * 1024 },
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    }
});

// --- NAYA CODE PRODUCT UPLOAD KE LIYE ---

const productStoragePath = 'uploads/products/';
if (!fs.existsSync(productStoragePath)) {
    fs.mkdirSync(productStoragePath, { recursive: true });
}

const productStorage = multer.diskStorage({
    destination(req, file, cb) {
        cb(null, productStoragePath);
    },
    filename(req, file, cb) {
        // Yahan humne Math.random() isliye lagaya hai kyunki ek hi second mein multiple files upload ho sakti hain
        // aur unke naam same hone ka risk hota hai. Random number us clash ko rokta hai.
        cb(null, `product_${Date.now()}_${Math.floor(Math.random() * 1000)}${path.extname(file.originalname)}`);
    }
});

export const uploadProduct = multer({
    storage: productStorage,
    limits: { fileSize: 5 * 1024 * 1024 }, // Product images high quality hoti hain, isliye 5MB limit
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb); // Wahi purana validation logic
    }
});