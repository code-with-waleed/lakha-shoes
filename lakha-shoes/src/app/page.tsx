import Link from 'next/link';
import HeroSlider from '@/components/HeroSlider';
import ProductCarousel from '@/components/ProductCarousel';
import Newsletter from '@/components/Newsletter';
import { getNewArrivals, getFeaturedProducts, getSaleProducts, categories, formatPrice } from '@/lib/products';

const features = [
  { icon: '🚚', title: 'Free Delivery', desc: 'On orders above Rs. 3,000' },
  { icon: '↩️', title: 'Easy Returns', desc: '7-day return policy' },
  { icon: '✨', title: 'Premium Quality', desc: 'Handcrafted with care' },
  { icon: '💬', title: '24/7 Support', desc: 'We are here to help' },
];

export default function Home() {
  const newArrivals = getNewArrivals();
  const bestSellers = getFeaturedProducts();
  const saleProducts = getSaleProducts();

  return (
    <>
      <HeroSlider />

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-primary text-center mb-10">
            Shop by Category
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-4 sm:gap-6">
            {categories.slice(0, 6).map((cat) => (
              <Link
                key={cat.id}
                href={`/category/${cat.slug}`}
                className="group text-center"
              >
                <div className="aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-2.5 shadow-sm group-hover:shadow-md transition-shadow">
                  <div
                    className="w-full h-full bg-cover bg-center group-hover:scale-105 transition-transform duration-300"
                    style={{ backgroundImage: `url(${cat.image})` }}
                  />
                </div>
                <span className="text-xs sm:text-sm font-medium text-gray-800 group-hover:text-accent-dark transition-colors">
                  {cat.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ProductCarousel products={newArrivals} title="New Arrivals" />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="relative rounded-2xl overflow-hidden bg-gradient-to-r from-accent to-accent-dark h-[300px] sm:h-[400px]">
            <div className="absolute inset-0 bg-black/20" />
            <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-6">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                Summer Sale
              </h2>
              <p className="text-lg sm:text-xl text-white/80 mt-3">
                Up to 40% off on selected styles
              </p>
              <Link
                href="/category/sandals"
                className="mt-6 inline-flex items-center px-8 py-3 bg-white text-primary font-semibold rounded-full hover:bg-gray-100 transition-colors"
              >
                Shop the Sale
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <ProductCarousel products={bestSellers} title="Best Sellers" />
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            <Link href="/category/sneakers" className="relative h-64 sm:h-80 rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: 'url(/656025275_18016335608821763_5527544553500755927_n.jpg)' }}
              />
              <div className="relative z-20 h-full flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-white">Sneaker Edit</h3>
                <p className="text-sm text-white/70 mt-1">Shop the latest sneakers</p>
              </div>
            </Link>
            <Link href="/category/formal" className="relative h-64 sm:h-80 rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: 'url(/670269410_18077127335450293_7161476779507584400_n.jpg)' }}
              />
              <div className="relative z-20 h-full flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-white">Formal Collection</h3>
                <p className="text-sm text-white/70 mt-1">Dress to impress</p>
              </div>
            </Link>
            <Link href="/category/sandals" className="relative h-64 sm:h-80 rounded-2xl overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10" />
              <div className="absolute inset-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-500"
                style={{ backgroundImage: 'url(/649215314_17885177937356040_3634028559844785988_n.jpg)' }}
              />
              <div className="relative z-20 h-full flex flex-col justify-end p-6">
                <h3 className="text-xl font-bold text-white">Summer Edit</h3>
                <p className="text-sm text-white/70 mt-1">Sandals & slides</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-8">
            {features.map((f) => (
              <div key={f.title} className="text-center">
                <div className="text-3xl sm:text-4xl mb-2">{f.icon}</div>
                <h3 className="text-sm font-semibold text-primary">{f.title}</h3>
                <p className="text-xs text-muted mt-1">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Newsletter />
    </>
  );
}
