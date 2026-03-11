import React, { useState } from 'react';
import { 
  Plus, 
  Package, 
  DollarSign, 
  BarChart3, 
  Image as ImageIcon, 
  Tag, 
  Trash2, 
  Edit3,
  CheckCircle,
  AlertCircle
} from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';

export const VendorDashboard = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: 'p1', name: 'NitroGrow Fertilizer', description: 'High-nitrogen fertilizer for rapid crop growth.', price: 45.99, category: 'fertilizer', image: 'https://picsum.photos/seed/fert1/400/400', vendorId: 'v1', stock: 100 },
    { id: 'p3', name: 'FungiCure Plus', description: 'Effective treatment for common crop fungal diseases.', price: 34.00, category: 'cure', image: 'https://picsum.photos/seed/cure1/400/400', vendorId: 'v1', stock: 75 },
  ]);

  const [isAdding, setIsAdding] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '',
    description: '',
    price: 0,
    category: 'fertilizer',
    stock: 0,
    image: 'https://picsum.photos/seed/new/400/400'
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const product: Product = {
      ...newProduct as Product,
      id: 'p' + Date.now(),
      vendorId: 'v1'
    };
    setProducts([...products, product]);
    setIsAdding(false);
    setNewProduct({
      name: '',
      description: '',
      price: 0,
      category: 'fertilizer',
      stock: 0,
      image: 'https://picsum.photos/seed/new/400/400'
    });
  };

  const handleEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    setProducts(products.map(p => p.id === editingProduct.id ? editingProduct : p));
    setEditingProduct(null);
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this product?')) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900">Vendor Portal</h2>
          <p className="text-slate-500">Manage your agricultural product listings</p>
        </div>
        <button 
          onClick={() => setIsAdding(true)}
          className="px-6 py-3 bg-agro-green text-white rounded-2xl font-bold shadow-lg shadow-agro-green/20 hover:bg-agro-green/90 transition-all flex items-center gap-2"
        >
          <Plus className="w-5 h-5" /> Add New Product
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-blue-50 rounded-xl flex items-center justify-center mb-4">
            <Package className="w-6 h-6 text-blue-600" />
          </div>
          <p className="text-sm font-medium text-slate-500">Active Listings</p>
          <p className="text-2xl font-bold text-slate-900">{products.length}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center mb-4">
            <DollarSign className="w-6 h-6 text-green-600" />
          </div>
          <p className="text-sm font-medium text-slate-500">Total Sales</p>
          <p className="text-2xl font-bold text-slate-900">$1,240.50</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
          <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center mb-4">
            <BarChart3 className="w-6 h-6 text-amber-600" />
          </div>
          <p className="text-sm font-medium text-slate-500">Store Views</p>
          <p className="text-2xl font-bold text-slate-900">842</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-100">
          <h3 className="font-bold text-slate-900">Your Inventory</h3>
        </div>
        <div className="divide-y divide-slate-100">
          {products.map(product => (
            <div key={product.id} className="p-6 flex items-center gap-6 hover:bg-slate-50 transition-colors">
              <img src={product.image} className="w-16 h-16 rounded-xl object-cover" referrerPolicy="no-referrer" />
              <div className="flex-1">
                <h4 className="font-bold text-slate-900">{product.name}</h4>
                <div className="flex items-center gap-4 mt-1">
                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <Tag className="w-3 h-3" /> {product.category}
                  </span>
                  <span className="text-xs font-medium text-slate-500 flex items-center gap-1">
                    <Package className="w-3 h-3" /> Stock: {product.stock}
                  </span>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-slate-900">${product.price}</p>
                <div className="flex gap-2 mt-2">
                  <button 
                    onClick={() => setEditingProduct(product)}
                    className="p-2 text-slate-400 hover:text-agro-green transition-colors"
                  >
                    <Edit3 className="w-4 h-4" />
                  </button>
                  <button 
                    onClick={() => handleDelete(product.id)}
                    className="p-2 text-slate-400 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add/Edit Product Modal */}
      {(isAdding || editingProduct) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={() => { setIsAdding(false); setEditingProduct(null); }} />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white w-full max-w-xl rounded-3xl shadow-2xl relative overflow-hidden"
          >
            <form onSubmit={isAdding ? handleAdd : handleEdit} className="p-8 space-y-6">
              <h3 className="text-2xl font-bold text-slate-900">{isAdding ? 'List New Product' : 'Edit Product'}</h3>
              
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Product Name</label>
                  <input 
                    required
                    type="text" 
                    value={isAdding ? newProduct.name : editingProduct?.name}
                    onChange={e => isAdding ? setNewProduct({...newProduct, name: e.target.value}) : setEditingProduct({...editingProduct!, name: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" 
                    placeholder="e.g. Organic Fertilizer" 
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Category</label>
                    <select 
                      value={isAdding ? newProduct.category : editingProduct?.category}
                      onChange={e => isAdding ? setNewProduct({...newProduct, category: e.target.value as any}) : setEditingProduct({...editingProduct!, category: e.target.value as any})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl"
                    >
                      <option value="fertilizer">Fertilizer</option>
                      <option value="pesticide">Pesticide</option>
                      <option value="cure">Cure</option>
                      <option value="tool">Tool</option>
                      <option value="seed">Seed</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Price ($)</label>
                    <input 
                      required
                      type="number" 
                      step="0.01"
                      value={isAdding ? newProduct.price : editingProduct?.price}
                      onChange={e => isAdding ? setNewProduct({...newProduct, price: parseFloat(e.target.value)}) : setEditingProduct({...editingProduct!, price: parseFloat(e.target.value)})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" 
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">Description</label>
                  <textarea 
                    required
                    value={isAdding ? newProduct.description : editingProduct?.description}
                    onChange={e => isAdding ? setNewProduct({...newProduct, description: e.target.value}) : setEditingProduct({...editingProduct!, description: e.target.value})}
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl h-24" 
                    placeholder="Describe the benefits and usage..."
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Stock</label>
                    <input 
                      required
                      type="number" 
                      value={isAdding ? newProduct.stock : editingProduct?.stock}
                      onChange={e => isAdding ? setNewProduct({...newProduct, stock: parseInt(e.target.value)}) : setEditingProduct({...editingProduct!, stock: parseInt(e.target.value)})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" 
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Image URL</label>
                    <input 
                      type="text" 
                      value={isAdding ? newProduct.image : editingProduct?.image}
                      onChange={e => isAdding ? setNewProduct({...newProduct, image: e.target.value}) : setEditingProduct({...editingProduct!, image: e.target.value})}
                      className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" 
                    />
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button type="button" onClick={() => { setIsAdding(false); setEditingProduct(null); }} className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-600">Cancel</button>
                <button type="submit" className="flex-1 py-3 bg-agro-green text-white rounded-xl font-bold">{isAdding ? 'List Product' : 'Save Changes'}</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};
