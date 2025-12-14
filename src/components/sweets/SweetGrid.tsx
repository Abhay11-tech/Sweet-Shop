import { Sweet } from '@/types/database';
import { SweetCard } from './SweetCard';
import { Candy } from 'lucide-react';

interface SweetGridProps {
  sweets: Sweet[];
  isLoading: boolean;
}

export function SweetGrid({ sweets, isLoading }: SweetGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div
            key={i}
            className="aspect-[3/4] animate-pulse rounded-lg bg-muted"
          />
        ))}
      </div>
    );
  }

  if (sweets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
          <Candy className="h-8 w-8 text-muted-foreground" />
        </div>
        <h3 className="mt-4 font-display text-lg font-semibold text-foreground">
          No sweets found
        </h3>
        <p className="mt-2 text-sm text-muted-foreground">
          Try adjusting your search or filters
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {sweets.map((sweet, index) => (
        <div
          key={sweet.id}
          className="animate-fade-in"
          style={{ animationDelay: `${index * 50}ms` }}
        >
          <SweetCard sweet={sweet} />
        </div>
      ))}
    </div>
  );
}
