import mongoose from 'mongoose';

// Reviews ke liye ek chota Schema (Jo product ke andar embed hoga)
const reviewSchema = new mongoose.Schema(
    {
        user_id: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String, required: true },
    },
    { timestamps: true }
);

// Main Product Schema
const productSchema = new mongoose.Schema(
    {
        name: { type: String, required: true, unique: true },
        description: { type: String, required: true },

        // Relational References
        category_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Category', required: true },
        brand_id: { type: mongoose.Schema.Types.ObjectId, ref: 'Brand', required: true },

        // Pricing & Stock
        price: { type: Number, required: true, min: 1 },
        discount: { type: Number, default: 0, min: 0, max: 100 },
        quantity: { type: Number, required: true, min: 0 }, // 0 se kam nahi ho sakti

        // Images
        mainImage: { type: String, required: true },
        productImages: [{ type: String }], // Array of strings for multiple images

        // Status
        isAvailable: { type: Boolean, default: true },
        isFeatured: { type: Boolean, default: false },

        // Ownership (Admin or Vendor)
        createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },

        // Embedded Reviews
        reviews: [reviewSchema],
    },
    { timestamps: true }
);

// Mongoose Hook: Agar quantity 0 ho jaye, toh automatically isAvailable ko false kar do
productSchema.pre('save', function (next) {
    if (this.quantity <= 0) {
        this.isAvailable = false;
    } else {
        this.isAvailable = true;
    }
    next();
});

export default mongoose.model('Product', productSchema);