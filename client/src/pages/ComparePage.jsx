import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { clearCompare, toggleCompare } from '../redux/slices/compareSlice';
import { addToCart } from '../redux/slices/cartSlice';
import { SlidersHorizontal, Trash2, ShoppingBag, Star, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const ComparePage = () => {
  const dispatch = useDispatch();
  const compareItems = useSelector((state) => state.compare.items);

  if (compareItems.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200/80 dark:border-slate-800 shadow-sm max-w-xl mx-auto my-12 space-y-6">
        <div className="w-20 h-20 bg-brand-50 dark:bg-brand-950/40 text-brand-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <SlidersHorizontal className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">No Products Selected to Compare</h2>
          <p className="text-slate-500 text-sm">
            Add up to 4 items to your comparison matrix from the shop catalog.
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-2xl shadow-lg transition-all"
        >
          Browse Shop <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Product Matrix Comparison</h1>
          <p className="text-slate-500 text-sm">Comparing {compareItems.length} products side-by-side</p>
        </div>
        <button
          onClick={() => dispatch(clearCompare())}
          className="text-xs font-bold text-red-500 hover:underline"
        >
          Clear Matrix
        </button>
      </div>

      {/* Comparison Table */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-x-auto shadow-sm p-6">
        <table className="w-full text-left border-collapse min-w-[600px]">
          <thead>
            <tr className="border-b border-slate-100 dark:border-slate-800">
              <th className="p-4 text-xs font-bold text-slate-400 uppercase w-48">Feature / Product</th>
              {compareItems.map((prod) => (
                <th key={prod._id} className="p-4 w-64 text-center align-top">
                  <div className="space-y-2">
                    <img src={prod.images?.[0]} alt={prod.name} className="w-32 h-32 object-cover rounded-2xl mx-auto" />
                    <h3 className="font-bold text-sm text-slate-900 dark:text-white line-clamp-2">{prod.name}</h3>
                    <button
                      onClick={() => dispatch(toggleCompare(prod))}
                      className="text-xs text-red-500 hover:underline flex items-center gap-1 mx-auto"
                    >
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800 text-xs">
            <tr>
              <td className="p-4 font-bold text-slate-500">Price</td>
              {compareItems.map((p) => (
                <td key={p._id} className="p-4 text-center font-extrabold text-brand-600 text-base">
                  ₹{(p.discountPrice > 0 ? p.discountPrice : p.price).toLocaleString('en-IN')}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-500">Category</td>
              {compareItems.map((p) => <td key={p._id} className="p-4 text-center font-semibold">{p.category}</td>)}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-500">Brand</td>
              {compareItems.map((p) => <td key={p._id} className="p-4 text-center font-semibold">{p.brand}</td>)}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-500">Rating</td>
              {compareItems.map((p) => (
                <td key={p._id} className="p-4 text-center">
                  <div className="flex items-center justify-center gap-1 text-amber-400 font-bold">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="text-slate-900 dark:text-white">{p.rating || 4.5}</span>
                  </div>
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-500">Stock Availability</td>
              {compareItems.map((p) => (
                <td key={p._id} className="p-4 text-center font-bold text-emerald-600">
                  {p.stock > 0 ? `In Stock (${p.stock})` : 'Out of Stock'}
                </td>
              ))}
            </tr>
            <tr>
              <td className="p-4 font-bold text-slate-500">Action</td>
              {compareItems.map((p) => (
                <td key={p._id} className="p-4 text-center">
                  <button
                    onClick={() => dispatch(addToCart({ product: p, quantity: 1 }))}
                    className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-xl text-xs flex items-center justify-center gap-1 mx-auto shadow"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Add to Cart
                  </button>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ComparePage;
