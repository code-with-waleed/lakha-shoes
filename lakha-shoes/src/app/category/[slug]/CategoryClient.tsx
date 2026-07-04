'use client';

import { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Product, getAdminProducts } from '@/lib/products';
import ProductCard from '@/components/ProductCard';
import FilterSidebar from '@/components/FilterSidebar';

const sortOptions = [
  { label: 'Newest', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
  { label: 'Most Popular', value: 'popular' },
];

export default function CategoryClient({
  products,
  category,
  categoryName,
}: {
  products: Product[];
  category: string;
  categoryName: string;
}) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const [sort, setSort] = useState(searchParams.get('sort') || '');

  const [adminProducts, setAdminProducts] = useState<Product[]>([]);

  useEffect(() => {
    setAdminProducts(getAdminProducts());
  }, []);

  const filtered = useMemo(() => {
    let result = [...products, ...adminProducts];

    const priceFilter = searchParams.get('price');
    if (priceFilter) {
      const [min, max] = priceFilter.split('-').map(Number);
      result = result.filter((p) => p.price >= min && p.price <= max);
    }

    const sizeFilter = searchParams.get('size');
    if (sizeFilter) {
      result = result.filter((p) =>
        p.variants.some((v) => v.sizes.some((s) => s.size === sizeFilter && s.inStock))
      );
    }

    const colorFilter = searchParams.get('color');
    if (colorFilter) {
      result = result.filter((p) =>
        p.variants.some((v) => v.color.toLowerCase() === colorFilter)
      );
    }

    switch (sort) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'newest': result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()); break;
      case 'popular': result.sort((a, b) => b.reviewCount - a.reviewCount); break;
    }

    return result;
  }, [products, searchParams, sort]);

  const handleSort = (value: string) => {
    setSort(value);
    const params = new URLSearchParams(searchParams.toString());
    if (value) params.set('sort', value);
    else params.delete('sort');
    router.push(`?${params.toString()}`);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <FilterSidebar currentCategory={category} />

      <div className="flex-1">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted">{filtered.length} products</p>
          <div className="flex items-center gap-2">
            <label className="text-xs text-muted hidden sm:block">Sort by:</label>
            <select
              value={sort}
              onChange={(e) => handleSort(e.target.value)}
              className="px-3 py-2 border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent bg-white"
            >
              <option value="">Default</option>
              {sortOptions.map((opt) => (
                <option key={opt.value} value={opt.value}>{opt.label}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted">No products found matching your filters.</p>
          </div>
        )}
      </div>
    </div>
  );
}
