import jwt from 'jsonwebtoken';
import User from '../models/userModel.js';

// "protect" naam ka middleware bana rahe hain
export const protect = async (req, res, next) => {
    let token;

    // Check karte hain ki headers mein 'Authorization' hai aur wo 'Bearer' se shuru hota hai
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
        try {
            // Token string hoti hai "Bearer eyJhb...", split karke array banayenge aur 2nd item lenge
            token = req.headers.authorization.split(' ')[1];

            // Token verify kar rahe hain apne secret key ke sath
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Token valid hone par user ko database se dhoondho
            // .select('-password') ka matlab hai ki password field matt lana (security ke liye)
            req.user = await User.findById(decoded.id).select('-password');

            // Ticket sahi hai, bouncer ko bolo next step (Controller) par jaane de
            next();
        } catch (error) {
            console.error(error);
            // Agar token expire ho gaya hai ya galat hai
            res.status(401).json({ success: false, message: 'Not authorized, token failed or expired' });
        }
    }

    // Agar token bheja hi nahi gaya
    if (!token) {
        res.status(401).json({ success: false, message: 'Not authorized, no token' });
    }
};