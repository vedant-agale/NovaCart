import mongoose from 'mongoose';

const brandSchema = new mongoose.Schema(
    {
        brandName: {
            type: String,
            required: true,
            unique: true, // Koi duplicate brand nahi ban sakti
        },
        brandImage: {
            type: String, // Yahan image ka URL/path save hoga
        },
        isActive: {
            type: Boolean,
            default: true,
        },
        createdBy: {
            // Yeh ObjectId store karega, jo 'User' collection se mapped hoga
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },
        updatedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
        }
    },
    { timestamps: true }
);

export default mongoose.model('Brand', brandSchema);