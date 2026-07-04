'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/products';

export default function CartDrawer() {
  const { state, closeCart, removeItem, updateQuantity, subtotal } = useCart();

  useEffect(() => {
    if (state.isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [state.isOpen]);

  if (!state.isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 bg-black/40 z-[60] cart-overlay" onClick={closeCart} />
      <div className="fixed top-0 right-0 h-full w-full max-w-md bg-white z-[70] shadow-2xl flex flex-col cart-drawer-in">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-primary">
            Shopping Cart ({state.items.length})
          </h2>
          <button onClick={closeCart} className="p-2 hover:bg-gray-100 rounded-full transition-colors" aria-label="Close cart">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {state.items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center">
              <svg className="w-16 h-16 text-gray-200 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
              </svg>
              <p className="text-muted text-sm">Your cart is empty</p>
              <Link href="/category/sneakers" onClick={closeCart} className="mt-4 text-sm font-medium text-accent-dark hover:text-accent">
                Start Shopping
              </Link>
            </div>
          ) : (
            state.items.map((item) => (
              <div key={`${item.product.id}-${item.size}-${item.variantIndex}`} className="flex gap-3 py-3 border-b border-gray-100 last:border-0">
                <div className="relative w-20 h-20 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                  <Image
                    src={item.product.variants[item.variantIndex]?.images[0]?.src || ''}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-medium text-gray-900 line-clamp-1">{item.product.name}</h3>
                  <p className="text-xs text-muted mt-0.5">Size: {item.size}</p>
                  <p className="text-xs text-muted">Color: {item.product.variants[item.variantIndex]?.color}</p>
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-gray-200 rounded-full">
                      <button
                        onClick={() => {
                          if (item.quantity <= 1) {
                            removeItem(item.product.id, item.size, item.variantIndex);
                          } else {
                            updateQuantity(item.product.id, item.size, item.variantIndex, item.quantity - 1);
                          }
                        }}
                        className="w-7 h-7 flex items-center justify-center text-muted hover:text-primary text-sm"
                      >
                        -
                      </button>
                      <span className="w-7 text-center text-xs font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.product.id, item.size, item.variantIndex, item.quantity + 1)}
                        className="w-7 h-7 flex items-center justify-center text-muted hover:text-primary text-sm"
                      >
                        +
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-primary">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.product.id, item.size, item.variantIndex)}
                  className="self-start p-1 text-muted hover:text-red-500 transition-colors"
                  aria-label="Remove item"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            ))
          )}
        </div>

        {state.items.length > 0 && (
          <div className="border-t border-gray-200 px-5 py-4 space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="font-semibold text-primary">{formatPrice(subtotal)}</span>
            </div>
            <p className="text-[10px] text-muted">Shipping & taxes calculated at checkout</p>
            <Link
              href="/checkout"
              onClick={closeCart}
              className="block w-full text-center bg-primary text-white py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors"
            >
              Checkout
            </Link>
            <button onClick={closeCart} className="block w-full text-center text-sm text-muted hover:text-primary transition-colors">
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
