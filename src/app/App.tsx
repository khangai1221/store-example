import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeaturedProducts } from './components/FeaturedProducts';
import { TrendingProducts } from './components/TrendingProducts';
import { Categories } from './components/Categories';
import { CTASection } from './components/CTASection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <FeaturedProducts />
        <TrendingProducts />
        <Categories />
        <CTASection />
      </main>
      <Footer />
    </div>
  );
}
