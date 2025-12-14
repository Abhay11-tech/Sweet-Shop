import { useQuery } from '@tanstack/react-query';
import { Navigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingBag, Package, Calendar } from 'lucide-react';
import { format } from 'date-fns';

export default function Purchases() {
  const { user, isLoading: authLoading } = useAuth();

  const { data: purchases = [], isLoading } = useQuery({
    queryKey: ['purchases', user?.id],
    queryFn: async () => {
      const { data, error } = await supabase
        .from('purchases')
        .select(`
          *,
          sweets (*)
        `)
        .eq('user_id', user!.id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data;
    },
    enabled: !!user,
  });

  if (authLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1 container py-8">
        <div className="mb-8">
          <h1 className="font-display text-3xl font-bold text-foreground flex items-center gap-3">
            <ShoppingBag className="h-8 w-8 text-primary" />
            My Purchases
          </h1>
          <p className="mt-2 text-muted-foreground">
            View your purchase history
          </p>
        </div>

        {isLoading ? (
          <div className="grid gap-4">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-24 animate-pulse rounded-lg bg-muted" />
            ))}
          </div>
        ) : purchases.length === 0 ? (
          <Card className="p-12 text-center">
            <div className="flex justify-center mb-4">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <ShoppingBag className="h-8 w-8 text-muted-foreground" />
              </div>
            </div>
            <h3 className="font-display text-lg font-semibold text-foreground">
              No purchases yet
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Start shopping to see your purchase history here!
            </p>
          </Card>
        ) : (
          <div className="grid gap-4">
            {purchases.map((purchase: any) => (
              <Card key={purchase.id} className="overflow-hidden">
                <CardContent className="p-0">
                  <div className="flex items-center gap-4 p-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-muted text-3xl flex-shrink-0">
                      {purchase.sweets?.image_url ? (
                        <img
                          src={purchase.sweets.image_url}
                          alt={purchase.sweets.name}
                          className="h-full w-full object-cover rounded-lg"
                        />
                      ) : (
                        '🍬'
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-display font-semibold text-foreground truncate">
                        {purchase.sweets?.name || 'Unknown Sweet'}
                      </h3>
                      <div className="flex items-center gap-4 mt-1 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Package className="h-4 w-4" />
                          Qty: {purchase.quantity}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          {format(new Date(purchase.created_at), 'MMM d, yyyy')}
                        </span>
                      </div>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <Badge variant="secondary" className="mb-1">
                        {purchase.sweets?.category || 'other'}
                      </Badge>
                      <p className="font-display text-lg font-bold text-primary">
                        ${Number(purchase.total_price).toFixed(2)}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
