import React, { useState, useEffect, useMemo } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Navbar from '@/components/Navbar';
import ProductCard from '@/components/ProductCard';
import ProductFilters from '@/components/ProductFilters';
import { Loader2, PackageX, SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

interface Product {
  name: string;
  price: number;
  sizes: string[];
  color: string[];
  brand: string[];
}

interface FilterState {
  maxPrice: number;
  selectedColors: string[];
  selectedSizes: string[];
}

const ProductList: React.FC = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Calculate max price from products
  const maxProductPrice = useMemo(() => {
    if (products.length === 0) return 1000;
    return Math.max(...products.map((p) => p.price));
  }, [products]);

  const [filters, setFilters] = useState<FilterState>({
    maxPrice: 10000,
    selectedColors: [],
    selectedSizes: [],
  });

  // Update max price when products load
  useEffect(() => {
    if (products.length > 0) {
      setFilters((prev) => ({
        ...prev,
        maxPrice: Math.max(...products.map((p) => p.price)),
      }));
    }
  }, [products]);

  // Extract available colors and sizes from products
  const availableColors = useMemo(() => {
    const colors = new Set<string>();
    products.forEach((p) => (p.color || []).forEach((c) => colors.add(c.toLowerCase())));
    return Array.from(colors);
  }, [products]);

  const availableSizes = useMemo(() => {
    const sizes = new Set<string>();
    products.forEach((p) => (p.sizes || []).forEach((s) => sizes.add(s)));
    return Array.from(sizes).sort();
  }, [products]);

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      if (!user?.token) return;

      try {
        const response = await fetch('https://coding-assignment-server.vercel.app/products', {
          method: 'GET',
          headers: {
            'authorization': `Bearer ${user.token}`,
          },
        });

        if (!response.ok) {
          throw new Error('Failed to fetch products');
        }

        const data = await response.json();
        setProducts(data.data || []);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load products');
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, [user]);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      // Price filter
      if (product.price > filters.maxPrice) return false;

      // Color filter
      if (filters.selectedColors.length > 0) {
        const productColors = (product.color || []).map((c) => c.toLowerCase());
        const hasMatchingColor = filters.selectedColors.some((c) =>
          productColors.includes(c.toLowerCase())
        );
        if (!hasMatchingColor) return false;
      }

      // Size filter
      if (filters.selectedSizes.length > 0) {
        const hasMatchingSize = filters.selectedSizes.some((s) =>
          (product.sizes || []).includes(s)
        );
        if (!hasMatchingSize) return false;
      }

      return true;
    });
  }, [products, filters]);

  const handleClearFilters = () => {
    setFilters({
      maxPrice: maxProductPrice,
      selectedColors: [],
      selectedSizes: [],
    });
  };

  const activeFiltersCount =
    (filters.maxPrice < maxProductPrice ? 1 : 0) +
    filters.selectedColors.length +
    filters.selectedSizes.length;

  const FiltersComponent = (
    <ProductFilters
      filters={filters}
      onFilterChange={setFilters}
      availableColors={availableColors}
      availableSizes={availableSizes}
      maxProductPrice={maxProductPrice}
      onClearFilters={handleClearFilters}
    />
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <main className="container mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold">Products</h1>
            <p className="text-muted-foreground text-sm mt-1">
              {filteredProducts.length} of {products.length} products
            </p>
          </div>

          {/* Mobile Filter Button */}
          <Sheet open={mobileFiltersOpen} onOpenChange={setMobileFiltersOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden relative">
                <SlidersHorizontal className="h-4 w-4 mr-2" />
                Filters
                {activeFiltersCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-primary text-primary-foreground text-xs w-5 h-5 rounded-full flex items-center justify-center">
                    {activeFiltersCount}
                  </span>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-[300px] sm:w-[350px]">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">{FiltersComponent}</div>
            </SheetContent>
          </Sheet>
        </div>

        <div className="flex gap-6">
          {/* Desktop Filters Sidebar */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24">{FiltersComponent}</div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            {isLoading ? (
              <div className="flex items-center justify-center py-20">
                <div className="flex flex-col items-center gap-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                  <p className="text-muted-foreground">Loading products...</p>
                </div>
              </div>
            ) : error ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <PackageX className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-destructive font-medium">{error}</p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={() => window.location.reload()}
                  >
                    Try Again
                  </Button>
                </div>
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="flex items-center justify-center py-20">
                <div className="text-center">
                  <PackageX className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">No products match your filters</p>
                  <Button
                    variant="outline"
                    className="mt-4"
                    onClick={handleClearFilters}
                  >
                    <X className="h-4 w-4 mr-2" />
                    Clear Filters
                  </Button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={index} product={product} />
                ))}
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductList;
