import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { SweetCategory } from '@/types/database';
import { Search, SlidersHorizontal } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';

interface SweetFiltersProps {
  search: string;
  onSearchChange: (value: string) => void;
  category: SweetCategory | '';
  onCategoryChange: (value: SweetCategory | '') => void;
  minPrice: string;
  onMinPriceChange: (value: string) => void;
  maxPrice: string;
  onMaxPriceChange: (value: string) => void;
}

const categories: { value: SweetCategory | ''; label: string }[] = [
  { value: '', label: 'All Categories' },
  { value: 'chocolate', label: '🍫 Chocolate' },
  { value: 'candy', label: '🍬 Candy' },
  { value: 'gummy', label: '🐻 Gummy' },
  { value: 'lollipop', label: '🍭 Lollipop' },
  { value: 'pastry', label: '🧁 Pastry' },
  { value: 'other', label: '🍪 Other' },
];

export function SweetFilters({
  search,
  onSearchChange,
  category,
  onCategoryChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
}: SweetFiltersProps) {
  const FiltersContent = () => (
    <div className="flex flex-col gap-4">
      <div className="space-y-2">
        <Label htmlFor="category">Category</Label>
        <Select value={category} onValueChange={(v) => onCategoryChange(v as SweetCategory | '')}>
          <SelectTrigger id="category">
            <SelectValue placeholder="All Categories" />
          </SelectTrigger>
          <SelectContent>
            {categories.map((cat) => (
              <SelectItem key={cat.value} value={cat.value || 'all'}>
                {cat.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label>Price Range</Label>
        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Min"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            min="0"
            step="0.01"
          />
          <Input
            type="number"
            placeholder="Max"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            min="0"
            step="0.01"
          />
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search sweets..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="pl-9"
        />
      </div>

      {/* Desktop filters */}
      <div className="hidden sm:flex sm:items-end sm:gap-3">
        <div className="w-48">
          <Select value={category} onValueChange={(v) => onCategoryChange(v === 'all' ? '' : v as SweetCategory)}>
            <SelectTrigger>
              <SelectValue placeholder="All Categories" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((cat) => (
                <SelectItem key={cat.value || 'all'} value={cat.value || 'all'}>
                  {cat.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-2">
          <Input
            type="number"
            placeholder="Min ₹"
            value={minPrice}
            onChange={(e) => onMinPriceChange(e.target.value)}
            min="0"
            step="0.01"
            className="w-24"
          />
          <Input
            type="number"
            placeholder="Max ₹"
            value={maxPrice}
            onChange={(e) => onMaxPriceChange(e.target.value)}
            min="0"
            step="0.01"
            className="w-24"
          />
        </div>
      </div>

      {/* Mobile filters */}
      <Sheet>
        <SheetTrigger asChild className="sm:hidden">
          <Button variant="outline" size="icon">
            <SlidersHorizontal className="h-4 w-4" />
          </Button>
        </SheetTrigger>
        <SheetContent>
          <SheetHeader>
            <SheetTitle>Filters</SheetTitle>
            <SheetDescription>Filter sweets by category and price</SheetDescription>
          </SheetHeader>
          <div className="mt-6">
            <FiltersContent />
          </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
