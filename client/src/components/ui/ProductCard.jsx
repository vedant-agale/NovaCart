import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiShoppingBag, FiHeart } from 'react-icons/fi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/slices/cartSlice';
import API from "../../services/api";
import toast from "react-hot-toast";

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();

  const handleAddToCart = async () => {
  try {
    await API.post("/cart/addToCart", {
      product_id: product.id,
      quantity: 1,
    });

    dispatch(addToCart(product));
    toast.success("Added to cart");
  } catch (error) {
    toast.error(error.response?.data?.message || "Failed to add cart");
  }
};

  return (
    <motion.div
      whileHover={{ y: -8 }}
      className="group relative flex flex-col bg-white dark:bg-darkCard rounded-3xl border border-gray-200 dark:border-gray-800 overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-purpleAccent/10 transition-all duration-300"
    >
      <button className="absolute top-4 right-4 z-10 p-2.5 rounded-full bg-white/70 dark:bg-black/50 backdrop-blur-md text-gray-500 hover:text-red-500 transition-colors">
        <FiHeart size={18} />
      </button>

      <Link
        to={`/product/${product.id}`}
        className="relative h-64 overflow-hidden bg-gray-100 dark:bg-black"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
      </Link>

      <div className="p-6 flex flex-col flex-grow">
        <span className="text-xs font-semibold text-purpleAccent tracking-wider uppercase mb-2">
          {product.category}
        </span>

        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-heading font-bold text-gray-900 dark:text-white mb-2 line-clamp-1 group-hover:text-blueAccent transition-colors">
            {product.name}
          </h3>
        </Link>

        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4 line-clamp-2">
          {product.description}
        </p>

        <div className="mt-auto flex items-center justify-between">
          <span className="text-xl font-bold text-gray-900 dark:text-white">
            ₹{product.price}
          </span>

          <button
            onClick={handleAddToCart}
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gray-900 dark:bg-white text-white dark:text-black hover:bg-purpleAccent dark:hover:bg-purpleAccent hover:text-white transition-colors"
          >
            <FiShoppingBag size={18} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;