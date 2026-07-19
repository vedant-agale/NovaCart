import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

// User ka blueprint (Schema) define kar rahe hain
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true, // Ek email se ek hi account banega
      lowercase: true, // "A@gmail.com" ko "a@gmail.com" kar dega
    },
    password: {
      type: String,
      required: true,
    },
    contactNumber: {
      type: String,
    },
    role: {
      type: String,
      enum: ['admin', 'vendor', 'customer'], // Sirf ye 3 roles allow honge
      default: 'customer',
    },
    address: {
      houseNumber: String,
      area: String,
      city: String,
      state: String,
      country: String,
      pincode: String,
    },
    profileImage: {
      type: String,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    emailVerified: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true, // Automatically createdAt aur updatedAt fields add karega
  }
);

// Mongoose Hook: Data save hone se thik pehle yeh function chalega
userSchema.pre('save', async function (next) {
  // Agar password modify nahi hua hai (jaise user ne sirf naam change kiya ho), toh aage badh jao
  if (!this.isModified('password')) {
    next();
  }

  // Password ko hash (encrypt) kar rahe hain
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Custom Method: Database wale password aur user ne jo login ke waqt dala hai, unhe compare karna
userSchema.methods.matchPassword = async function (enteredPassword) {
  return await bcrypt.compare(enteredPassword, this.password);
};

// Blueprint se actual Model banakar export kar rahe hain
const User = mongoose.model('User', userSchema);

export default User;