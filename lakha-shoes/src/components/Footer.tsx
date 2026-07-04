import Link from 'next/link';
import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="bg-primary text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 lg:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <Image
              src="/logo.jpg"
              alt="Lakha Shoes"
              width={140}
              height={42}
              className="h-8 w-auto brightness-0 invert mb-4"
            />
            <p className="text-sm text-gray-400 leading-relaxed">
              Premium footwear crafted for the modern man. Lakha Shoes brings you the finest collection of sneakers, formal shoes, and casual wear.
            </p>
            <div className="flex space-x-3 mt-4">
              {['facebook', 'instagram', 'twitter', 'tiktok'].map((social) => (
                <a
                  key={social}
                  href={`https://${social}.com`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 bg-white/10 rounded-full flex items-center justify-center hover:bg-accent transition-colors"
                  aria-label={social}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12c0 5.523 4.477 10 10 10s10-4.477 10-10c0-5.523-4.477-10-10-10z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Shop</h3>
            <ul className="space-y-2.5">
              {['Sneakers', 'Formal', 'Casual', 'Sandals', 'Loafers', 'Sports', 'Sale'].map((cat) => (
                <li key={cat}>
                  <Link href={`/category/${cat.toLowerCase()}`} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Customer Service</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'Contact Us', href: '/contact' },
                { label: 'FAQs', href: '/faqs' },
                { label: 'Size Guide', href: '/size-guide' },
                { label: 'Track Order', href: '/track-order' },
                { label: 'Shipping & Delivery', href: '/faqs' },
                { label: 'Returns & Exchanges', href: '/faqs' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider mb-4">Company</h3>
            <ul className="space-y-2.5">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Privacy Policy', href: '/privacy-policy' },
                { label: 'Terms & Conditions', href: '/terms-conditions' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-gray-400 hover:text-white transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider mb-3 text-gray-400">We Accept</h4>
              <div className="flex space-x-2">
                {['visa', 'mastercard', 'easypaisa', 'jazzcash'].map((pm) => (
                  <div key={pm} className="w-10 h-7 bg-white/10 rounded flex items-center justify-center text-[8px] text-gray-400 font-semibold uppercase">
                    {pm}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Lakha Shoes. All rights reserved.
          </p>
          <p className="text-xs text-gray-500">
            Made with care in Pakistan
          </p>
        </div>
      </div>
    </footer>
  );
}
