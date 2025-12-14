import { Candy, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  return (
    <footer className="border-t border-border/40 bg-muted/30 py-8 mt-auto">
      <div className="container">
        <div className="flex flex-col items-center justify-between gap-4 md:flex-row">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Candy className="h-4 w-4" />
            </div>
            <span className="font-display text-lg font-semibold text-foreground">
              Sweet<span className="text-primary">Shop</span>
            </span>
          </Link>

          <p className="flex items-center gap-1 text-sm text-muted-foreground">
            Made with <Heart className="h-4 w-4 text-primary fill-primary" /> for sweet lovers
          </p>

          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} SweetShop. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
