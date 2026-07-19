import Order from '../models/orderModel.js';
import Cart from '../models/cartModel.js';
import Product from '../models/productModel.js';

// @desc    Place a new Order (Checkout)
// @route   POST /api/orders/placeOrder
// @access  Private/Customer
export const placeOrder = async (req, res) => {
    try {
        const { shippingAddress, paymentMethod } = req.body;

        if (!shippingAddress) {
            return res.status(400).json({
                success: false,
                message: 'Shipping address is required'
            });
        }

        // User Cart
        const cart = await Cart.findOne({ user_id: req.user._id })
            .populate(
                'products.product_id',
                'name price discount mainImage quantity isAvailable'
            );

        if (!cart || cart.products.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'Your cart is empty'
            });
        }

        let orderItems = [];
        let totalAmount = 0;

        for (let item of cart.products) {
            const product = item.product_id;

            if (!product.isAvailable || product.quantity < item.quantity) {
                return res.status(400).json({
                    success: false,
                    message: `Product ${product.name} is out of stock or unavailable right now. Please remove it from cart.`
                });
            }

            const discountAmount = (product.price * product.discount) / 100;
            const finalPrice = product.price - discountAmount;

            totalAmount += finalPrice * item.quantity;

            orderItems.push({
    product_id: product._id,
    name: product.name,

    // dono support karega
    mainImage: product.mainImage || product.image,

    price: finalPrice,
    quantity: item.quantity
});
        }

        const order = await Order.create({
            user_id: req.user._id,
            orderItems,
            shippingAddress,
            paymentMethod: paymentMethod || 'Cash on Delivery',
            totalAmount: Math.round(totalAmount)
        });

        // Reduce Product Stock
        for (let item of orderItems) {
            await Product.findByIdAndUpdate(
                item.product_id,
                {
                    $inc: {
                        quantity: -item.quantity
                    }
                },
                { new: true }
            );
        }

        // Empty Cart
        await Cart.findOneAndDelete({
            user_id: req.user._id
        });

        res.status(201).json({
            success: true,
            message: 'Order placed successfully',
            data: order
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// ======================================================
// @desc    Create new Order (Direct API)
// @route   POST /api/orders
// @access  Private
// ======================================================
export const createOrder = async (req, res) => {
    try {
        const {
            orderItems,
            shippingAddress,
            paymentMethod,
            totalPrice
        } = req.body;

        if (!orderItems || orderItems.length === 0) {
            return res.status(400).json({
                success: false,
                message: 'No order items'
            });
        }

        const order = new Order({
            user_id: req.user._id,
            orderItems,
            shippingAddress,
            paymentMethod: paymentMethod || 'Cash on Delivery',
            totalAmount: totalPrice
        });

        const createdOrder = await order.save();

        res.status(201).json({
            success: true,
            message: 'Order created successfully',
            data: createdOrder
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get logged in user's orders
// @route   GET /api/orders/getMyOrders
// @access  Private/Customer
export const getMyOrders = async (req, res) => {
    try {

        const orders = await Order.find({
            user_id: req.user._id
        }).sort({
            createdAt: -1
        });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Get all orders
// @route   GET /api/orders/getAllOrders
// @access  Private/Admin
export const getAllOrders = async (req, res) => {
    try {

        const orders = await Order.find()
            .populate('user_id', 'name email contactNumber')
            .sort({
                createdAt: -1
            });

        res.status(200).json({
            success: true,
            count: orders.length,
            data: orders
        });

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// @desc    Update Order Status & Payment Status
// @route   PUT /api/orders/updateOrderStatus/:ORDER_ID
// @access  Private (Admin & Vendor)
export const updateOrderStatus = async (req, res) => {
    try {

        const {
            orderStatus,
            paymentStatus
        } = req.body;

        const order = await Order.findById(req.params.ORDER_ID);

        if (!order) {
            return res.status(404).json({
                success: false,
                message: 'Order not found'
            });
        }

        if (
            order.orderStatus === 'Delivered' &&
            orderStatus !== 'Delivered'
        ) {
            return res.status(400).json({
                success: false,
                message:
                    'Order has already been delivered. Cannot change status backwards.'
            });
        }

        if (orderStatus) {
            order.orderStatus = orderStatus;
        }

        if (paymentStatus) {
            order.paymentStatus = paymentStatus;
        }

        order.updatedBy = req.user._id;

        const updatedOrder = await order.save();

        res.status(200).json({
            success: true,
            message: 'Order status updated successfully',
            data: updatedOrder
        });

    } catch (error) {

        if (error.name === 'ValidationError') {
            return res.status(400).json({
                success: false,
                message: 'Invalid status value provided'
            });
        }

        res.status(500).json({
            success: false,
            message: error.message
        });
    }
};

// Get Dashboard Stats
export const getDashboardStats = async (req, res) => {
  try {
    const orders = await Order.find({});
    const totalOrders = orders.length;
    const totalSales = orders.reduce((acc, order) => acc + order.totalPrice, 0);
    
    res.json({ totalOrders, totalSales });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};