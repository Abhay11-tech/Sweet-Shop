import { Link } from 'react-router-dom';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useSweets } from '@/hooks/useSweets';
import { SweetCard } from '@/components/sweets/SweetCard';
import { Candy, ShoppingBag, Sparkles, Heart, ArrowRight } from 'lucide-react';

export default function Index() {
  const { data: featuredSweets = [], isLoading } = useSweets();
  const displaySweets = featuredSweets.slice(0, 4);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <Header />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden py-20 lg:py-32">
          <div className="absolute inset-0 hero-gradient opacity-90" />
          <div className="absolute inset-0 overflow-hidden">
            <div className="absolute top-10 left-10 text-6xl opacity-30 animate-float">🍬</div>
            <div className="absolute top-20 right-20 text-5xl opacity-30 animate-float" style={{ animationDelay: '0.5s' }}>🍫</div>
            <div className="absolute bottom-20 left-20 text-5xl opacity-30 animate-float" style={{ animationDelay: '1s' }}>🍭</div>
            <div className="absolute bottom-10 right-10 text-6xl opacity-30 animate-float" style={{ animationDelay: '1.5s' }}>🧁</div>
            <div className="absolute top-1/2 left-1/3 text-4xl opacity-20 animate-float" style={{ animationDelay: '2s' }}>🍪</div>
          </div>

          <div className="container relative z-10">
            <div className="max-w-3xl mx-auto text-center">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background/20 backdrop-blur-sm text-primary-foreground mb-6 animate-fade-in">
                <Sparkles className="h-4 w-4" />
                <span className="text-sm font-medium">Handcrafted with love</span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-primary-foreground mb-6 animate-fade-in-delay-1">
                Welcome to the Sweetest Shop in Town
              </h1>

              <p className="text-lg sm:text-xl text-primary-foreground/90 mb-8 animate-fade-in-delay-2">
                Discover our delicious collection of artisan candies, chocolates, and treats. 
                Made with premium ingredients and a whole lot of sweetness.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-delay-3">
                <Link to="/shop">
                  <Button size="xl" variant="chocolate" className="gap-2 w-full sm:w-auto">
                    <ShoppingBag className="h-5 w-5" />
                    Shop Now
                  </Button>
                </Link>
                <Link to="/auth">
                  <Button size="xl" variant="outline" className="gap-2 w-full sm:w-auto border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground">
                    Create Account
                    <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16 bg-muted/30">
          <div className="container">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <Card className="text-center p-6 bg-card hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="h-14 w-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                      <Candy className="h-7 w-7 text-primary" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">Premium Quality</h3>
                  <p className="text-sm text-muted-foreground">
                    Only the finest ingredients go into our handcrafted sweets
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6 bg-card hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="h-14 w-14 rounded-2xl bg-pink/20 flex items-center justify-center">
                      <Heart className="h-7 w-7 text-pink" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">Made with Love</h3>
                  <p className="text-sm text-muted-foreground">
                    Every treat is crafted with care and passion
                  </p>
                </CardContent>
              </Card>

              <Card className="text-center p-6 bg-card hover:shadow-md transition-shadow">
                <CardContent className="pt-6">
                  <div className="flex justify-center mb-4">
                    <div className="h-14 w-14 rounded-2xl bg-caramel/20 flex items-center justify-center">
                      <ShoppingBag className="h-7 w-7 text-caramel" />
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-semibold mb-2">Easy Shopping</h3>
                  <p className="text-sm text-muted-foreground">
                    Browse, purchase, and enjoy in just a few clicks
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-16">
          <div className="container">
            <div className="flex items-center justify-between mb-8">
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground">
                  Featured Sweets
                </h2>
                <p className="mt-2 text-muted-foreground">
                  Our most popular treats
                </p>
              </div>
              <Link to="/shop">
                <Button variant="outline" className="gap-2">
                  View All
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>

            {isLoading ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div key={i} className="aspect-[3/4] animate-pulse rounded-lg bg-muted" />
                ))}
              </div>
            ) : displaySweets.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {displaySweets.map((sweet, index) => (
                  <div
                    key={sweet.id}
                    className="animate-fade-in"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <SweetCard sweet={sweet} />
                  </div>
                ))}
              </div>
            ) : (
              <Card className="p-12 text-center">
                <div className="flex justify-center mb-4">
                  <div className="h-16 w-16 rounded-full bg-muted flex items-center justify-center text-4xl">
                    🍬
                  </div>
                </div>
                <h3 className="font-display text-lg font-semibold text-foreground mb-2">
                  Coming Soon!
                </h3>
                <p className="text-muted-foreground">
                  Our sweet collection is being prepared. Check back soon!
                </p>
              </Card>
            )}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-gradient-to-br from-secondary via-pink-light/50 to-secondary">
          <div className="container text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-foreground mb-4">
              Ready to Satisfy Your Sweet Tooth?
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Join our sweet community and never miss out on new treats and special offers.
            </p>
            <Link to="/auth">
              <Button size="lg" className="gap-2">
                <Sparkles className="h-5 w-5" />
                Get Started
              </Button>
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
