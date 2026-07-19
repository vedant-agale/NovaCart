import jwt from 'jsonwebtoken';

// User ki "_id" pass karenge token banane ke liye
const generateToken = (id) => {
    // jwt.sign() token banata hai. Isme 3 cheezein jati hain: Payload (data), Secret Key, aur Options (Expiry)
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d', // Token 30 din baad expire ho jayega
    });
};

export default generateToken;