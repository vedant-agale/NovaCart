import Brand from '../models/brandModel.js';

// @desc    Create a new Brand
// @route   POST /api/brands/createBrand
// @access  Private/Admin
export const createBrand = async (req, res) => {
    try {
        const { brandName } = req.body;

        // 1. Validation
        if (!brandName) {
            return res.status(400).json({ success: false, message: 'Brand name is required' });
        }

        // 2. Check for duplicate
        const brandExists = await Brand.findOne({ brandName });
        if (brandExists) {
            return res.status(400).json({ success: false, message: 'Brand already exists' });
        }

        // 3. Handle Image Path
        let brandImage = '';
        if (req.file) {
            brandImage = `/${req.file.path.replace(/\\/g, "/")}`;
        }

        // 4. Save to Database
        // req.user._id humein 'protect' middleware se milega
        const brand = await Brand.create({
            brandName,
            brandImage,
            createdBy: req.user._id,
        });

        res.status(201).json({
            success: true,
            message: 'Brand created successfully',
            data: brand
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get All Brands
// @route   GET /api/brands/getAllBrands
// @access  Public (Ya Admin use kar sakta hai list dekhne ke liye)
export const getAllBrands = async (req, res) => {
    try {
        // .sort({ createdAt: -1 }) se latest added brand sabse upar aayega
        const brands = await Brand.find({}).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: brands.length,
            data: brands
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Active Brands Only
// @route   GET /api/brands/getActiveBrands
// @access  Public (Customers ke filter menu ke liye)
export const getActiveBrands = async (req, res) => {
    try {
        // Sirf wahi brands fetch karo jinka isActive true hai
        const brands = await Brand.find({ isActive: true }).sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: brands.length,
            data: brands
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Single Brand by ID
// @route   GET /api/brands/getBrandById/:BRAND_ID
// @access  Public
export const getBrandById = async (req, res) => {
    try {
        // URL se BRAND_ID nikal kar database mein search kar rahe hain
        const brand = await Brand.findById(req.params.BRAND_ID);

        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }

        res.status(200).json({
            success: true,
            data: brand
        });
    } catch (error) {
        // Agar kisi ne galat format ki ID bhej di, toh error yahan catch hoga
        res.status(500).json({ success: false, message: 'Invalid Brand ID or Server Error' });
    }
};

// @desc    Update a Brand
// @route   PUT /api/brands/updateBrand/:BRAND_ID
// @access  Private/Admin
export const updateBrand = async (req, res) => {
    try {
        const { brandName } = req.body;

        // Pehle database mein brand dhoondho
        let brand = await Brand.findById(req.params.BRAND_ID);

        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }

        // Agar naya naam bheja hai toh update karo
        if (brandName) {
            brand.brandName = brandName;
        }

        // Agar nayi image bheji hai toh path update karo
        if (req.file) {
            brand.brandImage = `/${req.file.path.replace(/\\/g, "/")}`;
        }

        // Jis Admin ne update kiya hai, uski ID record karo
        brand.updatedBy = req.user._id;

        // Database mein changes save karo
        const updatedBrand = await brand.save();

        res.status(200).json({
            success: true,
            message: 'Brand updated successfully',
            data: updatedBrand
        });
    } catch (error) {
        // Agar duplicate naam dalkar update karne ki koshish kare
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Brand name already exists' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a Brand (Hard Delete)
// @route   DELETE /api/brands/deleteBrand/:BRAND_ID
// @access  Private/Admin
export const deleteBrand = async (req, res) => {
    try {
        const brand = await Brand.findById(req.params.BRAND_ID);

        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }

        // Mongoose mein document delete karne ka method
        await brand.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Brand deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update Brand Status (Activate/Deactivate)
// @route   PUT /api/brands/updateBrandStatus/:BRAND_ID
// @access  Private/Admin
export const updateBrandStatus = async (req, res) => {
    try {
        const brand = await Brand.findById(req.params.BRAND_ID);

        if (!brand) {
            return res.status(404).json({ success: false, message: 'Brand not found' });
        }

        // Toggle logic: Agar true hai toh false kar do, false hai toh true kar do
        brand.isActive = !brand.isActive;
        brand.updatedBy = req.user._id;

        const updatedBrand = await brand.save();

        res.status(200).json({
            success: true,
            message: `Brand is now ${updatedBrand.isActive ? 'Active' : 'Inactive'}`,
            data: updatedBrand
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};