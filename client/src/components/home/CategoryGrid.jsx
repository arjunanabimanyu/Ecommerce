import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const defaultCategories = [
  {
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600',
    itemCount: '240+ Items'
  },
  {
    name: 'Fashion & Apparel',
    slug: 'fashion-apparel',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600',
    itemCount: '520+ Items'
  },
  {
    name: 'Footwear',
    slug: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    itemCount: '180+ Items'
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    itemCount: '150+ Items'
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
    itemCount: '90+ Items'
  }
];

const CategoryGrid = ({ categories = defaultCategories }) => {
  const displayCats = categories.length > 0 ? categories : defaultCategories;

  return (
    <section className="py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Shop by Category
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Browse our curated collection of top product lines
          </p>
        </div>

        <Link
          to="/shop"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 dark:text-brand-400 hover:gap-2 transition-all"
        >
          View All <ArrowRight className="w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
        {displayCats.map((cat) => (
          <Link
            key={cat._id || cat.slug}
            to={`/shop?category=${cat.slug}`}
            className="group relative h-64 rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-end p-5 text-white"
          >
            {/* Background Image */}
            <img
              src={cat.image}
              alt={cat.name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
            />
            
            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent group-hover:from-slate-950/90 transition-colors"></div>

            {/* Label Content */}
            <div className="relative z-10 space-y-1">
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-brand-300">
                {cat.itemCount || 'Popular'}
              </span>
              <h3 className="text-lg font-bold group-hover:text-brand-300 transition-colors">
                {cat.name}
              </h3>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategoryGrid;
