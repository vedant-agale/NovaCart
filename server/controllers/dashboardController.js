import User from '../models/userModel.js';
import Product from '../models/productModel.js';
import Order from '../models/orderModel.js';

// @desc    Get Dashboard Statistics
// @route   GET /api/dashboard/stats
// @access  Private/Admin
export const getDashboardStats = async (req, res) => {
    try {
        // 1. Basic Counts (Bohat fast queries)
        // Sirf 'customer' role walo ko gino, admin/vendor ko nahi
        const totalUsers = await User.countDocuments({ role: 'customer' }); 
        const totalProducts = await Product.countDocuments();
        const totalOrders = await Order.countDocuments();

        // 2. Revenue Calculation using MongoDB Aggregation
        const revenueData = await Order.aggregate([
            { 
                // Step A: Wahi order uthao jo Cancel nahi hue hain
                $match: { orderStatus: { $ne: 'Cancelled' } } 
            },
            {
                // Step B: Sabko ek group mein dalo (_id: null) aur unka totalAmount jod do
                $group: { 
                    _id: null, 
                    totalRevenue: { $sum: '$totalAmount' } 
                }
            }
        ]);

        // Agar database mein koi order nahi hoga toh array empty aayega, isliye default 0 set kiya hai
        const totalRevenue = revenueData.length > 0 ? revenueData[0].totalRevenue : 0;

        // 3. Response bhejna
        res.status(200).json({
            success: true,
            message: 'Dashboard stats fetched successfully',
            data: {
                totalUsers,
                totalProducts,
                totalOrders,
                totalRevenue: Math.round(totalRevenue)
            }
        });

    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};