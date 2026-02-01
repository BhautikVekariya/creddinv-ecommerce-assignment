import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ShoppingBag, ArrowRight, Truck, Shield, RefreshCw } from 'lucide-react';
import { useAuth } from '@/contexts/AuthContext';

const Home: React.FC = () => {
  const { isAuthenticated } = useAuth();

  const features = [
    {
      icon: Truck,
      title: 'Free Shipping',
      description: 'Free shipping on orders over ₹999',
    },
    {
      icon: Shield,
      title: 'Secure Payment',
      description: '100% secure payment gateway',
    },
    {
      icon: RefreshCw,
      title: 'Easy Returns',
      description: '30-day hassle-free returns',
    },
  ];

  const categories = [
    { name: 'Shirts', emoji: '👔' },
    { name: 'T-Shirts', emoji: '👕' },
    { name: 'Jeans', emoji: '👖' },
    { name: 'Jackets', emoji: '🧥' },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="bg-navbar text-navbar-foreground">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-6 w-6" />
              <span className="text-xl font-bold">E-Shop</span>
            </div>
            <div className="flex items-center gap-4">
              {isAuthenticated ? (
                <Link to="/productlist">
                  <Button variant="secondary" size="sm">
                    Browse Products
                  </Button>
                </Link>
              ) : (
                <Link to="/login">
                  <Button variant="secondary" size="sm">
                    Sign In
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary/10 via-background to-secondary/20 py-20 lg:py-32">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              Discover Your
              <span className="text-primary"> Perfect Style</span>
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Shop the latest trends in men's fashion. Quality clothing at affordable prices with free shipping on orders over ₹999.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to={isAuthenticated ? '/productlist' : '/login'}>
                <Button size="lg" className="w-full sm:w-auto">
                  Shop Now
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </Link>
              <Link to={isAuthenticated ? '/productlist' : '/login'}>
                <Button variant="outline" size="lg" className="w-full sm:w-auto">
                  View Collections
                </Button>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary/5 rounded-full blur-2xl" />
        <div className="absolute bottom-10 right-10 w-32 h-32 bg-primary/10 rounded-full blur-3xl" />
      </section>

      {/* Categories */}
      <section className="py-16 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-2xl md:text-3xl font-bold text-center mb-10">Shop by Category</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {categories.map((category) => (
              <Link
                key={category.name}
                to={isAuthenticated ? '/productlist' : '/login'}
                className="group bg-card rounded-xl p-6 md:p-8 text-center shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1"
              >
                <span className="text-4xl md:text-5xl mb-4 block">{category.emoji}</span>
                <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature) => (
              <div key={feature.title} className="text-center">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <feature.icon className="h-6 w-6 text-primary" />
                </div>
                <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-navbar text-navbar-foreground">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Upgrade Your Wardrobe?</h2>
          <p className="text-navbar-foreground/80 mb-8 max-w-xl mx-auto">
            Join thousands of satisfied customers. Sign in now to explore our exclusive collection.
          </p>
          <Link to={isAuthenticated ? '/productlist' : '/login'}>
            <Button size="lg" variant="secondary">
              {isAuthenticated ? 'Browse Products' : 'Get Started'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <ShoppingBag className="h-5 w-5 text-muted-foreground" />
              <span className="font-semibold">E-Shop</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2026 E-Shop. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;
