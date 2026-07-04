'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/products';

export default function CartPage() {
  const { state, removeItem, updateQuantity, subtotal } = useCart();

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-8">Shopping Cart</h1>

      {state.items.length === 0 ? (
        <div className="text-center py-20">
          <svg className="w-20 h-20 text-gray-200 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          <h2 className="text-xl font-semibold text-gray-900 mb-2">Your cart is empty</h2>
          <p className="text-muted text-sm mb-6">Looks like you have not added anything yet.</p>
          <Link href="/category/sneakers" className="inline-flex items-center px-8 py-3 bg-primary text-white font-medium rounded-full hover:bg-primary/90 transition-colors">
            Start Shopping
          </Link>
        </div>
      ) : (
        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1 space-y-4">
            {state.items.map((item) => (
              <div key={`${item.product.id}-${item.size}-${item.variantIndex}`} className="flex gap-4 p-4 bg-white rounded-xl border border-gray-200">
                <div className="relative w-24 h-24 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item.product.variants[item.variantIndex]?.images[0]?.src || ''}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="96px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link href={`/products/${item.product.slug}`} className="text-sm font-medium text-gray-900 hover:text-primary transition-colors line-clamp-1">
                    {item.product.name}
                  </Link>
                  <p className="text-xs text-muted mt-0.5">Size: {item.size} | Color: {item.product.variants[item.variantIndex]?.color}</p>
                  <p className="text-sm font-semibold text-primary mt-1">{formatPrice(item.product.price)}</p>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-gray-200 rounded-full">
                      <button
                        onClick={() => {
                          if (item.quantity <= 1) removeItem(item.product.id, item.size, item.variantIndex);
                          else updateQuantity(item.product.id, item.size, item.variantIndex, item.quantity - 1);
                        }}
                        className="w-8 h-8 flex items-center justify-center text-muted hover:text-primary"
                      >
                        -
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.variantIndex, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center text-muted hover:text-primary"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => removeItem(item.product.id, item.size, item.variantIndex)}
                      className="text-xs text-muted hover:text-red-500 transition-colors flex items-center gap-1"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="lg:w-80">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-28">
              <h2 className="text-lg font-semibold text-primary mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Shipping</span>
                  <span className="text-green-600 font-medium">{subtotal >= 3000 ? 'Free' : 'Rs. 200'}</span>
                </div>
                <div className="border-t border-gray-200 pt-2 mt-2 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-primary">{formatPrice(subtotal + (subtotal >= 3000 ? 0 : 200))}</span>
                </div>
              </div>
              <Link
                href="/checkout"
                className="block w-full text-center mt-6 bg-primary text-white py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                Proceed to Checkout
              </Link>
              <Link href="/category/sneakers" className="block w-full text-center mt-3 text-sm text-muted hover:text-primary transition-colors">
                Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
