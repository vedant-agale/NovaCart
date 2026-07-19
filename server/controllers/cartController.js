import Cart from '../models/cartModel.js';
import Product from '../models/productModel.js';

// @desc    Add Product to Cart
// @route   POST /api/cart/addToCart
// @access  Private/Customer
export const addToCart = async (req, res) => {
    try {
        const { product_id, quantity } = req.body;

        // 1. Basic Validations
        if (!product_id || !quantity) {
            return res.status(400).json({ success: false, message: 'Product ID and quantity are required' });
        }

        if (quantity < 1) {
            return res.status(400).json({ success: false, message: 'Quantity must be at least 1' });
        }

        // 2. Product aur uska current stock check karna
        const product = await Product.findById(product_id);

        if (!product) {
            return res.status(404).json({ success: false, message: 'Product not found' });
        }

        if (!product.isAvailable) {
            return res.status(400).json({ success: false, message: 'Product is currently inactive or unavailable' });
        }

        if (quantity > product.quantity) {
            return res.status(400).json({ success: false, message: `Only ${product.quantity} items left in stock` });
        }

        // 3. User ka existig cart dhoondhna
        let cart = await Cart.findOne({ user_id: req.user._id });

        // Agar user ka cart nahi bana hai, toh naya cart banao
        if (!cart) {
            cart = await Cart.create({
                user_id: req.user._id,
                products: [{ product_id, quantity }]
            });

            return res.status(200).json({ success: true, message: 'Product added to new cart', data: cart });
        }

        // 4. Agar cart pehle se hai, toh check karo kya product already array mein hai
        const existingProductIndex = cart.products.findIndex(
            (item) => item.product_id.toString() === product_id.toString()
        );

        if (existingProductIndex > -1) {
            // Product pehle se hai, uski quantity increase karo
            const newQuantity = cart.products[existingProductIndex].quantity + quantity;

            // Max stock check (Purani qty + Nayi qty available stock se zyada na ho jaye)
            if (newQuantity > product.quantity) {
                return res.status(400).json({ success: false, message: `Cannot add more. Stock limit exceeded. Only ${product.quantity} left.` });
            }

            cart.products[existingProductIndex].quantity = newQuantity;
        } else {
            // Naya product array mein daalo
            cart.products.push({ product_id, quantity });
        }

        // Database save karna
        await cart.save();

        res.status(200).json({
            success: true,
            message: 'Product added to cart successfully',
            data: cart
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get Logged-in User's Cart
// @route   GET /api/cart/getCart
// @access  Private/Customer
export const getCart = async (req, res) => {
    try {
        // User ka cart dhoondho aur products array ke andar jo product_id hai usko real product se replace (populate) karo
        const cart = await Cart.findOne({ user_id: req.user._id })
            .populate('products.product_id', 'name price discount mainImage quantity isAvailable');

        if (!cart) {
            return res.status(200).json({ success: true, message: 'Your cart is empty', data: null });
        }

        let cartTotal = 0;
        let finalProducts = [];

        // Loop lagakar har item ka price calculate karo
        cart.products.forEach(item => {
            // Check if product still exists in database (kabhi kabhi Admin product delete kar deta hai)
            if (item.product_id) {
                // Discount calculation: (Price * Discount) / 100
                const discountAmount = (item.product_id.price * item.product_id.discount) / 100;
                const finalPrice = item.product_id.price - discountAmount;

                // Quantity se multiply karke grand total mein jodo
                cartTotal += finalPrice * item.quantity;

                finalProducts.push(item);
            }
        });

        res.status(200).json({
            success: true,
            data: {
                _id: cart._id,
                user_id: cart.user_id,
                products: finalProducts, // Cleaned products array
                totalBill: Math.round(cartTotal) // Decimals hatane ke liye round-off
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Remove Item from Cart
// @route   DELETE /api/cart/removeFromCart/:PRODUCT_ID
// @access  Private/Customer
export const removeFromCart = async (req, res) => {
    try {
        const cart = await Cart.findOne({ user_id: req.user._id });

        if (!cart) {
            return res.status(404).json({ success: false, message: 'Cart not found' });
        }

        // Javascript Filter: Wahi items array mein rakho jinki ID parameter wali ID se match NAHI karti
        cart.products = cart.products.filter(
            (item) => item.product_id.toString() !== req.params.PRODUCT_ID.toString()
        );

        // Updated array ko wapas database mein save kar do
        await cart.save();

        res.status(200).json({
            success: true,
            message: 'Product removed from cart',
            data: cart
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};