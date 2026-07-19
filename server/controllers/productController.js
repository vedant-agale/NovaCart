import Product from '../models/productModel.js';
import Category from '../models/categoryModel.js';
import Brand from '../models/brandModel.js';
// @desc    Create a new Product
// @route   POST /api/products/createProduct
// @access  Private (Admin & Vendor)
export const createProduct = async (req, res) => {
    try {
        // 1. Text data extract karna
        const { name, description, category_id, brand_id, price, discount, quantity } = req.body;

        // 2. Validation: Required fields check
        if (!name || !description || !category_id || !brand_id || !price || quantity === undefined) {
            return res.status(400).json({ success: false, message: 'Please provide all required fields' });
        }

        // 3. Duplicate product name check
        const productExists = await Product.findOne({ name });
        if (productExists) {
            return res.status(400).json({ success: false, message: 'Product name already exists' });
        }

        // 4. Handle Images (Multiple fields)
        // Agar file upload hi nahi hui, toh req.files undefined hoga
        if (!req.files || !req.files.mainImage) {
            return res.status(400).json({ success: false, message: 'Main product image is required' });
        }

        // Main image ka path nikalna (req.files.mainImage ek array hota hai, isliye [0] likha hai)
        const mainImagePath = `/${req.files.mainImage[0].path.replace(/\\/g, "/")}`;

        // Additional images ka path nikalna (Agar frontend ne bheji hain)
        let productImagesPaths = [];
        if (req.files.productImages) {
            // Array map function se har image ka path clean kar rahe hain
            productImagesPaths = req.files.productImages.map(file => `/${file.path.replace(/\\/g, "/")}`);
        }

        // 5. Database mein save karna
        const product = await Product.create({
            name,
            description,
            category_id,
            brand_id,
            price: Number(price),
            discount: Number(discount) || 0,
            quantity: Number(quantity),
            mainImage: mainImagePath,
            productImages: productImagesPaths,
            createdBy: req.user._id, // Jis Admin ya Vendor ne request bheji hai uski ID
        });

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            data: product
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get All Products with Pagination
// @route   GET /api/products/getAllProducts?page=1&limit=10
// @access  Public
export const getAllProducts = async (req, res) => {
    try {
        // URL Queries read kar rahe hain (Default page 1 aur limit 10)
        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;

        // Skip kitna karna hai (e.g., Page 2 ke liye: (2 - 1) * 10 = 10 items skip)
        const skip = (page - 1) * limit;

        // Total products count (Pagination logic frontend par banane ke liye kaam aata hai)
        const totalProducts = await Product.countDocuments();

        // .populate() se categories aur brands ka pura data fetch kar rahe hain
        const products = await Product.find()
            .populate('category_id', 'categoryName') // Sirf categoryName field chahiye
            .populate('brand_id', 'brandName brandImage') // brandName aur image dono chahiye
            .skip(skip)
            .limit(limit)
            .sort({ createdAt: -1 }); // Latest products pehle aayenge

        res.status(200).json({
            success: true,
            count: products.length,
            totalProducts,
            totalPages: Math.ceil(totalProducts / limit),
            currentPage: page,
            data: products
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Single Product by ID
// @route   GET /api/products/getProductById/:PRODUCT_ID
// @access  Public
export const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.PRODUCT_ID)
            .populate('category_id', 'categoryName')
            .populate('brand_id', 'brandName')
            .populate('createdBy', 'name email role'); // Kisne banaya uski detail

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        res.status(200).json({ success: true, data: product });
    } catch (error) {
        res.status(500).json({ success: false, message: 'Invalid Product ID or Server Error' });
    }
};

// @desc    Get Logged-In Vendor Products
// @route   GET /api/products/getMyProducts
// @access  Private/Vendor
export const getMyProducts = async (req, res) => {
    try {
        // Sirf wahi products dhoondho jinka 'createdBy' is logged-in user ki ID se match ho
        const products = await Product.find({ createdBy: req.user._id })
            .populate('category_id', 'categoryName')
            .populate('brand_id', 'brandName')
            .sort({ createdAt: -1 });

        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Search Products
// @route   GET /api/products/search?query=laptop
// @access  Public
export const searchProducts = async (req, res) => {
    try {
        const { query } = req.query;
        if (!query) {
            return res.status(400).json({ success: false, message: 'Search query is required' });
        }

        // 1. 2-Step Search: Pehle dekho kya query kisi Category ya Brand ke naam se match karti hai
        const categories = await Category.find({ categoryName: { $regex: query, $options: 'i' } }).select('_id');
        const brands = await Brand.find({ brandName: { $regex: query, $options: 'i' } }).select('_id');

        // 2. Main Search: Product Name, Description, ya mapped Category/Brand mein dhoondho
        const products = await Product.find({
            $or: [
                { name: { $regex: query, $options: 'i' } },
                { description: { $regex: query, $options: 'i' } },
                { category_id: { $in: categories } }, // Agar category match hui thi, toh uske products dikhao
                { brand_id: { $in: brands } }         // Agar brand match hua tha, toh uske products dikhao
            ]
        })
        .populate('category_id', 'categoryName')
        .populate('brand_id', 'brandName');

        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Filter Products
// @route   GET /api/products/filter?category=ID&brand=ID&minPrice=1000&maxPrice=50000
// @access  Public
export const filterProducts = async (req, res) => {
    try {
        const { category, brand, minPrice, maxPrice } = req.query;

        // Ek khali object banayenge, aur jo conditions aayengi usme add karte jayenge
        let queryArgs = {};

        if (category) queryArgs.category_id = category;
        if (brand) queryArgs.brand_id = brand;

        // Price range filter
        if (minPrice || maxPrice) {
            queryArgs.price = {};
            if (minPrice) queryArgs.price.$gte = Number(minPrice);
            if (maxPrice) queryArgs.price.$lte = Number(maxPrice);
        }

        const products = await Product.find(queryArgs)
            .populate('category_id', 'categoryName')
            .populate('brand_id', 'brandName');

        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Sort Products
// @route   GET /api/products/sort?sortBy=price&order=asc
// @access  Public
export const sortProducts = async (req, res) => {
    try {
        // Agar query nahi aayi toh default value set kar rahe hain
        const { sortBy = 'createdAt', order = 'desc' } = req.query;

        let sortArgs = {};
        // ES6 Dynamic Object Key: Jo bhi 'sortBy' variable mein hoga (jaise 'price'), wo yahan key ban jayega
        sortArgs[sortBy] = order === 'asc' ? 1 : -1;

        const products = await Product.find()
            .sort(sortArgs)
            .populate('category_id', 'categoryName')
            .populate('brand_id', 'brandName');

        res.status(200).json({ success: true, count: products.length, data: products });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Update a Product
// @route   PUT /api/products/updateProduct/:PRODUCT_ID
// @access  Private (Admin or Product Owner Vendor)
export const updateProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.PRODUCT_ID);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        // --- OWNERSHIP CHECK ---
        // Agar user Admin nahi hai, toh wo strictly apne hi products edit kar sakta hai
        if (req.user.role !== 'admin' && product.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized to update this product. You are not the owner.' });
        }

        // Text fields update
        const { name, description, category_id, brand_id, price, discount, quantity } = req.body;

        if (name) product.name = name;
        if (description) product.description = description;
        if (category_id) product.category_id = category_id;
        if (brand_id) product.brand_id = brand_id;
        if (price) product.price = Number(price);
        if (discount !== undefined) product.discount = Number(discount);
        if (quantity !== undefined) product.quantity = Number(quantity);

        // Handle Images (Agar file upload hui hai)
        if (req.files) {
            if (req.files.mainImage) {
                product.mainImage = `/${req.files.mainImage[0].path.replace(/\\/g, "/")}`;
            }

            if (req.files.productImages) {
                const newImages = req.files.productImages.map(file => `/${file.path.replace(/\\/g, "/")}`);
                // Purani images ko replace kar rahe hain
                product.productImages = newImages; 
            }
        }

        product.updatedBy = req.user._id;

        const updatedProduct = await product.save();

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            data: updatedProduct
        });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(400).json({ success: false, message: 'Product name already exists' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Delete a Product
// @route   DELETE /api/products/deleteProduct/:PRODUCT_ID
// @access  Private (Admin or Product Owner Vendor)
export const deleteProduct = async (req, res) => {
    try {
        const product = await Product.findById(req.params.PRODUCT_ID);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        // --- OWNERSHIP CHECK ---
        if (req.user.role !== 'admin' && product.createdBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({ success: false, message: 'Not authorized to delete this product. You are not the owner.' });
        }

        await product.deleteOne();

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Create or Update Product Review
// @route   POST /api/products/reviews/:PRODUCT_ID
// @access  Private/Customer
export const createProductReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        // Basic validation
        if (!rating || !comment) {
            return res.status(400).json({ success: false, message: 'Please provide rating and comment' });
        }

        const product = await Product.findById(req.params.PRODUCT_ID);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        // Check karo ki kya is user ne pehle se review diya hua hai
        const alreadyReviewed = product.reviews.find(
            (review) => review.user_id.toString() === req.user._id.toString()
        );

        if (alreadyReviewed) {
            // Agar pehle se review hai, toh usko UPDATE kar do
            alreadyReviewed.rating = Number(rating);
            alreadyReviewed.comment = comment;
        } else {
            // Agar nahi hai, toh ek naya review object banakar array mein PUSH kar do
            const review = {
                user_id: req.user._id,
                rating: Number(rating),
                comment: comment
            };
            product.reviews.push(review);
        }

        // Database mein poora product wapas save kar do (Mongoose array changes auto-detect kar lega)
        await product.save();

        res.status(201).json({
            success: true,
            message: alreadyReviewed ? 'Review updated successfully' : 'Review added successfully',
            data: product.reviews
        });

    } catch (error) {
        // Mongoose validation error catch (e.g. rating > 5)
        if (error.name === 'ValidationError') {
            return res.status(400).json({ success: false, message: 'Rating must be between 1 and 5' });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};
