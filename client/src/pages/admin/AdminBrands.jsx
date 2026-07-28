import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Trash2 } from 'lucide-react';

const AdminBrands = () => {
  const [brands, setBrands] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [logo, setLogo] = useState('https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=300');

  const fetchBrands = async () => {
    try {
      setLoading(true);
      const res = await API.get('/brands');
      setBrands(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBrands();
  }, []);

  const handleAddBrand = async (e) => {
    e.preventDefault();
    try {
      await API.post('/brands', { name, logo });
      setName('');
      fetchBrands();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create brand');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete brand?')) {
      try {
        await API.delete(`/brands/${id}`);
        setBrands(brands.filter((b) => b._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Brand Management</h1>
        <p className="text-xs text-slate-500">Manage brand partners & logos</p>
      </div>

      <form onSubmit={handleAddBrand} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-sm">Add New Brand</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Brand Name (e.g. Apple)"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold"
          />
          <input
            type="text"
            placeholder="Logo Image URL"
            required
            value={logo}
            onChange={(e) => setLogo(e.target.value)}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold"
          />
        </div>
        <button type="submit" className="px-6 py-2.5 bg-brand-600 text-white font-bold text-xs rounded-xl shadow">
          Create Brand
        </button>
      </form>

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {brands.map((b) => (
            <div key={b._id} className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={b.logo} alt={b.name} className="w-12 h-12 rounded-2xl object-cover" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{b.name}</h4>
                  <span className="text-[10px] text-slate-400">{b.slug}</span>
                </div>
              </div>
              <button onClick={() => handleDelete(b._id)} className="p-2 text-slate-400 hover:text-red-500 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminBrands;
