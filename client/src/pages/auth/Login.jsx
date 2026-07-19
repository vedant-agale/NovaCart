import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { loginUser, clearError } from '../../store/slices/authSlice';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import ThemeToggle from '../../components/ThemeToggle';

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Redux state se loading aur user details uthana
  const { isLoading, user, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(loginSchema),
  });

  // Old useEffect ko hata dena jo navigate karta tha
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const onSubmit = (data) => {
    dispatch(loginUser(data))
      .unwrap() // API call finish hone ka wait karega
      .then(() => {
        navigate('/'); // Success hote hi turant Home par bhej dega
      })
      .catch((err) => {
        console.log("Login Error:", err);
      });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute top-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-purpleAccent/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50 animate-pulse" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-blueAccent/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50" />

      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="w-full max-w-md bg-white/60 dark:bg-darkCard/60 backdrop-blur-2xl border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-2xl z-10"
      >
        <div className="text-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-gradient-to-br from-blueAccent to-purpleAccent text-white font-bold text-2xl shadow-lg mb-6"
          >
            N
          </Link>
          <h2 className="text-3xl font-heading font-bold mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Enter your details to access your premium account.
          </p>
        </div>

        {/* Backend Error Display */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium text-center border border-red-100 dark:border-red-900/50">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Email Address"
            placeholder="you@example.com"
            type="email"
            {...register("email")}
            error={errors.email}
          />

          <div className="space-y-1">
            <Input
              label="Password"
              placeholder="••••••••"
              type="password"
              {...register("password")}
              error={errors.password}
            />
            <div className="flex justify-end">
              <Link
                to="/forgot-password"
                className="text-xs font-medium text-purpleAccent hover:text-blueAccent transition-colors"
              >
                Forgot Password?
              </Link>
            </div>
          </div>

          <div className="pt-2">
            <Button type="submit" isLoading={isLoading}>
              Sign In
            </Button>
          </div>
        </form>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-black dark:text-white hover:text-purpleAccent transition-colors"
          >
            Create one
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Login;