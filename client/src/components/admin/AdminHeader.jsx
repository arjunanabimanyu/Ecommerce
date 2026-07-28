import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Sun, Moon, Bell } from 'lucide-react';
import { toggleTheme } from '../../redux/slices/themeSlice';

const AdminHeader = ({ title = 'Dashboard Overview' }) => {
  const dispatch = useDispatch();
  const { mode } = useSelector((state) => state.theme);
  const { user } = useSelector((state) => state.auth);

  return (
    <header className="bg-white dark:bg-slate-900 border-b border-slate-200/80 dark:border-slate-800 px-6 py-4 flex items-center justify-between">
      <h1 className="text-xl font-extrabold text-slate-900 dark:text-white tracking-tight">
        {title}
      </h1>

      <div className="flex items-center gap-4">
        {/* Theme Switcher */}
        <button
          onClick={() => dispatch(toggleTheme())}
          className="p-2 rounded-full text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {mode === 'dark' ? <Sun className="w-5 h-5 text-amber-400" /> : <Moon className="w-5 h-5" />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-brand-500 rounded-full"></span>
        </button>

        {/* Admin Profile Badge */}
        <div className="flex items-center gap-3 pl-3 border-l border-slate-200 dark:border-slate-800">
          <img
            src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'}
            alt="Admin Avatar"
            className="w-9 h-9 rounded-full object-cover border border-brand-500"
          />
          <div className="hidden sm:flex flex-col">
            <span className="text-xs font-bold text-slate-900 dark:text-white">{user?.name || 'Administrator'}</span>
            <span className="text-[10px] text-brand-600 dark:text-brand-400 font-semibold uppercase">Super Admin</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default AdminHeader;
