import { Sweet } from '@/types/database';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart, Package } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useNavigate } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface SweetCardProps {
  sweet: Sweet;
}

const categoryColors: Record<string, string> = {
  chocolate: 'bg-chocolate text-accent-foreground',
  candy: 'bg-primary text-primary-foreground',
  gummy: 'bg-berry text-primary-foreground',
  lollipop: 'bg-pink text-chocolate',
  pastry: 'bg-caramel text-primary-foreground',
  other: 'bg-muted text-muted-foreground',
};

const categoryEmojis: Record<string, string> = {
  chocolate: '🍫',
  candy: '🍬',
  gummy: '🐻',
  lollipop: '🍭',
  pastry: '🧁',
  other: '🍪',
};

export function SweetCard({ sweet }: SweetCardProps) {
  const { addToCart } = useCart();
  const navigate = useNavigate();

  const isOutOfStock = sweet.quantity === 0;
  const isLowStock = sweet.quantity > 0 && sweet.quantity <= 5;

  const handleAddToCart = () => {
    addToCart(sweet);
    toast.success(`Added ${sweet.name} to cart!`);
  };

  return (
    <Card className={cn(
      "group relative overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1",
      isOutOfStock && "opacity-75"
    )}>
      <div className="absolute top-3 right-3 z-10 flex flex-col gap-1">
        <Badge className={cn("text-xs font-medium", categoryColors[sweet.category])}>
          {categoryEmojis[sweet.category]} {sweet.category}
        </Badge>
        {isLowStock && (
          <Badge variant="destructive" className="text-xs">
            Only {sweet.quantity} left!
          </Badge>
        )}
        {isOutOfStock && (
          <Badge variant="secondary" className="text-xs bg-muted">
            Out of Stock
          </Badge>
        )}
      </div>

      <CardContent className="p-0">
        <div className="relative aspect-square overflow-hidden bg-muted/50">
          {sweet.image_url ? (
            <img
              src={sweet.image_url}
              alt={sweet.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-6xl">
              {categoryEmojis[sweet.category]}
            </div>
          )}
        </div>

        <div className="p-4">
          <h3 className="font-display text-lg font-semibold text-foreground line-clamp-1">
            {sweet.name}
          </h3>
          {sweet.description && (
            <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
              {sweet.description}
            </p>
          )}
          <div className="mt-3 flex items-center justify-between">
            <span className="font-display text-2xl font-bold text-primary">
              ₹{Number(sweet.price).toFixed(2)}
            </span>
            <span className="flex items-center gap-1 text-sm text-muted-foreground">
              <Package className="h-4 w-4" />
              {sweet.quantity} in stock
            </span>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className="w-full gap-2"
          variant={isOutOfStock ? "secondary" : "default"}
        >
          <ShoppingCart className="h-4 w-4" />
          {isOutOfStock ? 'Out of Stock' : 'Add to Cart'}
        </Button>
      </CardFooter>
    </Card>
  );
}
