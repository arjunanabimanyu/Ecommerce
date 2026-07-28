import React, { useState, useEffect } from 'react';
import StatCard from '../../components/admin/StatCard';
import RevenueChart from '../../components/admin/RevenueChart';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import API from '../../services/api';
import { ShoppingCart, Package, AlertTriangle, ArrowRight, IndianRupee } from 'lucide-react';
import { Link } from 'react-router-dom';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await API.get('/admin/dashboard');
        setStats(res.data.data);
      } catch (err) {
        console.error('Error loading admin stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      
      {/* Metric Cards Row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Revenue"
          value={`₹${(stats?.totalRevenue || 124500).toLocaleString('en-IN')}`}
          change="+18.4%"
          isIncrease={true}
          icon={IndianRupee}
          color="brand"
        />
        <StatCard
          title="Total Orders"
          value={stats?.totalOrders || 42}
          change="+12.1%"
          isIncrease={true}
          icon={ShoppingCart}
          color="emerald"
        />
        <StatCard
          title="Active Products"
          value={stats?.totalProducts || 6}
          change="+4 new"
          isIncrease={true}
          icon={Package}
          color="amber"
        />
        <StatCard
          title="Low Stock Alert"
          value={stats?.lowStockCount || 0}
          change={stats?.lowStockCount > 0 ? 'Requires Action' : 'All Stocked'}
          isIncrease={false}
          icon={AlertTriangle}
          color="rose"
        />
      </div>

      {/* Revenue Graph Chart */}
      <RevenueChart data={stats?.salesChart} />

      {/* Tables Row: Recent Orders & Low Stock Warning */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Recent Orders Table */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-base">Recent Orders</h3>
            <Link to="/admin/orders" className="text-xs font-bold text-brand-600 hover:underline flex items-center gap-1">
              View All <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase">
                  <th className="pb-2">Customer</th>
                  <th className="pb-2">Status</th>
                  <th className="pb-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {stats?.recentOrders?.map((ord) => (
                  <tr key={ord._id}>
                    <td className="py-3 font-semibold text-slate-900 dark:text-white">{ord.user?.name || 'Customer'}</td>
                    <td className="py-3">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-brand-50 text-brand-600">
                        {ord.orderStatus}
                      </span>
                    </td>
                    <td className="py-3 text-right font-extrabold">₹{ord.totalPrice.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 dark:text-white text-base flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-500" /> Inventory Warnings
            </h3>
            <Link to="/admin/inventory" className="text-xs font-bold text-brand-600 hover:underline">
              Manage Stock
            </Link>
          </div>

          <div className="space-y-3">
            {stats?.lowStockProducts?.length === 0 ? (
              <p className="text-xs text-slate-400">All products have sufficient stock levels.</p>
            ) : (
              stats?.lowStockProducts?.map((prod) => (
                <div key={prod._id} className="p-3 bg-rose-50/50 dark:bg-rose-950/20 border border-rose-200/50 dark:border-rose-900/50 rounded-2xl flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img src={prod.images?.[0]} alt={prod.name} className="w-10 h-10 rounded-xl object-cover" />
                    <div>
                      <h4 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{prod.name}</h4>
                      <p className="text-[11px] text-slate-400">₹{prod.price?.toLocaleString('en-IN')}</p>
                    </div>
                  </div>
                  <span className="px-2.5 py-1 bg-rose-500 text-white font-extrabold text-xs rounded-full shadow">
                    {prod.stock} Left
                  </span>
                </div>
              ))
            )}
          </div>
        </div>

      </div>

    </div>
  );
};

export default AdminDashboard;
