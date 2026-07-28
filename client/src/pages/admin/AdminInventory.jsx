import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { AlertTriangle, Plus, CheckCircle2 } from 'lucide-react';

const AdminInventory = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchInventory = async () => {
    try {
      setLoading(true);
      const res = await API.get('/products?limit=100');
      setProducts(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInventory();
  }, []);

  const handleUpdateStock = async (productId, currentStock, delta) => {
    const newStock = Math.max(0, currentStock + delta);
    try {
      await API.put(`/products/${productId}`, { stock: newStock });
      setProducts(products.map((p) => (p._id === productId ? { ...p, stock: newStock } : p)));
    } catch (err) {
      alert(err.response?.data?.message || 'Stock update failed');
    }
  };

  const lowStock = products.filter((p) => p.stock <= 5);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <AlertTriangle className="w-6 h-6 text-amber-500" /> Inventory & Stock Alerts
        </h1>
        <p className="text-xs text-slate-500">Monitor stock levels and restock items quickly</p>
      </div>

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="space-y-6">
          {/* Low Stock Warning Section */}
          <div className="bg-rose-50/50 dark:bg-rose-950/20 rounded-3xl p-6 border border-rose-200/60 dark:border-rose-900/60 space-y-4">
            <h3 className="font-extrabold text-rose-700 dark:text-rose-400 text-sm">
              Critical Low Stock Items ({lowStock.length})
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {lowStock.length === 0 ? (
                <p className="text-xs text-slate-500">All items are sufficiently stocked!</p>
              ) : (
                lowStock.map((prod) => (
                  <div key={prod._id} className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-rose-200 dark:border-rose-900/50 flex items-center justify-between shadow-sm">
                    <div className="flex items-center gap-3">
                      <img src={prod.images?.[0]} alt={prod.name} className="w-10 h-10 rounded-xl object-cover" />
                      <div>
                        <h4 className="font-bold text-xs line-clamp-1">{prod.name}</h4>
                        <span className="text-[10px] text-rose-500 font-bold">{prod.stock} Units Left</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleUpdateStock(prod._id, prod.stock, 10)}
                      className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[11px] rounded-xl flex items-center gap-1 shadow"
                    >
                      <Plus className="w-3.5 h-3.5" /> +10 Stock
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Complete Inventory Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 overflow-x-auto shadow-sm">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-slate-400 font-bold uppercase p-4">
                  <th className="p-4">Product Name</th>
                  <th className="p-4">Category</th>
                  <th className="p-4">Stock Status</th>
                  <th className="p-4 text-right">Quick Restock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {products.map((prod) => (
                  <tr key={prod._id}>
                    <td className="p-4 flex items-center gap-3 font-bold text-slate-900 dark:text-white">
                      <img src={prod.images?.[0]} alt={prod.name} className="w-9 h-9 rounded-xl object-cover" />
                      {prod.name}
                    </td>
                    <td className="p-4 font-semibold text-slate-500">{prod.category}</td>
                    <td className="p-4">
                      <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        prod.stock <= 5 ? 'bg-rose-100 text-rose-600' : 'bg-emerald-100 text-emerald-600'
                      }`}>
                        {prod.stock} Units
                      </span>
                    </td>
                    <td className="p-4 text-right space-x-2">
                      <button
                        onClick={() => handleUpdateStock(prod._id, prod.stock, -1)}
                        className="px-2 py-1 bg-slate-100 dark:bg-slate-800 font-bold rounded-lg"
                      >
                        -1
                      </button>
                      <button
                        onClick={() => handleUpdateStock(prod._id, prod.stock, 5)}
                        className="px-2 py-1 bg-brand-600 text-white font-bold rounded-lg"
                      >
                        +5
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminInventory;
