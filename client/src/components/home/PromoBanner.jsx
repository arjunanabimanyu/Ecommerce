import React, { useState } from 'react';
import { Tag, Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PromoBanner = () => {
  const [copied, setCopied] = useState(false);

  const copyCoupon = () => {
    navigator.clipboard.writeText('WELCOME10');
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <section className="my-12 relative overflow-hidden rounded-3xl bg-gradient-to-r from-brand-700 via-indigo-800 to-slate-900 text-white p-8 sm:p-12 shadow-2xl">
      <div className="relative z-10 max-w-2xl space-y-4">
        <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-bold text-emerald-300">
          <Tag className="w-3.5 h-3.5" /> SPECIAL OFFER
        </span>
        
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
          Get 10% Off Your First Purchase!
        </h2>
        
        <p className="text-slate-300 text-sm sm:text-base">
          Use promotional code <strong className="text-white">WELCOME10</strong> at checkout to claim your introductory discount.
        </p>

        <div className="flex flex-wrap items-center gap-4 pt-2">
          <button
            onClick={copyCoupon}
            className="flex items-center gap-2 px-5 py-3 bg-white text-slate-900 font-bold rounded-2xl shadow-lg hover:bg-slate-100 active:scale-95 transition-all text-xs sm:text-sm"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600" /> : <Tag className="w-4 h-4 text-brand-600" />}
            {copied ? 'Code Copied!' : 'Copy Code: WELCOME10'}
          </button>

          <Link
            to="/shop"
            className="inline-flex items-center gap-2 px-6 py-3 bg-brand-500/30 hover:bg-brand-500/50 border border-white/20 text-white font-bold rounded-2xl backdrop-blur-md transition-all text-xs sm:text-sm"
          >
            Explore Catalog <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Decorative Light Circles */}
      <div className="absolute -right-16 -bottom-16 w-80 h-80 bg-brand-500/20 rounded-full blur-3xl pointer-events-none"></div>
    </section>
  );
};

export default PromoBanner;
