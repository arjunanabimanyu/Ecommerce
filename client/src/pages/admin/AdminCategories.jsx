import React, { useState, useEffect } from 'react';
import API from '../../services/api';
import LoadingSpinner from '../../components/common/LoadingSpinner';
import { Plus, Trash2 } from 'lucide-react';

const AdminCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [name, setName] = useState('');
  const [image, setImage] = useState('https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500');

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await API.get('/categories');
      setCategories(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await API.post('/categories', { name, image });
      setName('');
      fetchCategories();
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to create category');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete category?')) {
      try {
        await API.delete(`/categories/${id}`);
        setCategories(categories.filter((c) => c._id !== id));
      } catch (err) {
        alert(err.response?.data?.message || 'Delete failed');
      }
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-extrabold text-slate-900 dark:text-white">Category Management</h1>
        <p className="text-xs text-slate-500">Create & manage store product categories</p>
      </div>

      <form onSubmit={handleAddCategory} className="bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <h3 className="font-bold text-sm">Add New Category</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <input
            type="text"
            placeholder="Category Name (e.g. Wearables)"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold"
          />
          <input
            type="text"
            placeholder="Image URL"
            required
            value={image}
            onChange={(e) => setImage(e.target.value)}
            className="p-3 bg-slate-100 dark:bg-slate-800 rounded-xl text-xs font-semibold"
          />
        </div>
        <button type="submit" className="px-6 py-2.5 bg-brand-600 text-white font-bold text-xs rounded-xl shadow">
          Create Category
        </button>
      </form>

      {loading ? (
        <LoadingSpinner size="lg" />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((cat) => (
            <div key={cat._id} className="bg-white dark:bg-slate-900 rounded-3xl p-4 border border-slate-200/80 dark:border-slate-800 shadow-sm flex items-center justify-between">
              <div className="flex items-center gap-3">
                <img src={cat.image} alt={cat.name} className="w-12 h-12 rounded-2xl object-cover" />
                <div>
                  <h4 className="font-bold text-sm text-slate-900 dark:text-white">{cat.name}</h4>
                  <span className="text-[10px] text-slate-400">{cat.slug}</span>
                </div>
              </div>
              <button onClick={() => handleDelete(cat._id)} className="p-2 text-slate-400 hover:text-red-500 rounded-lg">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminCategories;
