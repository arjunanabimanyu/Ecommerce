import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Trash2 } from 'lucide-react';

const AdminCoupons = () => {
  const [coupons, setCoupons] = useState([]);
  const [loading, setLoading] = useState(true);

  const [code, setCode] = useState('');
  const [discountType, setDiscountType] = useState('percentage');
  const [discountAmount, setDiscountAmount] = useState(10);
  const [minPurchase, setMinPurchase] = useState(500);

  const fetchCoupons = async () => {
    try {
      setLoading(true);
      const res = await API.get('/coupons');
      setCoupons(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCoupons();
  }, []);

  const handleCreateCoupon = async (e) => {
    e.preventDefault();
    try {
      await API.post('/coupons', {
        code,
        discountType,
        discountAmount: Number(discountAmount),
        minPurchase: Number(minPurchase)
      });
      setCode('');
      fetchCoupons();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create coupon');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete coupon?')) {
      try {
        await API.delete(`/coupons/${id}`);
        setCoupons(coupons.filter((c) => c._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Coupon Code Management</h1>
        <p className="text-xs text-slate-500">Create & manage store discount promo codes</p>
      </div>

      <form onSubmit={handleCreateCoupon} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-sm">Create New Promo Code</h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 text-xs font-semibold">
          <input
            type="text"
            placeholder="Coupon Code (e.g. SUMMER20)"
            required
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl"
          />
          <select
            value={discountType}
            onChange={(e) => setDiscountType(e.target.value)}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl font-bold"
          >
            <option value="percentage">Percentage (%)</option>
            <option value="fixed">Fixed Amount (₹)</option>
          </select>
          <input
            type="number"
            placeholder="Discount Value"
            required
            value={discountAmount}
            onChange={(e) => setDiscountAmount(e.target.value)}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl"
          />
          <input
            type="number"
            placeholder="Min Order Purchase (₹)"
            required
            value={minPurchase}
            onChange={(e) => setMinPurchase(e.target.value)}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl"
          />
        </div>
        <button type="submit" className="px-6 py-2.5 bg-brand-600 text-white font-bold text-xs rounded-xl shadow">
          Create Coupon
        </button>
      </form>

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-x-auto shadow-sm">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase p-4">
                <th className="p-4">Code</th>
                <th className="p-4">Discount</th>
                <th className="p-4">Min Purchase</th>
                <th className="p-4">Expiry Date</th>
                <th className="p-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {coupons.map((c) => (
                <tr key={c._id}>
                  <td className="p-4 font-bold text-brand-600">{c.code}</td>
                  <td className="p-4 font-semibold">
                    {c.discountType === 'percentage' ? `${c.discountAmount}% OFF` : `₹${c.discountAmount} OFF`}
                  </td>
                  <td className="p-4 font-bold">₹{c.minPurchase}</td>
                  <td className="p-4 text-slate-400">{new Date(c.expiryDate).toLocaleDateString()}</td>
                  <td className="p-4 text-right">
                    <button onClick={() => handleDelete(c._id)} className="p-1.5 text-slate-400 hover:text-red-500 rounded-lg">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default AdminCoupons;
