import { useState, useMemo } from 'react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { SweetFilters } from '@/components/sweets/SweetFilters';
import { SweetGrid } from '@/components/sweets/SweetGrid';
import { useSweets } from '@/hooks/useSweets';
import { SweetCategory } from '@/types/database';
import { Candy } from 'lucide-react';

export default function Shop() {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<SweetCategory | ''>('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const filters = useMemo(() => ({
    search: search || undefined,
    category: category || undefined,
    minPrice: minPrice ? parseFloat(minPrice) : undefined,
    maxPrice: maxPrice ? parseFloat(maxPrice) : undefined,
  }), [search, category, minPrice, maxPrice]);

  const { data: sweets = [], isLoading } = useSweets(filters);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-secondary via-pink-light/30 to-background py-12">
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <div className="absolute -top-10 -right-10 h-40 w-40 rounded-full bg-primary/10 blur-3xl" />
            <div className="absolute -bottom-10 -left-10 h-40 w-40 rounded-full bg-pink/20 blur-3xl" />
          </div>

          <div className="container relative">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Candy className="h-6 w-6" />
              </div>
              <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                Sweet<span className="text-primary">Shop</span>
              </h1>
            </div>
            <p className="text-lg text-muted-foreground max-w-xl">
              Browse our delicious collection of handcrafted sweets. Find your favorites and treat yourself!
            </p>
          </div>
        </section>

        {/* Filters & Products */}
        <section className="container py-8">
          <div className="mb-8">
            <SweetFilters
              search={search}
              onSearchChange={setSearch}
              category={category}
              onCategoryChange={setCategory}
              minPrice={minPrice}
              onMinPriceChange={setMinPrice}
              maxPrice={maxPrice}
              onMaxPriceChange={setMaxPrice}
            />
          </div>

          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              {isLoading ? 'Loading...' : `${sweets.length} sweet${sweets.length !== 1 ? 's' : ''} found`}
            </p>
          </div>

          <SweetGrid sweets={sweets} isLoading={isLoading} />
        </section>
      </main>

      <Footer />
    </div>
  );
}
