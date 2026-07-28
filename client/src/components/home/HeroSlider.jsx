import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Sparkles } from 'lucide-react';

const slides = [
  {
    id: 1,
    title: 'SphereSound Pro Audio Series',
    subtitle: 'Next-Gen Active Noise Cancellation',
    tag: 'NEW RELEASE 2026',
    price: '₹24,999',
    originalPrice: '₹29,999',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1200',
    link: '/shop?category=electronics',
    gradient: 'from-slate-900 via-indigo-950 to-brand-950'
  },
  {
    id: 2,
    title: 'AeroGlide Carbon Running Shoes',
    subtitle: 'Maximum Energy Return & Ultra Lightweight',
    tag: 'TRENDING ATHLETICS',
    price: '₹9,999',
    originalPrice: '₹12,999',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=1200',
    link: '/shop?category=footwear',
    gradient: 'from-slate-900 via-slate-800 to-rose-950'
  },
  {
    id: 3,
    title: 'TitanChron Series X Smartwatch',
    subtitle: 'Aerospace Grade Titanium Case & AMOLED',
    tag: 'FLAGSHIP TECH',
    price: '₹36,999',
    originalPrice: '₹41,999',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1200',
    link: '/shop?category=electronics',
    gradient: 'from-slate-900 via-blue-950 to-indigo-950'
  }
];

const HeroSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent((prev) => (prev + 1) % slides.length);
  const prevSlide = () => setCurrent((prev) => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="relative w-full h-[520px] md:h-[600px] overflow-hidden rounded-3xl my-6 shadow-2xl">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7 }}
          className={`absolute inset-0 bg-gradient-to-r ${slides[current].gradient} text-white flex items-center`}
        >
          {/* Background Overlay Image */}
          <div className="absolute right-0 top-0 w-full md:w-1/2 h-full opacity-30 md:opacity-80">
            <img
              src={slides[current].image}
              alt={slides[current].title}
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent"></div>
          </div>

          {/* Slide Text Content */}
          <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 space-y-6">
            <motion.span
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-xs font-extrabold uppercase tracking-widest text-brand-300 shadow-sm"
            >
              <Sparkles className="w-3.5 h-3.5" />
              {slides[current].tag}
            </motion.span>

            <motion.h1
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight max-w-xl leading-tight"
            >
              {slides[current].title}
            </motion.h1>

            <motion.p
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="text-slate-300 text-base sm:text-lg max-w-md font-medium"
            >
              {slides[current].subtitle}
            </motion.p>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-6 pt-2"
            >
              <div>
                <span className="text-2xl sm:text-3xl font-black text-white">{slides[current].price}</span>
                <span className="text-sm text-slate-400 line-through ml-2">{slides[current].originalPrice}</span>
              </div>

              <Link
                to={slides[current].link}
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-600 hover:bg-brand-500 text-white font-bold text-sm rounded-2xl shadow-xl shadow-brand-600/30 transition-all hover:scale-105 active:scale-95"
              >
                Shop Now
                <ArrowRight className="w-4 h-4" />
              </Link>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all shadow"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full text-white transition-all shadow"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Slider Indicators Dots */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrent(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              current === index ? 'w-8 bg-brand-500' : 'w-2.5 bg-white/40 hover:bg-white/70'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
