import Link from 'next/link';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-16">
      <h1 className="text-3xl sm:text-4xl font-bold text-primary mb-6">About Lakha Shoes</h1>

      <div className="relative h-64 sm:h-96 rounded-2xl overflow-hidden mb-10">
        <div className="absolute inset-0 bg-gradient-to-r from-primary to-primary/80" />
        <div className="relative z-10 h-full flex items-center justify-center text-center px-6">
          <div>
            <h2 className="text-2xl sm:text-3xl text-white font-bold">Crafted for the Modern Man</h2>
            <p className="text-white/70 mt-2">Premium footwear, handcrafted with passion</p>
          </div>
        </div>
      </div>

      <div className="prose prose-sm sm:prose max-w-none">
        <p className="text-lg text-muted leading-relaxed">
          Lakha Shoes was founded with a simple mission: to provide Pakistani men with premium-quality footwear that combines traditional craftsmanship with contemporary style.
        </p>
        <p className="text-muted leading-relaxed mt-4">
          We believe that every step matters. From our carefully sourced materials to the skilled hands that craft each pair, every detail is designed to deliver comfort, durability, and style. Whether you are heading to the office, a formal event, or a casual weekend outing, Lakha Shoes has the perfect pair for you.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 my-10">
          {[
            { number: '5000+', label: 'Happy Customers' },
            { number: '200+', label: 'Shoe Designs' },
            { number: '50+', label: 'Cities Served' },
          ].map((stat) => (
            <div key={stat.label} className="text-center bg-gray-50 rounded-2xl p-8">
              <p className="text-3xl font-bold text-accent-dark">{stat.number}</p>
              <p className="text-sm text-muted mt-1">{stat.label}</p>
            </div>
          ))}
        </div>
        <h3 className="text-xl font-semibold text-primary mt-10">Our Values</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-4">
          {[
            { title: 'Quality First', desc: 'We use only premium materials and work with skilled artisans to ensure every pair meets our high standards.' },
            { title: 'Customer Focus', desc: 'Your satisfaction drives everything we do. From easy returns to responsive support, we put you first.' },
            { title: 'Style & Comfort', desc: 'We believe you should not have to choose between looking good and feeling good. Our designs deliver both.' },
            { title: 'Pakistani Pride', desc: 'We are proud to design, manufacture, and deliver right here in Pakistan, supporting local industry.' },
          ].map((v) => (
            <div key={v.title} className="bg-white border border-gray-200 rounded-xl p-5">
              <h4 className="font-semibold text-primary mb-1">{v.title}</h4>
              <p className="text-sm text-muted">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
