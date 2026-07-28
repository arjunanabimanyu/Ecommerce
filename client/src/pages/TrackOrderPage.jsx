import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import API from '../services/api';
import LoadingSpinner from '../components/common/LoadingSpinner';
import { Package, Truck, CheckCircle2, Clock, MapPin } from 'lucide-react';

const TrackOrderPage = () => {
  const { orderId } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const res = await API.get(`/orders/${orderId}`);
        setOrder(res.data.data);
      } catch (err) {
        console.error('Error tracking order:', err);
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

  if (!order) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold">Order Not Found</h2>
      </div>
    );
  }

  const steps = ['Pending', 'Processing', 'Shipped', 'Delivered'];
  const currentStepIndex = steps.indexOf(order.orderStatus);

  return (
    <div className="max-w-3xl mx-auto space-y-8 my-8">
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Track Order #{order._id}</h1>
          <p className="text-slate-500 text-xs mt-1">Placed on {new Date(order.createdAt).toLocaleDateString()}</p>
        </div>

        {/* Progress Timeline Tracker */}
        <div className="relative flex items-center justify-between py-6">
          <div className="absolute top-1/2 left-0 right-0 h-1 bg-slate-200 dark:bg-slate-800 -translate-y-1/2 z-0"></div>
          <div
            className="absolute top-1/2 left-0 h-1 bg-brand-600 -translate-y-1/2 z-0 transition-all duration-500"
            style={{ width: `${(Math.max(0, currentStepIndex) / (steps.length - 1)) * 100}%` }}
          />

          {steps.map((st, idx) => {
            const isCompleted = idx <= currentStepIndex;
            return (
              <div key={st} className="relative z-10 flex flex-col items-center gap-2">
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-xs shadow-md transition-all ${
                    isCompleted
                      ? 'bg-brand-600 text-white shadow-brand-500/30'
                      : 'bg-white dark:bg-slate-900 border-2 border-slate-300 dark:border-slate-700 text-slate-400'
                  }`}
                >
                  {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : idx + 1}
                </div>
                <span className={`text-xs font-bold ${isCompleted ? 'text-slate-900 dark:text-white' : 'text-slate-400'}`}>
                  {st}
                </span>
              </div>
            );
          })}
        </div>

        {/* Tracking Logs List */}
        <div className="space-y-3 border-t border-slate-100 dark:border-slate-800 pt-6">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm">Tracking Timeline Logs</h3>
          <div className="space-y-3">
            {order.trackingHistory && order.trackingHistory.length > 0 ? (
              order.trackingHistory.map((hist, idx) => (
                <div key={idx} className="p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl text-xs flex justify-between items-center">
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">{hist.status}</span>
                    <span className="text-slate-500">{hist.description}</span>
                  </div>
                  <span className="text-[11px] text-slate-400">{new Date(hist.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              ))
            ) : (
              <p className="text-xs text-slate-400">Order is registered and preparing for dispatch.</p>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default TrackOrderPage;
