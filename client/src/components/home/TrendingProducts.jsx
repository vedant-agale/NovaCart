import { motion } from 'framer-motion';
import ProductCard from '../ui/ProductCard';

const dummyProducts = [
  {
    id: "p1",
    name: "Aura Studio 3",
    description: "Visually stunning Bluetooth speaker with ambient light.",
    price: 299.00,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p2",
    name: "Minimalist Mechanical Keyboard",
    description: "Premium tactile feedback with aerospace-grade aluminum body.",
    price: 159.00,
    category: "Tech",
    image: "https://images.unsplash.com/photo-1595225476474-87563907a212?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p3",
    name: "Chronograph Obsidian",
    description: "Matte black luxury timepiece with sapphire crystal.",
    price: 450.00,
    category: "Watches",
    image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: "p4",
    name: "Noise Cancelling Headphones",
    description: "Industry leading noise cancellation with high-res audio.",
    price: 349.00,
    category: "Audio",
    image: "https://images.unsplash.com/photo-1618366712010-f4ae9c647dcb?q=80&w=600&auto=format&fit=crop"
  }
];

const TrendingProducts = () => {
  return (
    <section className="py-24 bg-gray-50/50 dark:bg-black/20 border-y border-gray-200 dark:border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-4xl font-heading font-bold mb-4"
          >
            Trending Now
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-500 dark:text-gray-400"
          >
            Our most popular premium products, hand-selected for the modern lifestyle.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {dummyProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrendingProducts;