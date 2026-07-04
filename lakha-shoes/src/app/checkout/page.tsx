'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { formatPrice } from '@/lib/products';

export default function CheckoutPage() {
  const router = useRouter();
  const { state, subtotal } = useCart();
  const [step, setStep] = useState<'shipping' | 'payment' | 'review'>('shipping');
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '',
    address: '', city: '', province: '', zip: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [submitted, setSubmitted] = useState(false);

  const updateForm = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step === 'shipping') setStep('payment');
    else if (step === 'payment') setStep('review');
    else {
      setSubmitted(true);
      setTimeout(() => router.push('/'), 4000);
    }
  };

  if (state.items.length === 0 && !submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
        <Link href="/category/sneakers" className="text-accent-dark hover:text-accent">Start Shopping</Link>
      </div>
    );
  }

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-3">Order Confirmed!</h1>
        <p className="text-muted mb-2">Thank you for your order. You will receive a confirmation email shortly.</p>
        <p className="text-sm text-muted">Order #LK-{Math.random().toString(36).substring(2, 8).toUpperCase()}</p>
        <Link href="/" className="inline-flex items-center mt-8 px-8 py-3 bg-primary text-white rounded-full text-sm font-medium hover:bg-primary/90">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <h1 className="text-2xl sm:text-3xl font-bold text-primary mb-8">Checkout</h1>

      <div className="flex items-center gap-3 mb-8 text-sm">
        {['shipping', 'payment', 'review'].map((s, i) => (
          <div key={s} className="flex items-center gap-3">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-semibold ${
              step === s ? 'bg-primary text-white' : 
              ['shipping', 'payment', 'review'].indexOf(step) > i ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-400'
            }`}>
              {['shipping', 'payment', 'review'].indexOf(step) > i ? '✓' : i + 1}
            </div>
            <span className={`capitalize hidden sm:inline ${step === s ? 'font-medium text-primary' : 'text-muted'}`}>{s}</span>
            {i < 2 && <span className="text-gray-300 hidden sm:inline">—</span>}
          </div>
        ))}
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {step === 'shipping' && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
                <h2 className="text-lg font-semibold">Shipping Details</h2>
                <div className="grid grid-cols-2 gap-4">
                  <input required placeholder="First Name" value={form.firstName} onChange={e => updateForm('firstName', e.target.value)}
                    className="col-span-2 sm:col-span-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  <input required placeholder="Last Name" value={form.lastName} onChange={e => updateForm('lastName', e.target.value)}
                    className="col-span-2 sm:col-span-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  <input required type="email" placeholder="Email" value={form.email} onChange={e => updateForm('email', e.target.value)}
                    className="col-span-2 sm:col-span-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  <input required type="tel" placeholder="Phone Number" value={form.phone} onChange={e => updateForm('phone', e.target.value)}
                    className="col-span-2 sm:col-span-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  <input required placeholder="Street Address" value={form.address} onChange={e => updateForm('address', e.target.value)}
                    className="col-span-2 px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  <input required placeholder="City" value={form.city} onChange={e => updateForm('city', e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                  <select required value={form.province} onChange={e => updateForm('province', e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent">
                    <option value="">Province</option>
                    {['Punjab', 'Sindh', 'KPK', 'Balochistan', 'Islamabad'].map(p => (
                      <option key={p} value={p}>{p}</option>
                    ))}
                  </select>
                  <input placeholder="ZIP Code" value={form.zip} onChange={e => updateForm('zip', e.target.value)}
                    className="px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent" />
                </div>
              </div>
            )}

            {step === 'payment' && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
                <h2 className="text-lg font-semibold">Payment Method</h2>
                <div className="space-y-3">
                  {[
                    { value: 'cod', label: 'Cash on Delivery', desc: 'Pay when you receive your order' },
                    { value: 'easypaisa', label: 'EasyPaisa', desc: 'Pay via EasyPaisa mobile account' },
                    { value: 'jazzcash', label: 'JazzCash', desc: 'Pay via JazzCash mobile account' },
                    { value: 'card', label: 'Credit/Debit Card', desc: 'Visa, Mastercard, or UnionPay' },
                  ].map(pm => (
                    <label key={pm.value} className={`flex items-center gap-3 p-4 rounded-xl border cursor-pointer transition-all ${
                      paymentMethod === pm.value ? 'border-primary bg-accent/5' : 'border-gray-200 hover:border-gray-300'
                    }`}>
                      <input type="radio" name="payment" value={pm.value} checked={paymentMethod === pm.value}
                        onChange={e => setPaymentMethod(e.target.value)} className="accent-primary" />
                      <div>
                        <p className="text-sm font-medium">{pm.label}</p>
                        <p className="text-xs text-muted">{pm.desc}</p>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {step === 'review' && (
              <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
                <h2 className="text-lg font-semibold">Review Your Order</h2>
                <div className="space-y-3">
                  {state.items.map(item => (
                    <div key={`${item.product.id}-${item.size}`} className="flex items-center gap-3 text-sm">
                      <span className="text-muted">{item.quantity}x</span>
                      <span className="font-medium">{item.product.name}</span>
                      <span className="text-muted">(Size: {item.size})</span>
                      <span className="ml-auto font-medium">{formatPrice(item.product.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>
                <div className="border-t border-gray-200 pt-3 space-y-1 text-sm">
                  <p><span className="text-muted">Shipping to:</span> {form.firstName} {form.lastName}, {form.address}, {form.city}</p>
                  <p><span className="text-muted">Payment:</span> {paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod}</p>
                </div>
              </div>
            )}
          </div>

          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border border-gray-200 p-6 sticky top-28">
              <h2 className="text-lg font-semibold mb-4">Order Summary</h2>
              <div className="space-y-2 text-sm">
                {state.items.map(item => (
                  <div key={`${item.product.id}-${item.size}`} className="flex justify-between">
                    <span className="text-muted line-clamp-1">{item.product.name} x{item.quantity}</span>
                    <span>{formatPrice(item.product.price * item.quantity)}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-gray-200 mt-4 pt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted">Subtotal</span>
                  <span className="font-medium">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted">Shipping</span>
                  <span className="text-green-600 font-medium">{subtotal >= 3000 ? 'Free' : 'Rs. 200'}</span>
                </div>
                <div className="border-t pt-2 flex justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="font-bold text-primary">{formatPrice(subtotal + (subtotal >= 3000 ? 0 : 200))}</span>
                </div>
              </div>
              <button type="submit" className="w-full mt-6 bg-primary text-white py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
                {step === 'shipping' ? 'Continue to Payment' : step === 'payment' ? 'Review Order' : 'Place Order'}
              </button>
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
