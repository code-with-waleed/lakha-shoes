'use client';

import { useState } from 'react';
import Link from 'next/link';

const megaMenuData = [
  {
    title: 'Sneakers',
    href: '/category/sneakers',
    items: ['Casual Sneakers', 'High-Tops', 'Canvas Sneakers', 'Leather Sneakers', 'White Sneakers', 'Running Sneakers'],
  },
  {
    title: 'Formal',
    href: '/category/formal',
    items: ['Oxfords', 'Derby Shoes', 'Brogues', 'Monk Strap', 'Formal Boots', ' patent leather'],
  },
  {
    title: 'Casual',
    href: '/category/casual',
    items: ['Slip-Ons', 'Loafers', 'Desert Boots', 'Canvas Shoes', 'Espadrilles', 'Moccasins'],
  },
  {
    title: 'Sandals',
    href: '/category/sandals',
    items: ['Leather Sandals', 'Sports Slides', 'Woven Sandals', 'Flip Flops', 'Peshawari Chappal', 'Outdoor Sandals'],
  },
  {
    title: 'Loafers',
    href: '/category/loafers',
    items: ['Penny Loafers', 'Tassel Loafers', 'Horsebit Loafers', 'Velvet Loafers', 'Slip-On Sneakers', 'Driving Shoes'],
  },
  {
    title: 'Sports',
    href: '/category/sports',
    items: ['Running Shoes', 'Training Shoes', 'Basketball Shoes', 'Walking Shoes', 'Athletic Sandals', 'Gym Shoes'],
  },
];

export default function MegaMenu() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  return (
    <div className="relative" onMouseLeave={() => setActiveMenu(null)}>
      <button
        onMouseEnter={() => setActiveMenu('shop')}
        className="px-3 xl:px-4 py-2 text-sm font-medium text-gray-800 rounded-full hover:bg-gray-100 transition-colors"
      >
        Shop All
      </button>

      {activeMenu && (
        <div className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-[700px]">
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 grid grid-cols-3 gap-6">
            {megaMenuData.map((col) => (
              <div key={col.title}>
                <Link
                  href={col.href}
                  className="text-sm font-semibold text-primary hover:text-accent transition-colors block mb-2"
                >
                  {col.title}
                </Link>
                <ul className="space-y-1">
                  {col.items.map((item) => (
                    <li key={item}>
                      <Link
                        href={`/category/${col.title.toLowerCase()}?q=${item.toLowerCase().replace(/\s+/g, '-')}`}
                        className="text-xs text-muted hover:text-primary transition-colors"
                      >
                        {item}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-3 border-t border-gray-100 pt-4 mt-2">
              <div className="bg-gradient-to-r from-accent/10 to-accent-light/20 rounded-xl p-4 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-primary">New Season Collection</p>
                  <p className="text-xs text-muted mt-1">Up to 40% off on selected styles</p>
                </div>
                <Link
                  href="/category/sneakers"
                  className="bg-primary text-white px-4 py-2 rounded-full text-xs font-medium hover:bg-primary/90 transition-colors"
                >
                  Shop Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
