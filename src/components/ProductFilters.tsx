import React from 'react';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Slider } from '@/components/ui/slider';
import { X, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface FilterState {
  maxPrice: number;
  selectedColors: string[];
  selectedSizes: string[];
}

interface ProductFiltersProps {
  filters: FilterState;
  onFilterChange: (filters: FilterState) => void;
  availableColors: string[];
  availableSizes: string[];
  maxProductPrice: number;
  onClearFilters: () => void;
}

const colorDisplayMap: Record<string, { bg: string; border?: string }> = {
  red: { bg: 'bg-red-500' },
  blue: { bg: 'bg-blue-500' },
  green: { bg: 'bg-green-500' },
  yellow: { bg: 'bg-yellow-500' },
  black: { bg: 'bg-gray-900' },
  white: { bg: 'bg-white', border: 'border border-gray-300' },
  pink: { bg: 'bg-pink-500' },
  purple: { bg: 'bg-purple-500' },
  orange: { bg: 'bg-orange-500' },
};

const ProductFilters: React.FC<ProductFiltersProps> = ({
  filters,
  onFilterChange,
  availableColors,
  availableSizes,
  maxProductPrice,
  onClearFilters,
}) => {
  const handlePriceChange = (value: number[]) => {
    onFilterChange({ ...filters, maxPrice: value[0] });
  };

  const handleColorToggle = (color: string) => {
    const newColors = filters.selectedColors.includes(color)
      ? filters.selectedColors.filter((c) => c !== color)
      : [...filters.selectedColors, color];
    onFilterChange({ ...filters, selectedColors: newColors });
  };

  const handleSizeToggle = (size: string) => {
    const newSizes = filters.selectedSizes.includes(size)
      ? filters.selectedSizes.filter((s) => s !== size)
      : [...filters.selectedSizes, size];
    onFilterChange({ ...filters, selectedSizes: newSizes });
  };

  const hasActiveFilters =
    filters.maxPrice < maxProductPrice ||
    filters.selectedColors.length > 0 ||
    filters.selectedSizes.length > 0;

  return (
    <div className="bg-card rounded-lg border p-5 space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Filter className="h-4 w-4 text-primary" />
          <h2 className="font-semibold text-lg">Filters</h2>
        </div>
        {hasActiveFilters && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onClearFilters}
            className="text-destructive hover:text-destructive"
          >
            <X className="h-4 w-4 mr-1" />
            Clear
          </Button>
        )}
      </div>

      {/* Price Filter */}
      <div className="space-y-4">
        <Label className="text-sm font-medium">
          Price Range (Up to ₹{filters.maxPrice})
        </Label>
        <Slider
          value={[filters.maxPrice]}
          onValueChange={handlePriceChange}
          max={maxProductPrice}
          min={0}
          step={100}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-muted-foreground">
          <span>₹0</span>
          <span>₹{maxProductPrice}</span>
        </div>
      </div>

      {/* Color Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Color</Label>
        <div className="space-y-2">
          {availableColors.map((color) => {
            const colorStyle = colorDisplayMap[color.toLowerCase()] || { bg: 'bg-gray-400' };
            return (
              <div key={color} className="flex items-center space-x-3">
                <Checkbox
                  id={`color-${color}`}
                  checked={filters.selectedColors.includes(color)}
                  onCheckedChange={() => handleColorToggle(color)}
                />
                <label
                  htmlFor={`color-${color}`}
                  className="flex items-center gap-2 text-sm cursor-pointer capitalize"
                >
                  <span
                    className={`w-4 h-4 rounded-full ${colorStyle.bg} ${colorStyle.border || ''}`}
                  />
                  {color}
                </label>
              </div>
            );
          })}
        </div>
      </div>

      {/* Size Filter */}
      <div className="space-y-3">
        <Label className="text-sm font-medium">Size</Label>
        <div className="space-y-2">
          {availableSizes.map((size) => (
            <div key={size} className="flex items-center space-x-3">
              <Checkbox
                id={`size-${size}`}
                checked={filters.selectedSizes.includes(size)}
                onCheckedChange={() => handleSizeToggle(size)}
              />
              <label
                htmlFor={`size-${size}`}
                className="text-sm cursor-pointer"
              >
                {size}
              </label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProductFilters;
