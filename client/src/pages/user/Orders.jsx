import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import API from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { ShoppingBag, Truck, Eye } from 'lucide-react';

const Orders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await API.get('/orders/my-orders');
        setOrders(res.data.data);
      } catch (err) {
        console.error('Error fetching user orders:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-12 text-center border border-slate-200/80 dark:border-slate-800 shadow-sm max-w-xl mx-auto space-y-4">
        <ShoppingBag className="w-12 h-12 text-slate-400 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">No Orders Placed Yet</h2>
        <p className="text-slate-500 text-xs">When you place orders, they will show up here.</p>
        <Link to="/shop" className="inline-block px-6 py-2.5 bg-brand-600 text-white font-bold text-xs rounded-xl shadow">
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Order History</h1>
        <p className="text-xs text-slate-500">Track and review past orders</p>
      </div>

      <div className="space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
            <div className="flex flex-wrap items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800 gap-2 text-xs">
              <div>
                <span className="font-bold text-slate-900 dark:text-white block">Order #{order._id}</span>
                <span className="text-slate-400">{new Date(order.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="flex items-center gap-3">
                <span className={`px-3 py-1 rounded-full font-bold ${
                  order.orderStatus === 'Delivered'
                    ? 'bg-emerald-50 text-emerald-600'
                    : 'bg-amber-50 text-amber-600'
                }`}>
                  {order.orderStatus}
                </span>
                <span className="font-extrabold text-slate-900 dark:text-white text-sm">
                  ₹{order.totalPrice.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-500">{order.orderItems.length} items</span>
              <div className="flex gap-2">
                <Link
                  to={`/track-order/${order._id}`}
                  className="px-4 py-2 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 font-bold text-xs rounded-xl flex items-center gap-1"
                >
                  <Truck className="w-3.5 h-3.5" /> Track
                </Link>
                <Link
                  to={`/order-success/${order._id}`}
                  className="px-4 py-2 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center gap-1 shadow"
                >
                  <Eye className="w-3.5 h-3.5" /> Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Orders;
