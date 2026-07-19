import { useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useDispatch, useSelector } from 'react-redux';
import { registerUser, clearError } from '../../store/slices/authSlice';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import ThemeToggle from '../../components/ThemeToggle';

const registerSchema = z.object({
  name: z.string().min(2, { message: "Name is too short" }),
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
  confirmPassword: z.string()
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
});

const Register = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { isLoading, user, error } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(registerSchema),
  });

  // Old useEffect ko hata dena
  useEffect(() => {
    dispatch(clearError());
  }, [dispatch]);

  const onSubmit = (data) => {
    const { confirmPassword, ...registerData } = data;

    dispatch(registerUser(registerData))
      .unwrap()
      .then(() => {
        navigate('/login'); // Success hone par Login page pe phek dega
      })
      .catch((err) => {
        console.log("Register Error:", err);
      });
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute top-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-purpleAccent/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] bg-blueAccent/20 rounded-full blur-[120px] mix-blend-multiply dark:mix-blend-screen opacity-50 animate-pulse" />

      <div className="absolute top-6 right-6">
        <ThemeToggle />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md bg-white/60 dark:bg-darkCard/60 backdrop-blur-2xl border border-gray-200 dark:border-gray-800 rounded-3xl p-8 shadow-2xl z-10"
      >
        <div className="text-center mb-8">
          <h2 className="text-3xl font-heading font-bold mb-2">
            Join NovaCart
          </h2>
          <p className="text-gray-500 dark:text-gray-400 text-sm">
            Create an account to experience premium shopping.
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-sm font-medium text-center border border-red-100 dark:border-red-900/50">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Full Name"
            placeholder="John Doe"
            {...register("name")}
            error={errors.name}
          />

          <Input
            label="Email Address"
            placeholder="you@example.com"
            type="email"
            {...register("email")}
            error={errors.email}
          />

          <Input
            label="Password"
            placeholder="••••••••"
            type="password"
            {...register("password")}
            error={errors.password}
          />

          <Input
            label="Confirm Password"
            placeholder="••••••••"
            type="password"
            {...register("confirmPassword")}
            error={errors.confirmPassword}
          />

          <div className="pt-4">
            <Button type="submit" isLoading={isLoading}>
              Create Account
            </Button>
          </div>
        </form>

        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-6">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-semibold text-black dark:text-white hover:text-purpleAccent transition-colors"
          >
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
};

export default Register;