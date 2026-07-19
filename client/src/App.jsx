import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { ThemeProvider } from './contexts/ThemeContext';
import MainLayout from './layouts/MainLayout';

// Pages
import Home from './pages/Home';
import Products from './pages/Products'; // <-- YEH MISSING THA
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';
import Checkout from './pages/Checkout';
import ProtectedRoute from './components/ProtectedRoute';
import Profile from './pages/Profile';
import Cart from "./pages/Cart";
import MyOrders from './pages/MyOrders';
import AdminRoute from './components/AdminRoute';
import AdminDashboard from './pages/AdminDashboard';
import AdminProducts from './pages/AdminProducts';
import AdminOrders from './pages/AdminOrders';
import AdminUsers from './pages/AdminUsers';

function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <Toaster position="bottom-right" />

        <Routes>
          {/* Main Layout Wraps Public Pages */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/products" element={<MainLayout><Products /></MainLayout>} /> {/* <-- YEH BHI MISSING THA */}

          {/* Auth Routes (No Navbar/Footer) */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          {/* Protected Checkout */}
          <Route 
            path="/checkout"  
            element={
              <ProtectedRoute>
                <MainLayout><Checkout /></MainLayout>
              </ProtectedRoute>
            } 
          />
          <Route path="/profile" element={<MainLayout><Profile /></MainLayout>} />
        
          <Route path="/cart" element={<MainLayout><Cart /></MainLayout>} />

          <Route path="/my-orders" element={<MainLayout><MyOrders /></MainLayout>} />

          <Route path="/admin" element={<AdminRoute />}>
          <Route path="dashboard" element={<AdminDashboard />} />
          <Route path="products" element={<AdminProducts />} />
          <Route path="orders" element={<AdminOrders />} />
          <Route path="users" element={<AdminUsers />} />
</Route>
        </Routes>

      </BrowserRouter>
    </ThemeProvider>
  );
}

export default App;