import React from 'react';
import { Filter, RotateCcw, Star } from 'lucide-react';

const ProductFilters = ({
  categories = [],
  brands = [],
  selectedCategory,
  setSelectedCategory,
  selectedBrand,
  setSelectedBrand,
  priceRange,
  setPriceRange,
  minRating,
  setMinRating,
  inStockOnly,
  setInStockOnly,
  onReset
}) => {
  return (
    <aside className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800/80 space-y-6">
      
      {/* Header & Reset Button */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-2">
          <Filter className="w-5 h-5 text-brand-600 dark:text-brand-400" />
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Filters</h3>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-1 text-xs font-semibold text-slate-500 hover:text-brand-600 transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      </div>

      {/* Category Filter */}
      <div>
        <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">Categories</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer hover:text-brand-600">
            <input
              type="radio"
              name="category"
              checked={selectedCategory === 'all'}
              onChange={() => setSelectedCategory('all')}
              className="text-brand-600 focus:ring-brand-500 rounded-full"
            />
            <span>All Categories</span>
          </label>
          {categories.map((cat) => {
            const isChecked = selectedCategory === cat.slug || selectedCategory?.toLowerCase() === cat.name?.toLowerCase();
            return (
              <label key={cat._id || cat.slug} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer hover:text-brand-600">
                <input
                  type="radio"
                  name="category"
                  checked={isChecked}
                  onChange={() => setSelectedCategory(cat.slug)}
                  className="text-brand-600 focus:ring-brand-500 rounded-full"
                />
                <span>{cat.name}</span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Brand Filter */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">Brands</h4>
        <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
          <label className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer hover:text-brand-600">
            <input
              type="radio"
              name="brand"
              checked={selectedBrand === 'all'}
              onChange={() => setSelectedBrand('all')}
              className="text-brand-600 focus:ring-brand-500 rounded-full"
            />
            <span>All Brands</span>
          </label>
          {brands.map((b) => (
            <label key={b._id || b.slug} className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400 cursor-pointer hover:text-brand-600">
              <input
                type="radio"
                name="brand"
                checked={selectedBrand === b.name || selectedBrand === b.slug}
                onChange={() => setSelectedBrand(b.name)}
                className="text-brand-600 focus:ring-brand-500 rounded-full"
              />
              <span>{b.name}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-2">
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">Max Price</h4>
          <span className="text-xs font-bold text-brand-600 dark:text-brand-400">₹{priceRange.toLocaleString('en-IN')}</span>
        </div>
        <input
          type="range"
          min="500"
          max="50000"
          step="500"
          value={priceRange}
          onChange={(e) => setPriceRange(Number(e.target.value))}
          className="w-full accent-brand-600 bg-slate-200 dark:bg-slate-700 h-2 rounded-lg cursor-pointer"
        />
        <div className="flex justify-between text-[11px] text-slate-400 mt-1">
          <span>₹500</span>
          <span>₹50,000+</span>
        </div>
      </div>

      {/* Minimum Rating Filter */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-3">Minimum Rating</h4>
        <div className="space-y-1.5">
          {[4, 3, 2, 1].map((stars) => (
            <button
              key={stars}
              type="button"
              onClick={() => setMinRating(minRating === stars ? 0 : stars)}
              className={`w-full flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-medium transition-colors ${
                minRating === stars
                  ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-600 dark:text-amber-400 border border-amber-300 dark:border-amber-700'
                  : 'hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400'
              }`}
            >
              <div className="flex items-center text-amber-400">
                {Array.from({ length: stars }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>
              <span>& Up</span>
            </button>
          ))}
        </div>
      </div>

      {/* In Stock Toggle */}
      <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
        <label className="flex items-center justify-between cursor-pointer">
          <span className="text-sm font-semibold text-slate-900 dark:text-white">In Stock Only</span>
          <input
            type="checkbox"
            checked={inStockOnly}
            onChange={(e) => setInStockOnly(e.target.checked)}
            className="w-4 h-4 text-brand-600 rounded focus:ring-brand-500"
          />
        </label>
      </div>

    </aside>
  );
};

export default ProductFilters;
