import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import ImageGallery from '../components/product/ImageGallery';
import ProductCard from '../components/product/ProductCard';
import LoadingSpinner from '../components/common/LoadingSpinner';
import API from '../services/api';
import { addToCart } from '../redux/slices/cartSlice';
import { toggleWishlist } from '../redux/slices/wishlistSlice';
import { toggleCompare } from '../redux/slices/compareSlice';
import { Star, Heart, SlidersHorizontal, ShoppingBag, CheckCircle, ShieldCheck, Truck, RefreshCw, Send } from 'lucide-react';

const ProductDetail = () => {
  const { idOrSlug } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('description');
  
  // Review form state
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [reviewSubmitting, setReviewSubmitting] = useState(false);
  const [reviewMessage, setReviewMessage] = useState('');

  const { isAuthenticated } = useSelector((state) => state.auth);
  const wishlistItems = useSelector((state) => state.wishlist.items);
  const compareItems = useSelector((state) => state.compare.items);

  const isWishlisted = product && wishlistItems.some((item) => item._id === product._id);
  const isCompared = product && compareItems.some((item) => item._id === product._id);

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/products/${idOrSlug}`);
        const pData = res.data.data;
        setProduct(pData);

        // Fetch reviews
        const revRes = await API.get(`/reviews/product/${pData._id}`);
        setReviews(revRes.data.data);

        // Fetch related products
        const relRes = await API.get(`/products?category=${pData.category}&limit=4`);
        setRelatedProducts(relRes.data.data.filter((p) => p._id !== pData._id));

        // Save to Recently Viewed in localStorage
        const recent = JSON.parse(localStorage.getItem('shopsphere_recent') || '[]');
        const updatedRecent = [pData, ...recent.filter((item) => item._id !== pData._id)].slice(0, 6);
        localStorage.setItem('shopsphere_recent', JSON.stringify(updatedRecent));

      } catch (err) {
        console.error('Error loading product details:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [idOrSlug]);

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!newComment.trim()) return;

    try {
      setReviewSubmitting(true);
      const res = await API.post('/reviews', {
        productId: product._id,
        rating: newRating,
        comment: newComment
      });

      setReviews([res.data.data, ...reviews]);
      setNewComment('');
      setReviewMessage('Thank you! Your review has been published.');
      setTimeout(() => setReviewMessage(''), 4000);
    } catch (err) {
      setReviewMessage(err.response?.data?.message || 'Failed to submit review');
    } finally {
      setReviewSubmitting(false);
    }
  };

  const handleBuyNow = () => {
    dispatch(addToCart({ product, quantity }));
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" />
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-16 space-y-4">
        <h2 className="text-2xl font-bold">Product Not Found</h2>
        <Link to="/shop" className="px-6 py-2 bg-brand-600 text-white rounded-xl">Back to Shop</Link>
      </div>
    );
  }

  const finalPrice = product.discountPrice > 0 ? product.discountPrice : product.price;

  return (
    <div className="space-y-12">
      
      {/* Product Overview Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm">
        
        {/* Gallery Preview Column */}
        <ImageGallery images={product.images} />

        {/* Product Meta Column */}
        <div className="space-y-6 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-400">
              <span>CATEGORY: {product.category}</span>
              <span>BRAND: {product.brand}</span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
              {product.name}
            </h1>

            {/* Ratings & Stock */}
            <div className="flex items-center gap-3">
              <div className="flex items-center text-amber-400">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-bold text-slate-900 dark:text-white ml-1 text-sm">
                  {product.rating ? product.rating.toFixed(1) : '4.5'}
                </span>
              </div>
              <span className="text-slate-400 text-xs">({reviews.length} Customer Reviews)</span>
              
              <span className={`ml-auto px-3 py-1 rounded-full text-xs font-bold ${
                product.stock > 0
                  ? 'bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600'
                  : 'bg-rose-50 dark:bg-rose-950/40 text-rose-600'
              }`}>
                {product.stock > 0 ? `In Stock (${product.stock} items left)` : 'Out of Stock'}
              </span>
            </div>

            {/* Pricing Breakdown */}
            <div className="flex items-baseline gap-3 pt-2">
              <span className="text-3xl font-black text-slate-900 dark:text-white">
                ₹{finalPrice.toLocaleString('en-IN')}
              </span>
              {product.discountPrice > 0 && (
                <span className="text-lg text-slate-400 line-through">
                  ₹{product.price.toLocaleString('en-IN')}
                </span>
              )}
            </div>

            <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Action Area: Quantity & Add to Cart */}
          <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-4">
              <span className="text-sm font-bold text-slate-700 dark:text-slate-300">Quantity:</span>
              <div className="flex items-center border border-slate-200 dark:border-slate-700 rounded-2xl overflow-hidden bg-slate-50 dark:bg-slate-800">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold"
                >
                  -
                </button>
                <span className="px-4 py-2 text-sm font-bold text-slate-900 dark:text-white">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="px-3 py-2 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 font-bold"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => dispatch(addToCart({ product, quantity }))}
                disabled={product.stock <= 0}
                className="flex-1 py-3.5 bg-brand-600 hover:bg-brand-700 disabled:bg-slate-300 text-white font-bold rounded-2xl shadow-lg shadow-brand-600/30 flex items-center justify-center gap-2 transition-all active:scale-95 text-sm"
              >
                <ShoppingBag className="w-4 h-4" />
                Add to Shopping Cart
              </button>

              <button
                onClick={handleBuyNow}
                disabled={product.stock <= 0}
                className="px-6 py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 font-bold rounded-2xl transition-all text-sm"
              >
                Buy Now
              </button>
            </div>

            {/* Wishlist & Compare Toggles */}
            <div className="flex items-center gap-4 pt-2">
              <button
                onClick={() => dispatch(toggleWishlist(product))}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-rose-500 transition-colors"
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-500 text-rose-500' : ''}`} />
                {isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
              </button>

              <button
                onClick={() => dispatch(toggleCompare(product))}
                className="flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-brand-600 transition-colors"
              >
                <SlidersHorizontal className="w-4 h-4" />
                {isCompared ? 'Comparing' : 'Compare Item'}
              </button>
            </div>
          </div>

          {/* Guarantees Box */}
          <div className="grid grid-cols-3 gap-2 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500">
            <div className="flex items-center gap-1.5">
              <Truck className="w-4 h-4 text-brand-500 flex-shrink-0" /> Free Delivery
            </div>
            <div className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-brand-500 flex-shrink-0" /> 1 Year Warranty
            </div>
            <div className="flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4 text-brand-500 flex-shrink-0" /> 30-Day Return
            </div>
          </div>

        </div>

      </div>

      {/* Tabs: Specifications & Customer Reviews */}
      <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800">
        
        <div className="flex border-b border-slate-200 dark:border-slate-800 gap-6">
          <button
            onClick={() => setActiveTab('description')}
            className={`pb-4 font-bold text-sm transition-colors border-b-2 ${
              activeTab === 'description'
                ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            Product Overview & Specs
          </button>
          <button
            onClick={() => setActiveTab('reviews')}
            className={`pb-4 font-bold text-sm transition-colors border-b-2 ${
              activeTab === 'reviews'
                ? 'border-brand-600 text-brand-600 dark:text-brand-400'
                : 'border-transparent text-slate-400 hover:text-slate-700'
            }`}
          >
            Customer Reviews ({reviews.length})
          </button>
        </div>

        <div className="pt-6">
          {activeTab === 'description' ? (
            <div className="space-y-6">
              <p className="text-slate-600 dark:text-slate-300 text-sm leading-relaxed">
                {product.details || product.description}
              </p>

              {product.specifications && product.specifications.length > 0 && (
                <div className="space-y-3">
                  <h3 className="font-bold text-slate-900 dark:text-white text-base">Technical Specifications</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {product.specifications.map((spec, i) => (
                      <div key={i} className="flex justify-between p-3 bg-slate-50 dark:bg-slate-800/50 rounded-xl text-xs">
                        <span className="font-semibold text-slate-500">{spec.key}</span>
                        <span className="font-bold text-slate-900 dark:text-white">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-8">
              
              {/* Review Submission Form */}
              {isAuthenticated ? (
                <form onSubmit={handleReviewSubmit} className="bg-slate-50 dark:bg-slate-800/50 p-6 rounded-2xl space-y-4 border border-slate-200/60 dark:border-slate-700/60">
                  <h4 className="font-bold text-slate-900 dark:text-white text-sm">Write a Product Review</h4>
                  
                  {reviewMessage && (
                    <div className="p-3 bg-brand-50 text-brand-700 text-xs rounded-xl font-semibold">
                      {reviewMessage}
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">Your Rating:</span>
                    <div className="flex items-center text-amber-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setNewRating(star)}
                          className="p-1 hover:scale-110 transition-transform"
                        >
                          <Star className={`w-5 h-5 ${star <= newRating ? 'fill-current' : 'text-slate-300 dark:text-slate-600'}`} />
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    rows="3"
                    placeholder="Share your experience with this item..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    required
                    className="w-full p-3 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500 dark:text-white"
                  />

                  <button
                    type="submit"
                    disabled={reviewSubmitting}
                    className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-xl flex items-center gap-2 shadow"
                  >
                    <Send className="w-3.5 h-3.5" /> Submit Review
                  </button>
                </form>
              ) : (
                <div className="p-4 bg-slate-100 dark:bg-slate-800 text-center rounded-2xl text-xs text-slate-600 dark:text-slate-300">
                  Please <Link to="/login" className="font-bold text-brand-600 underline">Sign In</Link> to post a review.
                </div>
              )}

              {/* Reviews List */}
              <div className="space-y-4">
                {reviews.length === 0 ? (
                  <p className="text-slate-400 text-xs italic">No customer reviews yet. Be the first to review this product!</p>
                ) : (
                  reviews.map((rev) => (
                    <div key={rev._id} className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl space-y-2 border border-slate-100 dark:border-slate-800">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <img src={rev.userAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100'} alt={rev.userName} className="w-8 h-8 rounded-full object-cover" />
                          <span className="font-bold text-sm text-slate-900 dark:text-white">{rev.userName}</span>
                          {rev.isVerifiedPurchase && (
                            <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full font-bold">
                              <CheckCircle className="w-3 h-3" /> Verified Purchase
                            </span>
                          )}
                        </div>
                        <div className="flex items-center text-amber-400">
                          {Array.from({ length: rev.rating }).map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300">{rev.comment}</p>
                    </div>
                  ))
                )}
              </div>

            </div>
          )}
        </div>

      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section>
          <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white mb-6">Related Products</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
};

export default ProductDetail;
