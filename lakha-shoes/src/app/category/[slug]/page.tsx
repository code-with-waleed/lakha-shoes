import { Suspense } from 'react';
import { notFound } from 'next/navigation';
import { categories, getProducts } from '@/lib/products';
import CategoryClient from './CategoryClient';

const categoryNames: Record<string, string> = {
  sneakers: 'Sneakers',
  formal: 'Formal',
  casual: 'Casual',
  sandals: 'Sandals',
  loafers: 'Loafers',
  sports: 'Sports',
};

export function generateStaticParams() {
  return categories.map((cat) => ({ slug: cat.slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const categoryName = categoryNames[slug];
  if (!categoryName) notFound();

  const products = getProducts({ category: slug });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-primary">{categoryName}</h1>
          <p className="text-sm text-muted mt-1">{products.length} products</p>
        </div>
      </div>

      <Suspense fallback={<div className="text-center py-20 text-muted">Loading...</div>}>
        <CategoryClient products={products} category={slug} categoryName={categoryName} />
      </Suspense>
    </div>
  );
}
