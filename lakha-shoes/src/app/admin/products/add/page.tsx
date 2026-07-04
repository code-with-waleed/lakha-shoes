'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { addAdminProduct, generateId } from '@/lib/admin-store';
import { Product } from '@/lib/products';

const categories = ['sneakers', 'formal', 'casual', 'sandals', 'loafers', 'sports'];

export default function AddProduct() {
  const router = useRouter();
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: '',
    category: 'sneakers',
    description: '',
    price: '',
    comparePrice: '',
    isNew: false,
    isSale: false,
    color: 'Black',
    colorHex: '#1a1a1a',
    sizes: ['6', '7', '8', '9', '10', '11'],
    imageUrl: '',
  });

  const update = (field: string, value: any) => setForm(prev => ({ ...prev, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);

    const product: Product = {
      id: generateId(),
      name: form.name,
      slug: form.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '') + '-' + Date.now(),
      brand: 'Lakha',
      category: form.category,
      subcategory: form.category,
      gender: 'men',
      description: form.description,
      details: ['Premium quality', 'Comfortable fit'],
      price: parseInt(form.price) || 0,
      comparePrice: form.comparePrice ? parseInt(form.comparePrice) : null,
      variants: [{
        color: form.color,
        colorHex: form.colorHex,
        images: form.imageUrl
          ? [{ id: 'img1', src: form.imageUrl, alt: form.name }]
          : [{ id: 'img1', src: '/672299948_18088146197583810_8028823624891738088_n.jpg', alt: form.name }],
        sizes: form.sizes.map(s => ({ size: s, inStock: true })),
      }],
      tags: [form.category],
      isNew: form.isNew,
      isSale: form.isSale,
      isBestSeller: false,
      rating: 0,
      reviewCount: 0,
      createdAt: new Date().toISOString(),
    };

    addAdminProduct(product);
    router.push('/admin/dashboard');
  };

  const toggleSize = (size: string) => {
    const sizes = form.sizes.includes(size)
      ? form.sizes.filter(s => s !== size)
      : [...form.sizes, size].sort();
    update('sizes', sizes);
  };

  const allSizes = ['6', '7', '8', '9', '10', '11', '12'];

  return (
    <div className="max-w-2xl">
      <h1 className="text-2xl font-bold text-primary mb-6">Add Product</h1>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="text-sm font-medium block mb-1">Product Name</label>
          <input required value={form.name} onChange={e => update('name', e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium block mb-1">Category</label>
            <select value={form.category} onChange={e => update('category', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent">
              {categories.map(c => <option key={c} value={c} className="capitalize">{c.charAt(0).toUpperCase() + c.slice(1)}</option>)}
            </select>
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Image URL</label>
            <input value={form.imageUrl} onChange={e => update('imageUrl', e.target.value)} placeholder="https://..."
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium block mb-1">Description</label>
          <textarea value={form.description} onChange={e => update('description', e.target.value)} rows={3}
            className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium block mb-1">Price (Rs.)</label>
            <input required type="number" min="0" value={form.price} onChange={e => update('price', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Compare Price (optional)</label>
            <input type="number" min="0" value={form.comparePrice} onChange={e => update('comparePrice', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium block mb-1">Available Sizes</label>
          <div className="flex flex-wrap gap-2">
            {allSizes.map(s => (
              <button key={s} type="button" onClick={() => toggleSize(s)}
                className={`w-10 h-10 rounded-lg text-sm font-medium border transition-colors ${
                  form.sizes.includes(s) ? 'bg-primary text-white border-primary' : 'border-gray-200 text-gray-600 hover:border-gray-400'
                }`}>{s}</button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium block mb-1">Color Name</label>
            <input value={form.color} onChange={e => update('color', e.target.value)}
              className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
          </div>
          <div>
            <label className="text-sm font-medium block mb-1">Color Hex</label>
            <div className="flex gap-2">
              <input type="color" value={form.colorHex} onChange={e => update('colorHex', e.target.value)}
                className="w-12 h-10 border border-gray-200 rounded-lg cursor-pointer" />
              <input value={form.colorHex} onChange={e => update('colorHex', e.target.value)}
                className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
            </div>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isNew} onChange={e => update('isNew', e.target.checked)} className="accent-primary" />
            <span className="text-sm">Mark as New</span>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" checked={form.isSale} onChange={e => update('isSale', e.target.checked)} className="accent-primary" />
            <span className="text-sm">Mark as Sale</span>
          </label>
        </div>

        <div className="flex gap-3 pt-4">
          <button type="submit" disabled={saving}
            className="bg-primary text-white px-8 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90 disabled:opacity-50">
            {saving ? 'Saving...' : 'Save Product'}
          </button>
          <button type="button" onClick={() => router.push('/admin/dashboard')}
            className="px-8 py-2.5 border border-gray-200 rounded-full text-sm font-medium text-muted hover:bg-gray-50">
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}
