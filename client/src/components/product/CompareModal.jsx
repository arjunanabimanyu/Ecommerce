import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { X, Trash2, ShoppingBag, Star } from 'lucide-react';
import { toggleCompare, clearCompare } from '../../redux/slices/compareSlice';
import { addToCart } from '../../redux/slices/cartSlice';

const CompareModal = () => {
  const dispatch = useDispatch();
  const compareItems = useSelector((state) => state.compare.items);

  if (compareItems.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 left-4 md:left-auto md:w-[650px] z-50 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl p-4 md:p-6 transition-all duration-300">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800 mb-4">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-base">Product Comparison</h3>
          <p className="text-xs text-slate-500">Comparing {compareItems.length} selected items</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => dispatch(clearCompare())}
            className="text-xs text-red-500 hover:underline font-semibold mr-2"
          >
            Clear All
          </button>
        </div>
      </div>

      {/* Side-by-Side Comparison Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 overflow-x-auto max-h-[350px]">
        {compareItems.map((prod) => (
          <div
            key={prod._id}
            className="relative bg-slate-50 dark:bg-slate-800/50 p-3 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 flex flex-col justify-between"
          >
            <button
              onClick={() => dispatch(toggleCompare(prod))}
              className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-500 rounded-full"
              title="Remove"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-2">
              <img
                src={prod.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300'}
                alt={prod.name}
                className="w-full h-24 object-cover rounded-xl"
              />
              <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{prod.name}</h4>
              <div className="text-sm font-extrabold text-brand-600 dark:text-brand-400">
                ₹{prod.price?.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="mt-3 space-y-1 text-[11px] border-t border-slate-200 dark:border-slate-700 pt-2 text-slate-600 dark:text-slate-300">
              <div><span className="font-semibold text-slate-400">Category:</span> {prod.category}</div>
              <div><span className="font-semibold text-slate-400">Brand:</span> {prod.brand}</div>
              <div className="flex items-center gap-1">
                <span className="font-semibold text-slate-400">Rating:</span>
                <Star className="w-3 h-3 text-amber-400 fill-current" />
                <span>{prod.rating || 4.5}</span>
              </div>
            </div>

            <button
              onClick={() => dispatch(addToCart({ product: prod, quantity: 1 }))}
              className="mt-3 w-full py-1.5 bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold rounded-xl flex items-center justify-center gap-1 shadow-sm"
            >
              <ShoppingBag className="w-3.5 h-3.5" /> Add
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CompareModal;
