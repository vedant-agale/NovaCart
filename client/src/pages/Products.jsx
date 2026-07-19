import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { fetchProducts } from '../store/slices/productSlice';
import ProductCard from '../components/ui/ProductCard';
import { FiLoader, FiAlertCircle } from 'react-icons/fi';

const Products = () => {
  const dispatch = useDispatch();
  const { items: products, isLoading, error } = useSelector(
    (state) => state.products
  );

  // Jaise hi page load ho, backend se products mangwa lo
  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="min-h-screen pt-10 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Page Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-gray-900 dark:text-white mb-4">
          All Products
        </h1>
        <p className="text-gray-500 dark:text-gray-400 max-w-2xl text-lg">
          Explore our complete collection of premium items. From minimalist tech
          to luxury accessories.
        </p>
      </div>

      {/* Loading State */}
      {isLoading && (
        <div className="flex flex-col items-center justify-center py-20 text-purpleAccent">
          <FiLoader className="animate-spin text-4xl mb-4" />
          <p className="text-gray-500 dark:text-gray-400 font-medium">
            Loading premium collection...
          </p>
        </div>
      )}

      {/* Error State */}
      {error && !isLoading && (
        <div className="flex flex-col items-center justify-center py-20 text-red-500">
          <FiAlertCircle className="text-5xl mb-4" />
          <p className="font-medium text-lg">{error}</p>
          <button
            onClick={() => dispatch(fetchProducts())}
            className="mt-6 px-6 py-2 rounded-full border border-red-200 dark:border-red-900/50 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          >
            Try Again
          </button>
        </div>
      )}

      {/* Products Grid */}
      {!isLoading && !error && (
        <>
          {/* Yahan hum check kar rahe hain ki items array mein data hai ya nahi */}
          {products && products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {products.map((product) => (
                <motion.div
                  key={product._id} // MongoDB ka unique ID
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                >
                  <ProductCard
                    product={{
                      id: product._id,
                      name: product.name,
                      description: product.description,
                      price: product.price,
                      category: product.category,
                      image:
                        product.image ||
                        'https://via.placeholder.com/600x400',
                    }}
                  />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-500">
              No products found.
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Products;