import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import Button from '../ui/Button';
import { FiArrowRight } from 'react-icons/fi';

const Hero = () => {
  // Animation Variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } },
  };

  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden w-full">
      {/* Cinematic Background Glows */}
      <div className="absolute top-[10%] left-[20%] w-[500px] h-[500px] bg-purpleAccent/20 rounded-full blur-[150px] mix-blend-multiply dark:mix-blend-screen opacity-60 animate-pulse pointer-events-none" />
      <div className="absolute bottom-[10%] right-[20%] w-[400px] h-[400px] bg-blueAccent/20 rounded-full blur-[150px] mix-blend-multiply dark:mix-blend-screen opacity-60 pointer-events-none" />

      {/* Floating 3D Elements (Optional visual flair) */}
      <motion.div
        animate={{ y: [-20, 20, -20], rotate: [0, 10, -10, 0] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 left-1/4 w-12 h-12 rounded-xl bg-gradient-to-br from-white/40 to-white/10 dark:from-white/10 dark:to-white/5 backdrop-blur-md border border-white/20 shadow-xl hidden md:block"
      />
      <motion.div
        animate={{ y: [20, -20, 20], rotate: [0, -10, 10, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-1/3 right-1/4 w-16 h-16 rounded-full bg-gradient-to-br from-purpleAccent/30 to-blueAccent/30 backdrop-blur-3xl border border-white/10 shadow-2xl hidden md:block"
      />

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mt-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col items-center justify-center max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium bg-gray-100/80 dark:bg-darkCard/80 border border-gray-200 dark:border-gray-800 text-purpleAccent backdrop-blur-md shadow-sm">
              <span className="w-2 h-2 rounded-full bg-purpleAccent animate-ping" />
              Sell Is Live
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1 
            variants={itemVariants}
            className="text-5xl md:text-7xl lg:text-8xl font-heading font-extrabold tracking-tight mb-8 leading-tight text-gray-900 dark:text-white"
          >
            Experience <br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blueAccent via-purpleAccent to-blueAccent bg-300% animate-gradient">
              Luxury Shopping
            </span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p 
            variants={itemVariants}
            className="text-lg md:text-xl text-gray-600 dark:text-gray-400 mb-10 max-w-2xl font-sans"
          >
            Discover handpicked premium products curated just for you. Seamless, fast, and designed with a cinematic touch.
          </motion.p>

          {/* Call to Action Buttons */}
          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link to="/products" className="w-full sm:w-auto">
              <Button className="px-8 py-4 text-lg rounded-2xl flex items-center justify-center gap-2 group">
                Shop Collection 
                <FiArrowRight className="group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/categories" className="w-full sm:w-auto">
              <Button variant="outline" className="px-8 py-4 text-lg rounded-2xl bg-white/50 dark:bg-darkCard/50 backdrop-blur-md">
                Explore Categories
              </Button>
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
};

export default Hero;