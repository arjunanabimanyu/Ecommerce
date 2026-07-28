import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import confetti from 'canvas-confetti';
import { clearCart } from '../redux/slices/cartSlice';
import API from '../services/api';
import { CreditCard, Truck, MapPin, CheckCircle2, Lock, Smartphone } from 'lucide-react';

const CheckoutPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { items, discountAmount } = useSelector((state) => state.cart);
  const { user } = useSelector((state) => state.auth);

  const [step, setStep] = useState(1);
  const [selectedAddress, setSelectedAddress] = useState(
    user?.addresses?.[0] || {
      street: '123 Main Street, Apt 4B',
      city: 'Mumbai',
      state: 'Maharashtra',
      zipCode: '400001',
      country: 'India',
      phone: '+91 98765 43210'
    }
  );

  const [paymentMethod, setPaymentMethod] = useState('Razorpay');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const itemsPrice = items.reduce((sum, item) => {
    const pPrice = item.product.discountPrice > 0 ? item.product.discountPrice : item.product.price;
    return sum + pPrice * item.quantity;
  }, 0);

  const shippingPrice = itemsPrice >= 999 ? 0 : 150;
  const taxPrice = itemsPrice * 0.08;
  const totalPrice = Math.max(0, itemsPrice - discountAmount + shippingPrice + taxPrice);

  const handlePlaceOrder = async () => {
    try {
      setIsSubmitting(true);
      setErrorMsg('');

      const orderPayload = {
        orderItems: items.map((i) => ({
          product: i.product._id,
          name: i.product.name,
          image: i.product.images?.[0] || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300',
          price: i.product.discountPrice > 0 ? i.product.discountPrice : i.product.price,
          quantity: i.quantity
        })),
        shippingAddress: selectedAddress,
        paymentMethod,
        itemsPrice,
        taxPrice,
        shippingPrice,
        discountAmount,
        totalPrice,
        paymentResult: {
          id: `${paymentMethod.toUpperCase()}-${Date.now()}`,
          status: paymentMethod === 'COD' ? 'PENDING' : 'COMPLETED',
          email_address: user?.email || 'customer@example.com'
        }
      };

      const res = await API.post('/orders', orderPayload);
      const createdOrder = res.data.data;

      // Launch Confetti Celebration Animation!
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

      dispatch(clearCart());
      navigate(`/order-success/${createdOrder._id}`);
    } catch (err) {
      setErrorMsg(err.response?.data?.message || 'Failed to place order. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold">No items in cart to checkout</h2>
        <button onClick={() => navigate('/shop')} className="mt-4 px-6 py-2 bg-brand-600 text-white rounded-xl">
          Shop Now
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      
      {/* Step Wizard Header */}
      <div className="flex items-center justify-between bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className={`flex items-center gap-2 text-sm font-extrabold ${step >= 1 ? 'text-brand-600' : 'text-slate-400'}`}>
          <div className="w-8 h-8 rounded-full bg-brand-500/10 flex items-center justify-center font-bold">1</div>
          <span>Shipping Address</span>
        </div>
        <div className="h-0.5 w-12 bg-slate-200 dark:bg-slate-800"></div>
        <div className={`flex items-center gap-2 text-sm font-extrabold ${step >= 2 ? 'text-brand-600' : 'text-slate-400'}`}>
          <div className="w-8 h-8 rounded-full bg-brand-500/10 flex items-center justify-center font-bold">2</div>
          <span>Payment Gateway</span>
        </div>
        <div className="h-0.5 w-12 bg-slate-200 dark:bg-slate-800"></div>
        <div className={`flex items-center gap-2 text-sm font-extrabold ${step >= 3 ? 'text-brand-600' : 'text-slate-400'}`}>
          <div className="w-8 h-8 rounded-full bg-brand-500/10 flex items-center justify-center font-bold">3</div>
          <span>Review & Place</span>
        </div>
      </div>

      {errorMsg && (
        <div className="p-4 bg-red-50 text-red-600 text-sm font-bold rounded-2xl border border-red-200">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Main Step Body */}
        <div className="lg:col-span-2 space-y-6">
          
          {step === 1 && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-brand-600" /> Shipping Destination Address
              </h2>

              <div className="space-y-4">
                <div className="p-4 border-2 border-brand-600 bg-brand-50/20 rounded-2xl space-y-1">
                  <div className="flex justify-between font-bold text-sm text-slate-900 dark:text-white">
                    <span>{user?.name || 'Customer'}</span>
                    <span className="text-xs text-brand-600 font-extrabold">Default Shipping</span>
                  </div>
                  <p className="text-xs text-slate-600 dark:text-slate-300">{selectedAddress.street}</p>
                  <p className="text-xs text-slate-600 dark:text-slate-300">
                    {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode}, {selectedAddress.country}
                  </p>
                  <p className="text-xs text-slate-500">Phone: {selectedAddress.phone}</p>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl shadow-lg shadow-brand-600/30 transition-all text-sm"
              >
                Continue to Payment Method →
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-brand-600" /> Select Payment Method
              </h2>

              <div className="space-y-3">
                
                {/* Razorpay Option */}
                <label className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'Razorpay' ? 'border-brand-600 bg-brand-50/20' : 'border-slate-200 dark:border-slate-800'
                }`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'Razorpay'} onChange={() => setPaymentMethod('Razorpay')} />
                  <Smartphone className="w-6 h-6 text-indigo-500" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Razorpay (UPI / GooglePay / Netbanking / Card)</h4>
                    <p className="text-xs text-slate-400">Pay securely via UPI, PhonePe, Paytm, Indian Cards</p>
                  </div>
                </label>

                {/* Stripe Card Option */}
                <label className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'Stripe' ? 'border-brand-600 bg-brand-50/20' : 'border-slate-200 dark:border-slate-800'
                }`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'Stripe'} onChange={() => setPaymentMethod('Stripe')} />
                  <CreditCard className="w-6 h-6 text-brand-600" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Credit / Debit Card (Stripe)</h4>
                    <p className="text-xs text-slate-400">Secure 256-bit encrypted card checkout</p>
                  </div>
                </label>

                {/* Cash on Delivery Option */}
                <label className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                  paymentMethod === 'COD' ? 'border-brand-600 bg-brand-50/20' : 'border-slate-200 dark:border-slate-800'
                }`}>
                  <input type="radio" name="payment" checked={paymentMethod === 'COD'} onChange={() => setPaymentMethod('COD')} />
                  <Truck className="w-6 h-6 text-emerald-500" />
                  <div className="flex-1">
                    <h4 className="font-bold text-sm text-slate-900 dark:text-white">Cash on Delivery (COD)</h4>
                    <p className="text-xs text-slate-400">Pay with cash upon door delivery</p>
                  </div>
                </label>

              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep(1)}
                  className="px-6 py-3.5 bg-slate-100 dark:bg-slate-800 font-bold rounded-2xl text-xs text-slate-700 dark:text-slate-300"
                >
                  ← Back
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="flex-1 py-3.5 bg-brand-600 hover:bg-brand-700 text-white font-bold rounded-2xl shadow-lg shadow-brand-600/30 transition-all text-sm"
                >
                  Review Order Details →
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 space-y-6 shadow-sm">
              <h2 className="text-xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-500" /> Confirm & Place Order
              </h2>

              <div className="space-y-4">
                <div className="p-4 bg-slate-50 dark:bg-slate-800/50 rounded-2xl text-xs space-y-1">
                  <h4 className="font-bold text-slate-900 dark:text-white">Shipping To:</h4>
                  <p>{selectedAddress.street}, {selectedAddress.city}, {selectedAddress.state} {selectedAddress.zipCode}</p>
                  <p>Payment Method: <strong className="text-brand-600">{paymentMethod}</strong></p>
                </div>

                <div className="divide-y divide-slate-100 dark:divide-slate-800">
                  {items.map(({ product, quantity }) => (
                    <div key={product._id} className="py-3 flex items-center justify-between text-xs">
                      <div className="flex items-center gap-3">
                        <img src={product.images?.[0]} alt={product.name} className="w-10 h-10 rounded-lg object-cover" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white line-clamp-1">{product.name}</p>
                          <p className="text-slate-400">Qty: {quantity}</p>
                        </div>
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">
                        ₹{((product.discountPrice > 0 ? product.discountPrice : product.price) * quantity).toLocaleString('en-IN')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={isSubmitting}
                className="w-full py-4 bg-brand-600 hover:bg-brand-700 text-white font-black text-base rounded-2xl shadow-xl shadow-brand-600/30 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Lock className="w-4 h-4" />
                {isSubmitting ? 'Processing Payment...' : `Complete Purchase (₹${totalPrice.toLocaleString('en-IN')})`}
              </button>
            </div>
          )}

        </div>

        {/* Sidebar Cost Overview */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 h-fit">
          <h3 className="font-extrabold text-slate-900 dark:text-white text-base">Payment Summary</h3>
          <div className="space-y-2 text-xs text-slate-600 dark:text-slate-300">
            <div className="flex justify-between"><span>Items Subtotal</span><span className="font-bold">₹{itemsPrice.toLocaleString('en-IN')}</span></div>
            {discountAmount > 0 && <div className="flex justify-between text-emerald-600 font-bold"><span>Discount</span><span>-₹{discountAmount.toLocaleString('en-IN')}</span></div>}
            <div className="flex justify-between"><span>Shipping</span><span className="font-bold">{shippingPrice === 0 ? 'FREE' : `₹${shippingPrice}`}</span></div>
            <div className="flex justify-between"><span>Tax (8%)</span><span className="font-bold">₹{taxPrice.toFixed(2)}</span></div>
            <div className="flex justify-between text-sm font-black text-slate-900 dark:text-white border-t border-slate-100 dark:border-slate-800 pt-3">
              <span>Total</span>
              <span className="text-brand-600">₹{totalPrice.toLocaleString('en-IN')}</span>
            </div>
          </div>
        </div>

      </div>

    </div>
  );
};

export default CheckoutPage;
