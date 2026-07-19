import Category from '../models/categoryModel.js';

// @desc    Create a new Category
// @route   POST /api/categories/createCategory
// @access  Private/Admin
export const createCategory = async (req, res) => {
    try {
        const { categoryName } = req.body;

        if (!categoryName) {
            return res.status(400).json({ success: false, message: 'Category name is required' });
        }

        const categoryExists = await Category.findOne({ categoryName });
        if (categoryExists) {
            return res.status(400).json({ success: false, message: 'Category already exists' });
        }

        let categoryImage = '';
        if (req.file) {
            categoryImage = `/${req.file.path.replace(/\\/g, "/")}`;
        }

        const category = await Category.create({
            categoryName,
            categoryImage,
            createdBy: req.user._id,
        });

        res.status(201).json({
            success: true,
            message: 'Category created successfully',
            data: category
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get All Categories
// @route   GET /api/categories/getAllCategories
// @access  Public
export const getAllCategories = async (req, res) => {
    try {
        const categories = await Category.find({}).sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: categories.length, data: categories });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Active Categories Only
// @route   GET /api/categories/getActiveCategories
// @access  Public
export const getActiveCategories = async (req, res) => {
    try {
        const categories = await Category.find({ isActive: true }).sort({ createdAt: -1 });
        res.status(200).json({ success: true, count: categories.length, data: categories });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Single Category by ID
// @route   GET /api/categories/getCategoryById/:CATEGORY_ID
// @access  Public
export const getCategoryById = async (req, res) => {
    try {
        const category = await Category.findById(req.params.CATEGORY_ID);
        if (!category) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }
        res.status(200).json({ success: true, data: category });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Invalid Category ID' });
    }
};

// @desc    Update a Category
// @route   PUT /api/categories/updateCategory/:CATEGORY_ID
// @access  Private/Admin
export const updateCategory = async (req, res) => {
    try {
        const { categoryName } = req.body;

        let category = await Category.findById(req.params.CATEGORY_ID);

        if (!category) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }

        if (categoryName) {
            category.categoryName = categoryName;
        }

        // Agar frontend se nayi image aayi hai tabhi update karo
        if (req.file) {
            category.categoryImage = `/${req.file.path.replace(/\\/g, "/")}`;
        }

        // Audit trail: Kis Admin ne update kiya
        category.updatedBy = req.user._id;

        const updatedCategory = await category.save();

        res.status(200).json({
            success: true,
            message: 'Category updated successfully',
            data: updatedCategory
        });
    } catch (error) {
        // Agar Admin ne koi aisi category ka naam daal diya jo pehle se exist karti hai
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Category name already exists' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a Category
// @route   DELETE /api/categories/deleteCategory/:CATEGORY_ID
// @access  Private/Admin
export const deleteCategory = async (req, res) => {
    try {
        const category = await Category.findById(req.params.CATEGORY_ID);

        if (!category) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }

        await category.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Category deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update Category Status (Active/Inactive)
// @route   PUT /api/categories/updateCategoryStatus/:CATEGORY_ID
// @access  Private/Admin
export const updateCategoryStatus = async (req, res) => {
    try {
        const category = await Category.findById(req.params.CATEGORY_ID);

        if (!category) {
            return res.status(404).json({ success: false, message: 'Category not found' });
        }

        // Status toggle logic
        category.isActive = !category.isActive;
        category.updatedBy = req.user._id;

        const updatedCategory = await category.save();

        res.status(200).json({
            success: true,
            message: `Category is now ${updatedCategory.isActive ? 'Active' : 'Inactive'}`,
            data: updatedCategory
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};