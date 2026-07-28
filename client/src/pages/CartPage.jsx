import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { updateQuantity, removeFromCart, applyCoupon, removeCoupon, clearCart } from '../redux/slices/cartSlice';
import API from '../services/api';
import { ShoppingBag, Trash2, ArrowRight, Tag, Truck } from 'lucide-react';

const CartPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { items, coupon, discountAmount } = useSelector((state) => state.cart);
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState('');
  const [couponLoading, setCouponLoading] = useState(false);

  const subtotal = items.reduce((sum, item) => {
    const pPrice = item.product.discountPrice > 0 ? item.product.discountPrice : item.product.price;
    return sum + pPrice * item.quantity;
  }, 0);

  const freeShippingThreshold = 999;
  const shippingFee = subtotal >= freeShippingThreshold || subtotal === 0 ? 0 : 150;
  const tax = subtotal * 0.08; // 8% Tax
  const finalTotal = Math.max(0, subtotal - discountAmount + shippingFee + tax);

  const handleApplyCoupon = async (e) => {
    e.preventDefault();
    if (!couponInput.trim()) return;

    try {
      setCouponLoading(true);
      setCouponError('');
      const res = await API.post('/coupons/validate', {
        code: couponInput.trim(),
        cartTotal: subtotal
      });

      dispatch(applyCoupon(res.data));
      setCouponInput('');
    } catch (err) {
      setCouponError(err.response?.data?.message || 'Invalid coupon code');
    } finally {
      setCouponLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200/80 dark:border-slate-800 shadow-sm max-w-xl mx-auto my-12 space-y-6">
        <div className="w-20 h-20 bg-brand-50 dark:bg-brand-950/40 text-brand-600 dark:text-brand-400 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div className="space-y-2">
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">Your Shopping Cart is Empty</h2>
          <p className="text-slate-500 text-sm">
            Looks like you haven't added any items to your shopping cart yet.
          </p>
        </div>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-8 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-sm rounded-2xl shadow-lg shadow-brand-600/30 transition-all hover:scale-105"
        >
          Explore Catalog Now <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Title & Free Shipping Bar */}
      <div className="space-y-4">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">Shopping Cart</h1>
        
        {/* Free Shipping Progress Indicator */}
        <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-slate-200">
              <Truck className="w-4 h-4 text-brand-600" />
              {subtotal >= freeShippingThreshold
                ? 'Congratulations! You qualify for FREE Express Shipping!'
                : `Add ₹${(freeShippingThreshold - subtotal).toLocaleString('en-IN')} more to unlock FREE Express Shipping`}
            </span>
            <span className="text-brand-600 dark:text-brand-400">₹{subtotal.toLocaleString('en-IN')} / ₹999</span>
          </div>
          <div className="w-full bg-slate-100 dark:bg-slate-800 h-2.5 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-brand-600 to-indigo-500 h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.min(100, (subtotal / freeShippingThreshold) * 100)}%` }}
            />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Cart Items List Column */}
        <div className="lg:col-span-2 space-y-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm divide-y divide-slate-100 dark:divide-slate-800">
            {items.map(({ product, quantity }) => {
              const itemPrice = product.discountPrice > 0 ? product.discountPrice : product.price;
              return (
                <div key={product._id} className="py-4 first:pt-0 last:pb-0 flex flex-col sm:flex-row items-center gap-4">
                  <img
                    src={product.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300'}
                    alt={product.name}
                    className="w-20 h-20 object-cover rounded-2xl border border-slate-200 dark:border-slate-800 flex-shrink-0"
                  />

                  <div className="flex-1 space-y-1 text-center sm:text-left">
                    <Link to={`/product/${product.slug || product._id}`} className="font-bold text-slate-900 dark:text-white hover:text-brand-600 text-sm line-clamp-1">
                      {product.name}
                    </Link>
                    <p className="text-xs text-slate-400">{product.brand} • {product.category}</p>
                    <div className="text-sm font-extrabold text-brand-600 dark:text-brand-400">
                      ₹{itemPrice.toLocaleString('en-IN')}
                    </div>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-xl overflow-hidden bg-slate-50 dark:bg-slate-800">
                    <button
                      onClick={() => dispatch(updateQuantity({ productId: product._id, quantity: quantity - 1 }))}
                      className="px-2.5 py-1 text-slate-600 dark:text-slate-300 font-bold"
                    >
                      -
                    </button>
                    <span className="px-3 text-xs font-bold text-slate-900 dark:text-white">{quantity}</span>
                    <button
                      onClick={() => dispatch(updateQuantity({ productId: product._id, quantity: quantity + 1 }))}
                      className="px-2.5 py-1 text-slate-600 dark:text-slate-300 font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Total & Remove */}
                  <div className="flex items-center gap-4 sm:ml-4">
                    <span className="text-sm font-black text-slate-900 dark:text-white min-w-[70px] text-right">
                      ₹{(itemPrice * quantity).toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => dispatch(removeFromCart(product._id))}
                      className="p-2 text-slate-400 hover:text-red-500 rounded-full transition-colors"
                      title="Remove item"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center px-2">
            <button
              onClick={() => dispatch(clearCart())}
              className="text-xs text-red-500 font-bold hover:underline"
            >
              Clear Entire Cart
            </button>
            <Link to="/shop" className="text-xs text-brand-600 font-bold hover:underline">
              ← Continue Shopping
            </Link>
          </div>
        </div>

        {/* Summary Card Column */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
            <h3 className="font-extrabold text-slate-900 dark:text-white text-lg border-b border-slate-100 dark:border-slate-800 pb-3">
              Order Summary
            </h3>

            {/* Promo Code Form */}
            <form onSubmit={handleApplyCoupon} className="space-y-2">
              <label className="text-xs font-bold text-slate-600 dark:text-slate-300">Discount Coupon Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. WELCOME10"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="flex-1 px-3 py-2 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-bold text-slate-900 dark:text-white focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={couponLoading}
                  className="px-4 py-2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs rounded-xl hover:bg-slate-800"
                >
                  Apply
                </button>
              </div>
              {couponError && <p className="text-[11px] text-red-500 font-medium">{couponError}</p>}
              {coupon && (
                <div className="flex items-center justify-between text-xs bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 p-2.5 rounded-xl font-bold">
                  <span className="flex items-center gap-1"><Tag className="w-3.5 h-3.5" /> Coupon Active ({coupon.code})</span>
                  <button type="button" onClick={() => dispatch(removeCoupon())} className="text-red-500 hover:underline">Remove</button>
                </div>
              )}
            </form>

            {/* Calculations Breakdown */}
            <div className="space-y-2.5 text-xs text-slate-600 dark:text-slate-300 border-t border-slate-100 dark:border-slate-800 pt-4">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{subtotal.toLocaleString('en-IN')}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 dark:text-emerald-400 font-bold">
                  <span>Coupon Discount</span>
                  <span>-₹{discountAmount.toLocaleString('en-IN')}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="font-bold text-slate-900 dark:text-white">
                  {shippingFee === 0 ? 'FREE' : `₹${shippingFee}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span className="font-bold text-slate-900 dark:text-white">₹{tax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-base font-extrabold text-slate-900 dark:text-white border-t border-slate-100 dark:border-slate-800 pt-3">
                <span>Total Amount</span>
                <span className="text-brand-600 dark:text-brand-400">₹{finalTotal.toLocaleString('en-IN')}</span>
              </div>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-extrabold text-sm rounded-2xl shadow-xl shadow-brand-600/30 transition-all flex items-center justify-center gap-2"
            >
              Proceed to Secure Checkout <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
};

export default CartPage;
