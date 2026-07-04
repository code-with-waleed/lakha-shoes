'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Product, formatPrice } from '@/lib/products';
import { getAdminProducts, deleteAdminProduct } from '@/lib/admin-store';

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    setProducts(getAdminProducts());
  }, []);

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Delete "${name}"?`)) {
      const updated = deleteAdminProduct(id);
      setProducts([...updated]);
    }
  };

  const refresh = () => setProducts([...getAdminProducts()]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold text-primary">Products</h1>
          <p className="text-sm text-muted mt-0.5">{products.length} products</p>
        </div>
        <Link href="/admin/products/add" className="bg-primary text-white px-5 py-2.5 rounded-full text-sm font-medium hover:bg-primary/90">
          + Add Product
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="bg-white rounded-2xl border border-gray-200 p-12 text-center">
          <p className="text-muted text-sm">No products yet. Add your first product.</p>
          <Link href="/admin/products/add" className="inline-block mt-4 text-accent-dark text-sm font-medium hover:text-accent">+ Add Product</Link>
        </div>
      ) : (
        <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-200">
                <th className="text-left px-4 py-3 font-medium text-muted text-xs uppercase">Product</th>
                <th className="text-left px-4 py-3 font-medium text-muted text-xs uppercase hidden sm:table-cell">Category</th>
                <th className="text-left px-4 py-3 font-medium text-muted text-xs uppercase">Price</th>
                <th className="text-right px-4 py-3 font-medium text-muted text-xs uppercase">Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                        {p.variants[0]?.images[0]?.src && (
                          <img src={p.variants[0].images[0].src} alt="" className="w-full h-full object-cover" />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 text-sm">{p.name}</p>
                        <p className="text-xs text-muted">ID: {p.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-muted capitalize hidden sm:table-cell">{p.category}</td>
                  <td className="px-4 py-3 font-medium">{formatPrice(p.price)}</td>
                  <td className="px-4 py-3 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Link href={`/admin/products/edit/${p.id}`} className="text-xs text-accent-dark hover:text-accent font-medium">
                        Edit
                      </Link>
                      <button onClick={() => handleDelete(p.id, p.name)} className="text-xs text-red-500 hover:text-red-700 font-medium">
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
