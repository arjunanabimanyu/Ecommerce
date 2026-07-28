import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center text-center p-6">
      <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-3xl p-10 border border-slate-200/80 dark:border-slate-800 shadow-xl space-y-6">
        <div className="w-20 h-20 bg-brand-50 dark:bg-brand-950/40 text-brand-600 rounded-full flex items-center justify-center mx-auto text-3xl font-black">
          404
        </div>
        
        <div className="space-y-2">
          <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Page Not Found</h1>
          <p className="text-slate-500 text-xs leading-relaxed">
            The page or product link you clicked might have been moved, renamed, or deleted.
          </p>
        </div>

        <Link
          to="/"
          className="inline-flex items-center gap-2 px-6 py-3 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-2xl shadow-lg transition-all"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Homepage
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
