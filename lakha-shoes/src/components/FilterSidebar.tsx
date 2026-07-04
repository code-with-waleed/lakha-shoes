'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';

const categories = [
  { name: 'Sneakers', slug: 'sneakers' },
  { name: 'Formal', slug: 'formal' },
  { name: 'Casual', slug: 'casual' },
  { name: 'Sandals', slug: 'sandals' },
  { name: 'Loafers', slug: 'loafers' },
  { name: 'Sports', slug: 'sports' },
];

const sizes = ['6', '7', '8', '9', '10', '11', '12'];

const colors = [
  { name: 'White', hex: '#FFFFFF' },
  { name: 'Black', hex: '#1a1a1a' },
  { name: 'Brown', hex: '#8B4513' },
  { name: 'Navy', hex: '#000080' },
  { name: 'Grey', hex: '#808080' },
  { name: 'Tan', hex: '#D2B48C' },
  { name: 'Maroon', hex: '#800000' },
  { name: 'Khaki', hex: '#C3B091' },
];

const priceRanges = [
  { label: 'Under Rs. 3,000', min: 0, max: 3000 },
  { label: 'Rs. 3,000 - 5,000', min: 3000, max: 5000 },
  { label: 'Rs. 5,000 - 8,000', min: 5000, max: 8000 },
  { label: 'Above Rs. 8,000', min: 8000, max: 999999 },
];

interface FilterSidebarProps {
  currentCategory?: string;
}

export default function FilterSidebar({ currentCategory }: FilterSidebarProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleFilter = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(key, value);
    router.push(`?${params.toString()}`);
  };

  const clearFilters = () => {
    router.push(window.location.pathname);
  };

  const isActive = (key: string, value: string) => searchParams.get(key) === value;

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full text-sm font-medium hover:bg-gray-50 transition-colors"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
        </svg>
        Filters
      </button>

      <aside className="hidden lg:block w-64 flex-shrink-0">
        <div className="space-y-6">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Category</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => handleFilter('category', cat.slug)}
                  className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    currentCategory === cat.slug || isActive('category', cat.slug)
                      ? 'bg-accent/10 text-accent-dark font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Price Range</h3>
            <div className="space-y-1">
              {priceRanges.map((range) => (
                <button
                  key={range.label}
                  onClick={() => handleFilter('price', `${range.min}-${range.max}`)}
                  className={`block w-full text-left px-3 py-1.5 rounded-lg text-sm transition-colors ${
                    isActive('price', `${range.min}-${range.max}`)
                      ? 'bg-accent/10 text-accent-dark font-medium'
                      : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  {range.label}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Size</h3>
            <div className="grid grid-cols-4 gap-1.5">
              {sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => handleFilter('size', size)}
                  className={`py-1.5 rounded-lg text-xs font-medium border transition-colors ${
                    isActive('size', size)
                      ? 'bg-primary text-white border-primary'
                      : 'border-gray-200 text-gray-600 hover:border-gray-400'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <h3 className="text-xs font-semibold uppercase tracking-wider text-muted mb-3">Color</h3>
            <div className="flex flex-wrap gap-2">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => handleFilter('color', color.name.toLowerCase())}
                  className={`w-7 h-7 rounded-full border-2 transition-all ${
                    isActive('color', color.name.toLowerCase())
                      ? 'border-primary scale-110'
                      : 'border-gray-200 hover:border-gray-400'
                  }`}
                  style={{
                    backgroundColor: color.hex,
                    ...(color.name === 'White' ? { border: '2px solid #d1d5db' } : {}),
                  }}
                  aria-label={color.name}
                />
              ))}
            </div>
          </div>

          <div className="border-t border-gray-200 pt-6">
            <button
              onClick={clearFilters}
              className="text-sm text-muted hover:text-primary transition-colors"
            >
              Clear all filters
            </button>
          </div>
        </div>
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden animate-fade-in">
          <div className="fixed inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="fixed left-0 top-0 h-full w-72 bg-white shadow-xl z-50 overflow-y-auto">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h3 className="font-semibold">Filters</h3>
              <button onClick={() => setMobileOpen(false)} className="p-1">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 space-y-6">
              <div>
                <h4 className="text-xs font-semibold uppercase text-muted mb-2">Category</h4>
                {categories.map((cat) => (
                  <button key={cat.slug} onClick={() => { handleFilter('category', cat.slug); setMobileOpen(false); }}
                    className="block w-full text-left py-2 text-sm text-gray-600 hover:text-primary"
                  >
                    {cat.name}
                  </button>
                ))}
              </div>
              <div className="border-t pt-4">
                <h4 className="text-xs font-semibold uppercase text-muted mb-2">Price</h4>
                {priceRanges.map((r) => (
                  <button key={r.label} onClick={() => { handleFilter('price', `${r.min}-${r.max}`); setMobileOpen(false); }}
                    className="block w-full text-left py-2 text-sm text-gray-600 hover:text-primary"
                  >
                    {r.label}
                  </button>
                ))}
              </div>
              <div className="border-t pt-4">
                <h4 className="text-xs font-semibold uppercase text-muted mb-2">Size</h4>
                <div className="grid grid-cols-4 gap-1.5">
                  {sizes.map((s) => (
                    <button key={s} onClick={() => { handleFilter('size', s); setMobileOpen(false); }}
                      className="py-1.5 rounded-lg text-xs border border-gray-200 text-gray-600 hover:border-gray-400"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
