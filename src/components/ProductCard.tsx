import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ShoppingCart } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Product {
  name: string;
  price: number;
  sizes: string[];
  color: string[];
  brand: string[];
}

interface ProductCardProps {
  product: Product;
}

const colorMap: Record<string, string> = {
  red: 'bg-red-500',
  blue: 'bg-blue-500',
  green: 'bg-green-500',
  yellow: 'bg-yellow-500',
  black: 'bg-gray-900',
  white: 'bg-white border border-gray-300',
  pink: 'bg-pink-500',
  purple: 'bg-purple-500',
  orange: 'bg-orange-500',
};

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <Card className="product-card group animate-fade-in">
      {/* Product Image Placeholder */}
      <div className="relative aspect-[3/4] bg-gradient-to-br from-secondary to-muted flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/5 to-transparent" />
        <span className="text-6xl opacity-20">👕</span>
        <Button 
          size="icon" 
          variant="secondary"
          className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 shadow-lg"
        >
          <ShoppingCart className="h-4 w-4" />
        </Button>
      </div>
      
      <CardContent className="p-4 space-y-3">
        {/* Brand */}
        <div className="flex gap-1 flex-wrap">
          {(product.brand || []).map((b, index) => (
            <Badge key={index} variant="secondary" className="text-xs capitalize">
              {b}
            </Badge>
          ))}
        </div>
        
        {/* Product Name */}
        <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5rem]">
          {product.name}
        </h3>
        
        {/* Price */}
        <p className="price-tag text-lg">₹{product.price}</p>
        
        {/* Sizes */}
        {(product.sizes || []).length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Sizes:</span>
            <div className="flex gap-1">
              {product.sizes.map((size, index) => (
                <span 
                  key={index} 
                  className="text-xs px-2 py-0.5 bg-secondary rounded font-medium"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
        )}
        
        {/* Colors */}
        {(product.color || []).length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Colors:</span>
            <div className="flex gap-1">
              {product.color.map((c, index) => (
                <span 
                  key={index} 
                  className={`w-4 h-4 rounded-full ${colorMap[c.toLowerCase()] || 'bg-gray-400'}`}
                  title={c}
                />
              ))}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default ProductCard;
