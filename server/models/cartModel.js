import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema(
    {
        user_id: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true,
            unique: true // Ek user ka sirf ek hi cart hoga
        },
        products: [
            {
                product_id: {
                    type: mongoose.Schema.Types.ObjectId,
                    ref: 'Product',
                    required: true
                },
                quantity: {
                    type: Number,
                    required: true,
                    min: 1 // Quantity kam se kam 1 honi chahiye
                }
            }
        ]
    },
    { timestamps: true }
);

export default mongoose.model('Cart', cartSchema);