import React, { useState } from 'react';
import { 
  ShoppingBag, 
  Search, 
  Filter, 
  ShoppingCart, 
  Plus, 
  Minus, 
  X, 
  CheckCircle2,
  Tag,
  Store as StoreIcon
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, CartItem } from '../types';

// Mock Products
const MOCK_PRODUCTS: Product[] = [
  { id: 'p1', name: 'NitroGrow Fertilizer', description: 'High-nitrogen fertilizer for rapid crop growth.', price: 45.99, category: 'fertilizer', image: 'https://picsum.photos/seed/fert1/400/400', vendorId: 'v1', stock: 100 },
  { id: 'p2', name: 'PestShield Pro', description: 'Broad-spectrum pesticide for organic farming.', price: 29.50, category: 'pesticide', image: 'https://picsum.photos/seed/pest1/400/400', vendorId: 'v2', stock: 50 },
  { id: 'p3', name: 'FungiCure Plus', description: 'Effective treatment for common crop fungal diseases.', price: 34.00, category: 'cure', image: 'https://picsum.photos/seed/cure1/400/400', vendorId: 'v1', stock: 75 },
  { id: 'p4', name: 'Precision Soil Probe', description: 'Digital probe for instant pH and moisture readings.', price: 89.00, category: 'tool', image: 'https://picsum.photos/seed/tool1/400/400', vendorId: 'v3', stock: 20 },
  { id: 'p5', name: 'Hybrid Corn Seeds', description: 'Drought-resistant high-yield corn variety.', price: 120.00, category: 'seed', image: 'https://picsum.photos/seed/seed1/400/400', vendorId: 'v2', stock: 200 },
];

export const Store = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [category, setCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');

  const addToCart = (productId: string) => {
    setCart(prev => {
      const existing = prev.find(item => item.productId === productId);
      if (existing) {
        return prev.map(item => item.productId === productId ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { productId, quantity: 1 }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.productId !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.productId === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const filteredProducts = MOCK_PRODUCTS.filter(p => {
    const matchesCategory = category === 'all' || p.category === category;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const cartTotal = cart.reduce((sum, item) => {
    const product = MOCK_PRODUCTS.find(p => p.id === item.productId);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  return (
    <div className="space-y-8">
      {/* Store Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 flex items-center gap-3">
            <StoreIcon className="text-agro-green w-8 h-8" />
            AgroAI Marketplace
          </h2>
          <p className="text-slate-500">Quality supplies for your precision farm</p>
        </div>
        
        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-agro-green/20"
            />
          </div>
          <button 
            onClick={() => setIsCartOpen(true)}
            className="relative p-2 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-colors"
          >
            <ShoppingCart className="w-6 h-6 text-slate-700" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-agro-green text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                {cart.reduce((a, b) => a + b.quantity, 0)}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
        {['all', 'fertilizer', 'pesticide', 'cure', 'tool', 'seed'].map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
              category === cat 
                ? 'bg-agro-green text-white shadow-md' 
                : 'bg-white text-slate-600 border border-slate-200 hover:border-agro-green'
            }`}
          >
            {cat.charAt(0).toUpperCase() + cat.slice(1)}s
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredProducts.map((product) => (
          <motion.div 
            layout
            key={product.id}
            className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden group hover:shadow-md transition-all"
          >
            <div className="relative h-48 overflow-hidden">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-3 right-3">
                <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg text-xs font-bold text-agro-green border border-agro-green/20">
                  ${product.price}
                </span>
              </div>
            </div>
            <div className="p-5 space-y-3">
              <div>
                <span className="text-[10px] font-bold text-agro-accent uppercase tracking-wider">{product.category}</span>
                <h4 className="font-bold text-slate-900 line-clamp-1">{product.name}</h4>
                <p className="text-xs text-slate-500 line-clamp-2 mt-1">{product.description}</p>
              </div>
              <button 
                onClick={() => addToCart(product.id)}
                className="w-full py-2 bg-agro-green/10 text-agro-green rounded-xl text-sm font-bold hover:bg-agro-green hover:text-white transition-all flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add to Cart
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Cart Drawer */}
      <AnimatePresence>
        {isCartOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              className="fixed right-0 top-0 h-full w-full max-w-md bg-white z-[60] shadow-2xl flex flex-col"
            >
              <div className="p-6 border-b border-slate-100 flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">Your Cart</h3>
                <button onClick={() => setIsCartOpen(false)} className="p-2 hover:bg-slate-50 rounded-full">
                  <X className="w-6 h-6 text-slate-400" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {cart.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                    <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center">
                      <ShoppingBag className="w-10 h-10 text-slate-300" />
                    </div>
                    <p className="text-slate-500 font-medium">Your cart is empty</p>
                    <button 
                      onClick={() => setIsCartOpen(false)}
                      className="text-agro-green font-bold hover:underline"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  cart.map(item => {
                    const product = MOCK_PRODUCTS.find(p => p.id === item.productId);
                    if (!product) return null;
                    return (
                      <div key={item.productId} className="flex gap-4">
                        <img src={product.image} className="w-20 h-20 rounded-xl object-cover" referrerPolicy="no-referrer" />
                        <div className="flex-1 space-y-1">
                          <h5 className="font-bold text-slate-900">{product.name}</h5>
                          <p className="text-sm text-agro-green font-bold">${product.price}</p>
                          <div className="flex items-center gap-3 pt-2">
                            <button onClick={() => updateQuantity(item.productId, -1)} className="p-1 border border-slate-200 rounded-md hover:bg-slate-50"><Minus className="w-3 h-3" /></button>
                            <span className="text-sm font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.productId, 1)} className="p-1 border border-slate-200 rounded-md hover:bg-slate-50"><Plus className="w-3 h-3" /></button>
                            <button onClick={() => removeFromCart(item.productId)} className="ml-auto text-red-500 hover:text-red-600"><X className="w-4 h-4" /></button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {cart.length > 0 && (
                <div className="p-6 border-t border-slate-100 bg-slate-50/50 space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-500 font-medium">Subtotal</span>
                    <span className="text-xl font-bold text-slate-900">${cartTotal.toFixed(2)}</span>
                  </div>
                  <button 
                    onClick={() => setCheckoutStep('checkout')}
                    className="w-full py-4 bg-agro-green text-white rounded-2xl font-bold shadow-lg shadow-agro-green/20 hover:bg-agro-green/90 transition-all"
                  >
                    Proceed to Checkout
                  </button>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Checkout Modal Simulation */}
      <AnimatePresence>
        {checkoutStep !== 'cart' && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-md"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white w-full max-w-lg rounded-3xl shadow-2xl relative overflow-hidden"
            >
              {checkoutStep === 'checkout' ? (
                <div className="p-8 space-y-6">
                  <h3 className="text-2xl font-bold text-slate-900">Complete Your Order</h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">First Name</label>
                        <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" placeholder="John" />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Last Name</label>
                        <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" placeholder="Doe" />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-slate-400 uppercase">Shipping Address</label>
                      <input type="text" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-xl" placeholder="123 Farm Road, Green Valley" />
                    </div>
                    <div className="p-4 bg-agro-light rounded-2xl border border-agro-green/10">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-sm font-medium text-slate-600">Total Amount</span>
                        <span className="text-lg font-bold text-agro-green">${cartTotal.toFixed(2)}</span>
                      </div>
                      <p className="text-[10px] text-slate-500">Secure payment powered by AgroAI Pay</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <button onClick={() => setCheckoutStep('cart')} className="flex-1 py-3 border border-slate-200 rounded-xl font-bold text-slate-600">Cancel</button>
                    <button onClick={() => setCheckoutStep('success')} className="flex-1 py-3 bg-agro-green text-white rounded-xl font-bold">Pay Now</button>
                  </div>
                </div>
              ) : (
                <div className="p-12 text-center space-y-6">
                  <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-12 h-12 text-green-600" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-slate-900">Order Successful!</h3>
                    <p className="text-slate-500 mt-2">Your supplies are on their way to your farm.</p>
                  </div>
                  <button 
                    onClick={() => {
                      setCart([]);
                      setCheckoutStep('cart');
                      setIsCartOpen(false);
                    }}
                    className="w-full py-4 bg-agro-green text-white rounded-2xl font-bold"
                  >
                    Back to Store
                  </button>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
