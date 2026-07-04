'use client';

export default function Newsletter() {
  return (
    <section className="bg-accent/10 py-16 sm:py-20">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="text-2xl sm:text-3xl font-bold text-primary">Stay in the Loop</h2>
        <p className="text-muted mt-3 text-sm sm:text-base">
          Subscribe to get exclusive offers, new arrivals, and 10% off your first order.
        </p>
        <form
          onSubmit={(e) => e.preventDefault()}
          className="mt-6 flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
        >
          <input
            type="email"
            placeholder="Enter your email"
            className="flex-1 px-5 py-3 border border-gray-300 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
            required
          />
          <button
            type="submit"
            className="px-8 py-3 bg-primary text-white text-sm font-medium rounded-full hover:bg-primary/90 transition-colors whitespace-nowrap"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
}
