import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import path from 'path'; // <-- 1. Path module import karo (Node.js builtin hai)
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js'; // <-- 1. Route import karo
import userRoutes from './routes/userRoutes.js'; // <-- 2. User route import karo
import brandRoutes from './routes/brandRoutes.js'; // <-- 3. Brand route import karo
import categoryRoutes from './routes/categoryRoutes.js'; // <-- 4. Category route import karo
import productRoutes from './routes/productRoutes.js'; // <-- 5. Product route import karo
import cartRoutes from './routes/cartRoutes.js'; // <-- 6. Cart route import karo
import orderRoutes from './routes/orderRoutes.js'; // <-- 7. Order route import karo
import dashboardRoutes from './routes/dashboardRoutes.js';  // <-- 8. Dashboard analysis ke liye

dotenv.config();
connectDB();
const app = express();

app.use(express.json());
app.use(cors());

// Basic route (purana wala)
app.get('/', (req, res) => {
  res.send('NovaCart Backend is Running! 🚀');
});

// API Routes Mount kar rahe hain
app.use('/api/auth', authRoutes); // <-- 2. Is prefix ke sath routes ko link karo
app.use('/api/users', userRoutes); // <-- 3. User routes ko mount karo
app.use('/api/brands', brandRoutes); // <-- 4. Brand routes ko mount karo
app.use('/api/categories', categoryRoutes); // <-- 5. Category routes ko mount karo
app.use('/api/products', productRoutes); // <-- 6. Product routes ko mount karo
app.use('/api/cart', cartRoutes); // <-- 7. Cart routes ko mount karo
app.use('/api/orders', orderRoutes); // <-- 8. Order routes ko mount karo
app.use('/api/dashboard', dashboardRoutes); //<-- 8. Dashboard analysis ke liye

// <-- 2. Uploads folder ko static banana -->
// __dirname ES6 modules mein default available nahi hota, isliye ise path.resolve() se nikala jata hai
const __dirname = path.resolve();
app.use('/uploads', express.static(path.join(__dirname, '/uploads')));

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});