import Hero from '../components/home/Hero';
import FeaturedCategories from '../components/home/FeaturedCategories';
import TrendingProducts from '../components/home/TrendingProducts';

const Home = () => {
  return (
    <div className="flex flex-col w-full pb-20">
      {/* Phase 4 Part 1 */}
      <Hero />
      
      {/* Phase 4 Part 2 */}
      <FeaturedCategories />
      <TrendingProducts />
    </div>
  );
};

export default Home;