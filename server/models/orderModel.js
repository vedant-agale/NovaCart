import mongoose from 'mongoose';

const orderSchema = new mongoose.Schema(
    {
        user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },

        // Order Items (Snapshot of Cart)
        orderItems: [
            {
                product_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
                name: { type: String, required: true }, // Naam lock kar diya
                mainImage: { type: String, required: true }, // Image lock kar di
                price: { type: Number, required: true }, // Kharidte waqt ka final price lock kar diya
                quantity: { type: Number, required: true }
            }
        ],

        // Delivery Details
        shippingAddress: {
            houseNumber: { type: String, required: true },
            area: { type: String, required: true },
            city: { type: String, required: true },
            state: { type: String, required: true },
            pincode: { type: String, required: true }
        },

        // Payment Info
        paymentMethod: { type: String, required: true, default: 'Cash on Delivery' },
        paymentStatus: { type: String, enum: ['Pending', 'Completed', 'Failed'], default: 'Pending' },

        // Order Bill
        totalAmount: { type: Number, required: true },

        // Tracking Status
        orderStatus: { 
            type: String, 
            enum: ['Processing', 'Shipped', 'Delivered', 'Cancelled'], 
            default: 'Processing' 
        },

        // Audit (Kis vendor/admin ne ship kiya)
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
    },
    { timestamps: true }
);

export default mongoose.model('Order', orderSchema);