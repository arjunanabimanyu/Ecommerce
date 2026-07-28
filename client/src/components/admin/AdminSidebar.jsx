import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  FolderTree,
  Award,
  ShoppingCart,
  Users,
  Ticket,
  AlertTriangle,
  ShoppingBag,
  ArrowLeft
} from 'lucide-react';

const navItems = [
  { label: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
  { label: 'Products', path: '/admin/products', icon: Package },
  { label: 'Categories', path: '/admin/categories', icon: FolderTree },
  { label: 'Brands', path: '/admin/brands', icon: Award },
  { label: 'Orders', path: '/admin/orders', icon: ShoppingCart },
  { label: 'Customers', path: '/admin/users', icon: Users },
  { label: 'Coupons', path: '/admin/coupons', icon: Ticket },
  { label: 'Low Stock Alert', path: '/admin/inventory', icon: AlertTriangle }
];

const AdminSidebar = () => {
  const location = useLocation();

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 min-h-screen p-5 flex flex-col justify-between border-r border-slate-800 flex-shrink-0">
      <div className="space-y-6">
        
        {/* Brand Logo Header */}
        <Link to="/" className="flex items-center gap-3 px-2">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 to-indigo-500 flex items-center justify-center text-white font-bold shadow-md shadow-brand-500/20">
            <ShoppingBag className="w-5 h-5" />
          </div>
          <div>
            <span className="font-extrabold text-white text-lg block leading-tight">ShopSphere</span>
            <span className="text-[10px] font-bold text-brand-400 uppercase tracking-widest">Admin Control</span>
          </div>
        </Link>

        {/* Navigation Menu */}
        <nav className="space-y-1.5 pt-4">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-2xl text-sm font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-600/30'
                    : 'text-slate-400 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-5 h-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Back to Customer Store Link */}
      <div className="pt-6 border-t border-slate-800">
        <Link
          to="/"
          className="flex items-center gap-2 px-4 py-3 text-sm font-bold text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Return to Customer Store
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;
