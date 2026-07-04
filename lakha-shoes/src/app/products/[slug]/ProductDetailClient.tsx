'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product, formatPrice, getAdminProducts, getRelatedProductsMerged } from '@/lib/products';
import { useCart } from '@/lib/cart-context';
import ProductCarousel from '@/components/ProductCarousel';

export default function ProductDetailClient({
  product: serverProduct,
  related: serverRelated,
  slug,
}: {
  product: Product | undefined;
  related: Product[];
  slug: string;
}) {
  const [product, setProduct] = useState<Product | undefined>(serverProduct);
  const [related, setRelated] = useState<Product[]>(serverRelated);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'description' | 'size-guide' | 'delivery'>('description');
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    if (!serverProduct) {
      const admin = getAdminProducts().find(p => p.slug === slug);
      if (admin) {
        setProduct(admin);
        setRelated(getRelatedProductsMerged(admin));
      }
    }
  }, [slug, serverProduct]);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-2">Product Not Found</h1>
        <Link href="/category/sneakers" className="text-accent-dark text-sm font-medium">Browse products</Link>
      </div>
    );
  }

  const variant = product.variants[selectedVariant];
  const images = variant?.images || [];

  const handleAddToCart = () => {
    if (!selectedSize) return;
    addItem(product, selectedVariant, selectedSize, quantity);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <nav className="flex items-center gap-2 text-xs text-muted mb-6">
        <Link href="/" className="hover:text-primary">Home</Link>
        <span>/</span>
        <Link href={`/category/${product.category}`} className="hover:text-primary capitalize">{product.category}</Link>
        <span>/</span>
        <span className="text-gray-900 font-medium">{product.name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
        <div>
          <div className="relative aspect-square bg-gray-100 rounded-2xl overflow-hidden mb-3">
            <Image
              src={images[selectedImage]?.src || ''}
              alt={images[selectedImage]?.alt || product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {product.isNew && (
              <span className="absolute top-4 left-4 bg-new text-white text-xs font-semibold px-3 py-1.5 rounded-full">New</span>
            )}
            {product.isSale && product.comparePrice && (
              <span className="absolute top-4 left-4 bg-sale text-white text-xs font-semibold px-3 py-1.5 rounded-full">Sale</span>
            )}
          </div>
          <div className="flex space-x-2 overflow-x-auto scrollbar-hide">
            {images.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setSelectedImage(i)}
                className={`relative w-16 h-16 sm:w-20 sm:h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 transition-all ${
                  i === selectedImage ? 'border-primary' : 'border-transparent hover:border-gray-300'
                }`}
              >
                <Image src={img.src} alt={img.alt} fill className="object-cover" sizes="80px" />
              </button>
            ))}
          </div>
        </div>

        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-primary">{product.name}</h1>
          <div className="flex items-center gap-2 mt-2">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((star) => (
                <svg key={star} className={`w-4 h-4 ${star <= Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="text-sm text-muted">({product.reviewCount} reviews)</span>
          </div>

          <div className="flex items-center gap-3 mt-4">
            <span className="text-2xl font-bold text-primary">{formatPrice(product.price)}</span>
            {product.comparePrice && (
              <>
                <span className="text-lg text-muted line-through">{formatPrice(product.comparePrice)}</span>
                <span className="bg-red-100 text-red-600 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                  {Math.round(((product.comparePrice - product.price) / product.comparePrice) * 100)}% OFF
                </span>
              </>
            )}
          </div>

          <p className="text-sm text-muted mt-4 leading-relaxed">{product.description}</p>

          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-2">Color: <span className="font-normal text-muted">{variant?.color}</span></h3>
            <div className="flex space-x-2">
              {product.variants.map((v, i) => (
                <button
                  key={v.color}
                  onClick={() => { setSelectedVariant(i); setSelectedImage(0); setSelectedSize(''); }}
                  className={`w-8 h-8 rounded-full border-2 transition-all ${
                    i === selectedVariant ? 'border-primary scale-110' : 'border-gray-200 hover:border-gray-400'
                  }`}
                  style={{ backgroundColor: v.colorHex }}
                  aria-label={v.color}
                />
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h3 className="text-sm font-semibold mb-2">Size: <span className="font-normal text-muted">{selectedSize || 'Select a size'}</span></h3>
            <div className="grid grid-cols-7 gap-2 max-w-xs">
              {variant?.sizes.map((s) => (
                <button
                  key={s.size}
                  onClick={() => s.inStock && setSelectedSize(s.size)}
                  disabled={!s.inStock}
                  className={`py-2 rounded-lg text-sm font-medium border transition-all ${
                    selectedSize === s.size
                      ? 'bg-primary text-white border-primary'
                      : s.inStock
                      ? 'border-gray-200 text-gray-700 hover:border-gray-400'
                      : 'border-gray-100 text-gray-300 line-through cursor-not-allowed'
                  }`}
                >
                  {s.size}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center border border-gray-200 rounded-full">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="w-10 h-10 flex items-center justify-center text-muted hover:text-primary text-lg">-</button>
              <span className="w-10 text-center text-sm font-medium">{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)} className="w-10 h-10 flex items-center justify-center text-muted hover:text-primary text-lg">+</button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={!selectedSize}
              className={`flex-1 py-3 rounded-full text-sm font-semibold transition-all ${
                addedToCart ? 'bg-green-600 text-white' : selectedSize ? 'bg-primary text-white hover:bg-primary/90' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
              }`}
            >
              {addedToCart ? 'Added!' : selectedSize ? 'Add to Cart' : 'Select a Size'}
            </button>
            <button className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center hover:bg-gray-50 transition-colors" aria-label="Add to wishlist">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            </button>
          </div>

          <div className="mt-4 bg-gray-50 rounded-xl p-4 flex items-center gap-3">
            <svg className="w-5 h-5 text-muted flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs text-muted">Buy now, pay later with <span className="font-semibold text-primary">EasyPaisa</span> or <span className="font-semibold text-primary">JazzCash</span>.</p>
          </div>
        </div>
      </div>

      <div className="mt-16">
        <div className="border-b border-gray-200 flex space-x-6 sm:space-x-10 overflow-x-auto scrollbar-hide">
          {['description', 'size-guide', 'delivery'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab as typeof activeTab)}
              className={`py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-muted hover:text-gray-900'
              }`}
            >
              {tab === 'description' ? 'Description' : tab === 'size-guide' ? 'Size Guide' : 'Delivery & Returns'}
            </button>
          ))}
        </div>

        <div className="py-6">
          {activeTab === 'description' && (
            <div className="prose prose-sm max-w-none">
              <p className="text-muted leading-relaxed">{product.description}</p>
              {product.details.length > 0 && (
                <div className="mt-4">
                  <h4 className="text-sm font-semibold mb-2">Features:</h4>
                  <ul className="list-disc pl-5 space-y-1 text-sm text-muted">
                    {product.details.map((d, i) => <li key={i}>{d}</li>)}
                  </ul>
                </div>
              )}
            </div>
          )}
          {activeTab === 'size-guide' && (
            <div className="text-sm text-muted">
              <p className="mb-4">Measure your foot length and match it to the UK size chart below.</p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm border-collapse">
                  <thead><tr className="bg-gray-50">
                    <th className="px-4 py-2 border border-gray-200 font-medium">UK Size</th>
                    <th className="px-4 py-2 border border-gray-200 font-medium">EU Size</th>
                    <th className="px-4 py-2 border border-gray-200 font-medium">Foot Length (cm)</th>
                  </tr></thead>
                  <tbody>
                    {[
                      { uk: '6', eu: '39', cm: '24.5' }, { uk: '7', eu: '40', cm: '25.0' },
                      { uk: '8', eu: '41', cm: '26.0' }, { uk: '9', eu: '42', cm: '27.0' },
                      { uk: '10', eu: '43', cm: '27.5' }, { uk: '11', eu: '44', cm: '28.5' },
                      { uk: '12', eu: '45', cm: '29.0' },
                    ].map((row) => (
                      <tr key={row.uk} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="px-4 py-2 border border-gray-200">{row.uk}</td>
                        <td className="px-4 py-2 border border-gray-200">{row.eu}</td>
                        <td className="px-4 py-2 border border-gray-200">{row.cm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
          {activeTab === 'delivery' && (
            <div className="text-sm text-muted space-y-3">
              <p><strong>Shipping:</strong> Free delivery on orders above Rs. 3,000. Standard delivery 3-5 business days.</p>
              <p><strong>Returns:</strong> Easy 7-day return policy. Items must be unworn with original tags.</p>
            </div>
          )}
        </div>
      </div>

      <div className="mt-16">
        <ProductCarousel products={related} title="You May Also Like" />
      </div>
    </div>
  );
}
