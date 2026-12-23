import Layout from '../components/Layout';
import HeroSection from '../components/HeroSection';
import BrandStory from '../components/BrandStory';
import FeaturedProducts from '../components/FeaturedProducts';
import Testimonials from '../components/Testimonials';

const HomePage = () => {
  return (
    <Layout>
      <HeroSection />
      <BrandStory />
      <FeaturedProducts />
      <Testimonials />
    </Layout>
  );
};

export default HomePage;
