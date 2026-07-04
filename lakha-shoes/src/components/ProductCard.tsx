'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Product, formatPrice } from '@/lib/products';
import { useCart } from '@/lib/cart-context';

export default function ProductCard({ product }: { product: Product }) {
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [imgError, setImgError] = useState(false);
  const { addItem } = useCart();

  const variant = product.variants[selectedVariant];
  const mainImage = variant?.images[0]?.src;
  const hoverImage = variant?.images[1]?.src;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const availableSize = variant?.sizes.find(s => s.inStock);
    if (availableSize) {
      addItem(product, selectedVariant, availableSize.size);
    }
  };

  return (
    <Link href={`/products/${product.slug}`} className="group product-card block">
      <div className="relative aspect-[3/4] bg-gray-100 rounded-xl overflow-hidden mb-3">
        <Image
          src={imgError ? '/656025275_18016335608821763_5527544553500755927_n.jpg' : mainImage || ''}
          alt={product.name}
          fill
          className="object-cover transition-opacity duration-300 group-hover:opacity-0"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={() => setImgError(true)}
        />
        <Image
          src={imgError ? '/656025275_18016335608821763_5527544553500755927_n.jpg' : hoverImage || mainImage || ''}
          alt={product.name}
          fill
          className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          onError={() => setImgError(true)}
        />

        {product.isNew && (
          <span className="absolute top-3 left-3 bg-new text-white text-[10px] font-semibold px-2.5 py-1 rounded-full z-10">
            New
          </span>
        )}
        {product.isSale && product.comparePrice && (
          <span className="absolute top-3 left-3 bg-sale text-white text-[10px] font-semibold px-2.5 py-1 rounded-full z-10">
            Sale
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="absolute top-3 right-3 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-white transition-colors z-10"
          aria-label="Add to wishlist"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
          </svg>
        </button>

        <button
          onClick={handleAddToCart}
          className="quick-add-btn absolute bottom-3 left-3 right-3 bg-primary text-white text-xs font-medium py-2.5 rounded-full hover:bg-primary/90 transition-all z-10"
        >
          Quick Add
        </button>
      </div>

      {product.variants.length > 1 && (
        <div className="flex space-x-1.5 mb-2">
          {product.variants.map((v, i) => (
            <button
              key={v.color}
              onClick={(e) => { e.preventDefault(); setSelectedVariant(i); }}
              className={`w-4 h-4 rounded-full border-2 transition-all ${
                i === selectedVariant ? 'border-primary scale-110' : 'border-transparent'
              }`}
              style={{ backgroundColor: v.colorHex }}
              aria-label={v.color}
            />
          ))}
        </div>
      )}

      <h3 className="text-sm font-medium text-gray-900 line-clamp-2 leading-snug">{product.name}</h3>
      <div className="flex items-center gap-2 mt-1">
        <span className="text-sm font-semibold text-primary">{formatPrice(product.price)}</span>
        {product.comparePrice && (
          <span className="text-xs text-muted line-through">{formatPrice(product.comparePrice)}</span>
        )}
      </div>
      <div className="flex items-center gap-1 mt-1">
        <div className="flex">
          {[1, 2, 3, 4, 5].map((star) => (
            <svg
              key={star}
              className={`w-3 h-3 ${star <= Math.round(product.rating) ? 'text-yellow-400' : 'text-gray-200'}`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
          ))}
        </div>
        <span className="text-[10px] text-muted">({product.reviewCount})</span>
      </div>
    </Link>
  );
}
