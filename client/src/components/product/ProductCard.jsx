import React from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Heart, ShoppingBag, Star, SlidersHorizontal, Eye } from 'lucide-react';
import { addToCart } from '../../redux/slices/cartSlice';
import { toggleWishlist } from '../../redux/slices/wishlistSlice';
import { toggleCompare } from '../../redux/slices/compareSlice';
import { getImageUrl } from '../../utils/formatters';

const ProductCard = ({ product }) => {
  const dispatch = useDispatch();
  
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const compareItems = useSelector((state) => state.compare.items);

  const isWishlisted = wishlistItems.some((item) => item._id === product._id);
  const isCompared = compareItems.some((item) => item._id === product._id);

  const calculateDiscountPercentage = (price, discountPrice) => {
    if (!discountPrice || discountPrice >= price) return null;
    return Math.round(((price - discountPrice) / price) * 100);
  };

  const discountPercent = calculateDiscountPercentage(product.price, product.discountPrice);
  const finalPrice = product.discountPrice > 0 ? product.discountPrice : product.price;

  const mainImg = product.images && product.images.length > 0 ? getImageUrl(product.images[0]) : getImageUrl(null);

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-brand-500/30 transition-all duration-300 flex flex-col h-full">
      
      {/* Product Image Container */}
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={mainImg}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600';
          }}
        />

        {/* Badges Overlay */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5 z-10">
          {discountPercent && (
            <span className="px-2.5 py-1 bg-rose-500 text-white text-[11px] font-bold rounded-full shadow">
              -{discountPercent}%
            </span>
          )}
          {product.isFeatured && (
            <span className="px-2.5 py-1 bg-amber-500 text-white text-[11px] font-bold rounded-full shadow">
              Featured
            </span>
          )}
          {product.isTrending && (
            <span className="px-2.5 py-1 bg-indigo-600 text-white text-[11px] font-bold rounded-full shadow">
              Trending
            </span>
          )}
        </div>

        {/* Action Quick Buttons */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
          
          {/* Wishlist Button */}
          <button
            onClick={() => dispatch(toggleWishlist(product))}
            className={`p-2.5 rounded-full shadow-lg backdrop-blur-md transition-all ${
              isWishlisted
                ? 'bg-rose-500 text-white scale-110'
                : 'bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 hover:text-rose-500'
            }`}
            title="Add to Wishlist"
          >
            <Heart className="w-4 h-4 fill-current" />
          </button>

          {/* Compare Button */}
          <button
            onClick={() => dispatch(toggleCompare(product))}
            className={`p-2.5 rounded-full shadow-lg backdrop-blur-md transition-all ${
              isCompared
                ? 'bg-brand-600 text-white scale-110'
                : 'bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 hover:text-brand-600'
            }`}
            title="Compare Product"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          {/* Quick View Details Link */}
          <Link
            to={`/product/${product.slug || product._id}`}
            className="p-2.5 bg-white/90 dark:bg-slate-900/90 text-slate-700 dark:text-slate-200 hover:text-brand-600 rounded-full shadow-lg backdrop-blur-md transition-colors"
            title="Quick View"
          >
            <Eye className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Product Content Details */}
      <div className="p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 font-semibold mb-1">
            <span>{product.category}</span>
            <span>{product.brand}</span>
          </div>

          <Link to={`/product/${product.slug || product._id}`}>
            <h3 className="text-base font-bold text-slate-900 dark:text-white line-clamp-2 hover:text-brand-600 dark:hover:text-brand-400 transition-colors">
              {product.name}
            </h3>
          </Link>
        </div>

        {/* Rating Breakdown & Stock Status */}
        <div className="flex items-center gap-1.5 text-xs">
          <div className="flex items-center text-amber-400">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span className="font-bold text-slate-900 dark:text-white ml-1">
              {product.rating ? product.rating.toFixed(1) : '4.5'}
            </span>
          </div>
          <span className="text-slate-400">({product.numReviews || 10})</span>

          <span className="ml-auto text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
            {product.stock > 0 ? 'In Stock' : 'Out of Stock'}
          </span>
        </div>

        {/* Price & Add to Cart Footer */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
          <div className="flex flex-col">
            <span className="text-lg font-extrabold text-slate-900 dark:text-white">
              ₹{finalPrice.toLocaleString('en-IN')}
            </span>
            {product.discountPrice > 0 && (
              <span className="text-xs text-slate-400 line-through">
                ₹{product.price.toLocaleString('en-IN')}
              </span>
            )}
          </div>

          <button
            onClick={() => dispatch(addToCart({ product, quantity: 1 }))}
            disabled={product.stock <= 0}
            className="flex items-center gap-1.5 px-3.5 py-2 bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 dark:disabled:bg-slate-800 text-white text-xs font-semibold rounded-xl shadow-md shadow-brand-500/20 transition-all active:scale-95"
          >
            <ShoppingBag className="w-4 h-4" />
            Add
          </button>
        </div>

      </div>

    </div>
  );
};

export default ProductCard;
