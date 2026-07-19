import User from '../models/userModel.js';

// @desc    Get all users (Admin only)
// @route   GET /api/users/getAllUsers
// @access  Private/Admin
export const getAllUsers = async (req, res) => {
    try {
        // Database se saare users fetch karo, par unke passwords remove kar do (select('-password'))
        const users = await User.find({}).select('-password');

        res.status(200).json({
            success: true,
            message: 'Users fetched successfully',
            count: users.length,
            data: users
        });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// @desc    Upload profile image
// @route   PUT /api/users/uploadProfileImage
// @access  Private (Logged-in users only)
export const uploadProfileImage = async (req, res) => {
    try {
        // req.user pichle 'protect' middleware se aayega
        const user = await User.findById(req.user._id);

        if (user) {
            // req.file Multer middleware se aati hai. Yahan file ka path hota hai.
            if (req.file) {
                // Backslashes (\) ko Forward slashes (/) mein convert kar rahe hain (Windows paths fix karne ke liye)
                user.profileImage = `/${req.file.path.replace(/\\/g, "/")}`;
            } else {
                return res.status(400).json({ success: false, message: 'No image file provided' });
            }

            // Database mein update save karo
            const updatedUser = await user.save();

            res.status(200).json({
                success: true,
                message: 'Profile image updated successfully',
                data: {
                    profileImage: updatedUser.profileImage
                }
            });
        } else {
            res.status(404).json({ success: false, message: 'User not found' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });

  if (user && (await user.matchPassword(password))) {
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      isAdmin: user.isAdmin, // <--- YE FIELD ZAROORI HAI
      token: generateToken(user._id),
    });
  } else {
    res.status(401).json({ message: 'Invalid email or password' });
  }
};