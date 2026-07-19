// Rest operator (...roles) ka use karke hum multiple roles pass kar sakte hain (e.g., 'admin', 'vendor')
export const authorizeRoles = (...roles) => {
    // Yeh ek Express middleware function return karta hai
    return (req, res, next) => {
        // req.user humein pichle 'protect' middleware se mil gaya hai
        if (!req.user) {
            return res.status(401).json({ success: false, message: 'Not authenticated' });
        }

        // Agar user ka role allowed roles ki array mein nahi hai
        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                success: false,
                // Status 403 ka matlab 'Forbidden' (Mana hai)
                message: `Role: ${req.user.role} is not allowed to access this resource`
            });
        }

        // Agar role match ho gaya, toh agle step (Controller) par jao
        next();
    };
};