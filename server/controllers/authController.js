import User from '../models/userModel.js';
import generateToken from '../utils/generateToken.js';

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const registerUser = async (req, res) => {
    try {
        // Frontend se aane wale data (JSON) ko extract kar rahe hain
        const { name, email, password, contactNumber } = req.body;

        // 1. Basic Validation: Check if fields are empty
        if (!name || !email || !password) {
            return res.status(400).json({ success: false, message: 'Please add all required fields' });
        }

        // 2. Check if user already exists (duplicate email check)
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists with this email' });
        }

        // 3. Create User in Database
        // Password hashing automatically "userModel.js" ke pre('save') hook se ho jayegi
        const user = await User.create({
            name,
            email,
            password,
            contactNumber,
            // Role default 'customer' set hai model mein
        });

        // 4. Send Response back to frontend
        if (user) {
            res.status(201).json({
                success: true,
                message: 'User registered successfully',
                data: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    token: generateToken(user._id), // Yahan token attach kar rahe hain
                },
            });
        } else {
            res.status(400).json({ success: false, message: 'Invalid user data received' });
        }
    } catch (error) {
        // Agar koi system error aaya toh
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Auth user & get token (Login)
// @route   POST /api/auth/login
// @access  Public
export const loginUser = async (req, res) => {
    try {
        // 1. Frontend se email aur password nikalna
        const { email, password } = req.body;

        // 2. Validation: Check if fields are empty
        if (!email || !password) {
            return res.status(400).json({ success: false, message: 'Please provide email and password' });
        }

        // 3. Database mein user ko email ke through dhoondhna
        const user = await User.findOne({ email });

        // 4. Agar user nahi mila
        if (!user) {
            return res.status(401).json({ success: false, message: 'Invalid email or password' });
        }

        // 5. Client Requirement: Check if user is active
        if (!user.isActive) {
            return res.status(403).json({ success: false, message: 'Your account has been deactivated. Please contact admin.' });
        }

        // 6. Password match karna (User model ka custom method call kar rahe hain)
        const isMatch = await user.matchPassword(password);

        if (isMatch) {
            // Agar password sahi hai toh response do
            res.status(200).json({
                success: true,
                message: 'Login successful',
                data: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    token: generateToken(user._id), // Naya token bhej rahe hain
                },
            });
        } else {
            // Password galat hone par
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Get logged-in user information
// @route   GET /api/auth/getUserInfo
// @access  Private (Sirf logged-in users ke liye)
export const getUserInfo = async (req, res) => {
    try {
        // Hume database call karne ki zaroorat nahi hai kyunki 'protect' middleware ne 
        // pehle hi req.user mein data attach kar diya hai!
        const user = req.user;

        if (user) {
            res.status(200).json({
                success: true,
                data: {
                    _id: user._id,
                    name: user.name,
                    email: user.email,
                    contactNumber: user.contactNumber,
                    role: user.role,
                    profileImage: user.profileImage,
                },
            });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};