import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import API from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { CheckCircle2, Truck, Home } from 'lucide-react';

const OrderSuccessPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await API.get(`/orders/${orderId}`);
        setOrder(res.data.data);
      } catch (err) {
        console.error('Error fetching order confirmation:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrder();
  }, [orderId]);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto my-8 bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200/80 dark:border-slate-800 shadow-xl text-center space-y-6">
      <div className="w-20 h-20 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-500 rounded-full flex items-center justify-center mx-auto shadow-inner">
        <CheckCircle2 className="w-12 h-12" />
      </div>

      <div className="space-y-2">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white">Order Confirmed!</h1>
        <p className="text-slate-500 text-sm">
          Thank you for shopping with ShopSphere! Your order number is <strong className="text-brand-600 font-extrabold">{orderId}</strong>
        </p>
      </div>

      {order && (
        <div className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl text-left space-y-3 border border-slate-200/60 dark:border-slate-700/60 text-xs">
          <div className="flex justify-between font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-700">
            <span>Order Summary</span>
            <span>Total: ₹{order.totalPrice.toLocaleString('en-IN')}</span>
          </div>

          <p className="text-slate-600 dark:text-slate-300">
            <strong>Payment Method:</strong> {order.paymentMethod} ({order.isPaid ? 'Paid' : 'Pending'})
          </p>
          <p className="text-slate-600 dark:text-slate-300">
            <strong>Shipping Address:</strong> {order.shippingAddress.street}, {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.zipCode}
          </p>

          <div className="pt-2">
            <h4 className="font-bold mb-1">Purchased Items ({order.orderItems.length}):</h4>
            <div className="space-y-2">
              {order.orderItems.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-slate-600 dark:text-slate-300">
                  <span className="line-clamp-1">{item.name} x{item.quantity}</span>
                  <span className="font-bold">₹{(item.price * item.quantity).toLocaleString('en-IN')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
        <Link
          to={`/track-order/${orderId}`}
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-2xl shadow-lg transition-all"
        >
          <Truck className="w-4 h-4" /> Track Order Status
        </Link>
        
        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 font-bold text-xs rounded-2xl transition-all"
        >
          <Home className="w-4 h-4" /> Back to Home Page
        </Link>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
