'use client';

import { useState } from 'react';

export default function TrackOrderPage() {
  const [orderId, setOrderId] = useState('');
  const [phone, setPhone] = useState('');
  const [searched, setSearched] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearched(true);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">Track Your Order</h1>
      <p className="text-muted mb-8">Enter your order number and phone number to track your shipment.</p>

      <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-2xl p-6 space-y-4 mb-8">
        <div>
          <label className="text-sm font-medium mb-1 block">Order Number</label>
          <input
            required
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            placeholder="e.g. LK-A1B2C3"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <div>
          <label className="text-sm font-medium mb-1 block">Phone Number</label>
          <input
            required
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="e.g. 03XX-XXXXXXX"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-accent"
          />
        </div>
        <button type="submit" className="w-full bg-primary text-white py-3 rounded-full text-sm font-medium hover:bg-primary/90 transition-colors">
          Track Order
        </button>
      </form>

      {searched && (
        <div className="bg-gray-50 rounded-2xl p-8 text-center">
          <svg className="w-16 h-16 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7" />
          </svg>
          <h3 className="text-lg font-semibold text-gray-900 mb-1">Order Not Found</h3>
          <p className="text-sm text-muted">
            We could not find an order matching the details provided. Please check your information and try again. If the issue persists, contact our support team.
          </p>
        </div>
      )}

      <div className="mt-10 bg-accent/10 rounded-2xl p-6">
        <h3 className="font-semibold text-primary mb-2">Need Help?</h3>
        <p className="text-sm text-muted">
          If you are having trouble tracking your order, please contact our support team at{' '}
          <a href="tel:+923001234567" className="text-accent-dark font-medium">+92 300 1234567</a>{' '}
          or email{' '}
          <a href="mailto:info@lakhashoes.com" className="text-accent-dark font-medium">info@lakhashoes.com</a>.
        </p>
      </div>
    </div>
  );
}
