'use client';

import { useState } from 'react';

const faqs = [
  {
    q: 'How do I place an order?',
    a: 'Simply browse our collection, select your preferred size and color, and add items to your cart. Proceed to checkout, enter your shipping details, and choose a payment method. Your order will be confirmed via email.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept Cash on Delivery (COD), EasyPaisa, JazzCash, and credit/debit cards (Visa, Mastercard).',
  },
  {
    q: 'How long does delivery take?',
    a: 'Standard delivery takes 3-5 business days across all major cities in Pakistan. Remote areas may take 5-7 business days. Express shipping is available at checkout.',
  },
  {
    q: 'Do you offer free delivery?',
    a: 'Yes, we offer free delivery on all orders above Rs. 3,000. A flat Rs. 200 shipping fee applies to orders below this amount.',
  },
  {
    q: 'What is your return policy?',
    a: 'We offer a 7-day easy return policy. Items must be unworn, with original tags and packaging. Exchange shipping is free; return shipping for refunds is borne by the customer.',
  },
  {
    q: 'How do I find my correct shoe size?',
    a: 'Refer to our Size Guide page where you will find a detailed measurement chart. Measure your foot length and match it to the UK size chart. If between sizes, we recommend going up.',
  },
  {
    q: 'Can I cancel or modify my order?',
    a: 'Orders can be cancelled or modified within 2 hours of placement. Please contact our support team as soon as possible with your order number.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Currently, we only ship within Pakistan. We are working on expanding to international shipping soon.',
  },
  {
    q: 'How do I track my order?',
    a: 'Once your order ships, you will receive a tracking number via SMS and email. You can also track your order on our Track Order page.',
  },
  {
    q: 'Are your products authentic?',
    a: 'Absolutely. Lakha Shoes designs and manufactures its own products using premium materials. We stand behind the quality and authenticity of every pair.',
  },
];

export default function FAQsPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-2">Frequently Asked Questions</h1>
      <p className="text-muted mb-10">Find answers to common questions about ordering, shipping, returns, and more.</p>

      <div className="space-y-3">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-gray-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex items-center justify-between px-5 py-4 text-left text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              <span>{faq.q}</span>
              <svg className={`w-4 h-4 text-muted transition-transform ${openIndex === i ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            {openIndex === i && (
              <div className="px-5 pb-4 text-sm text-muted leading-relaxed animate-slide-up">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
