import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Product, Order, CustomRequest } from '../db/localDb';
import { ShieldCheck, Plus, Pencil, Trash2, Check, BarChart2 } from 'lucide-react';

export const AdminDashboard: React.FC = () => {
  const { 
    currentUser, 
    products, 
    orders, 
    customRequests, 
    updateOrderStatus, 
    updateRequestStatus, 
    addOrUpdateProduct, 
    deleteProduct 
  } = useApp();

  // Tabs state: 'products' | 'orders' | 'requests'
  const [adminTab, setAdminTab] = useState<'products' | 'orders' | 'requests'>('products');

  // Product Modal State
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Product Form states
  const [prodName, setProdName] = useState('');
  const [prodDesc, setProdDesc] = useState('');
  const [prodPrice, setProdPrice] = useState(1199);
  const [prodCategory, setProdCategory] = useState('floral-embroidery');
  const [prodStock, setProdStock] = useState(10);
  const [prodFeatured, setProdFeatured] = useState(false);
  const [prodImage, setProdImage] = useState('');

  // Custom Request Quote editor state
  const [activeReqId, setActiveReqId] = useState<string | null>(null);
  const [quoteVal, setQuoteVal] = useState<number>(1199);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onloadend = () => {
        setProdImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Access check
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div className="mx-auto max-w-md px-4 py-20 text-center font-sans space-y-4">
        <h2 className="font-serif text-2xl font-bold text-red-600">Access Denied</h2>
        <p className="text-sm text-earth/75">
          Only administrators can access this workspace. Please log in with admin privileges.
        </p>
      </div>
    );
  }

  // Analytics Math
  const totalRevenue = orders.reduce((acc, o) => acc + o.subtotal, 0);
  const avgOrderVal = orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0;
  const pendingRequestsCount = customRequests.filter(r => r.status === 'pending').length;

  const handleEditProductClick = (p: Product) => {
    setEditingProduct(p);
    setProdName(p.name);
    setProdDesc(p.description);
    setProdPrice(p.price);
    setProdCategory(p.category);
    setProdStock(p.stock);
    setProdFeatured(p.featured);
    setProdImage(p.images[0]);
    setShowProductModal(true);
  };

  const handleAddProductClick = () => {
    setEditingProduct(null);
    setProdName('');
    setProdDesc('');
    setProdPrice(1199);
    setProdCategory('floral-embroidery');
    setProdStock(10);
    setProdFeatured(false);
    setProdImage('/images/hoop_1.jpg');
    setShowProductModal(true);
  };

  const handleProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: Product = {
      id: editingProduct ? editingProduct.id : 'prod-' + Math.random().toString(36).substr(2, 9),
      name: prodName,
      description: prodDesc,
      price: Number(prodPrice),
      category: prodCategory,
      stock: Number(prodStock),
      featured: prodFeatured,
      rating: editingProduct ? editingProduct.rating : 5.0,
      reviewsCount: editingProduct ? editingProduct.reviewsCount : 0,
      images: [
        prodImage || '/images/hoop_1.jpg',
        '/images/hoop_2.jpg'
      ],
      sizes: editingProduct ? editingProduct.sizes : ['6"', '8"', '10"'],
      fabrics: editingProduct ? editingProduct.fabrics : ['Natural Linen', 'Warm Cotton', 'Navy Canvas']
    };

    addOrUpdateProduct(payload);
    setShowProductModal(false);
  };

  const handleSendQuoteSubmit = (requestId: string) => {
    updateRequestStatus(requestId, 'quote_sent', quoteVal);
    setActiveReqId(null);
  };

  return (
    <div className="bg-[#FFFDF9] font-sans min-h-screen pb-16">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 text-left">
        
        {/* Header Dashboard Info */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#E2D4C5]/30 pb-6 mb-8 gap-4">
          <div>
            <h1 className="font-serif text-3xl font-bold text-earth-dark flex items-center gap-2">
              <ShieldCheck className="h-7 w-7 text-primary" />
              <span>Admin Dashboard</span>
            </h1>
            <p className="mt-1 text-sm text-earth/70">
              Manage product listings, track order pipelines, and review client request quotes.
            </p>
          </div>
          <div className="text-xs px-3 py-1.5 rounded-full bg-green-50 border border-green-200 text-green-700 font-semibold font-mono">
            Mode: Database Simulation (Active)
          </div>
        </div>

        {/* Analytics Grid */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 mb-8">
          
          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E2D4C5]/30">
            <span className="block text-xs font-semibold text-earth/70 uppercase">Total Sales</span>
            <span className="block font-serif text-2xl font-bold text-primary-dark mt-1">₹{totalRevenue}</span>
          </div>

          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E2D4C5]/30">
            <span className="block text-xs font-semibold text-earth/70 uppercase">Total Orders</span>
            <span className="block font-serif text-2xl font-bold text-primary-dark mt-1">{orders.length}</span>
          </div>

          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E2D4C5]/30">
            <span className="block text-xs font-semibold text-earth/70 uppercase">Avg. Order Value</span>
            <span className="block font-serif text-2xl font-bold text-primary-dark mt-1">₹{avgOrderVal}</span>
          </div>

          <div className="bg-[#FAF7F2] p-5 rounded-2xl border border-[#E2D4C5]/30">
            <span className="block text-xs font-semibold text-earth/70 uppercase">Open Requests</span>
            <span className="block font-serif text-2xl font-bold text-primary-dark mt-1">{pendingRequestsCount}</span>
          </div>

        </div>

        {/* Custom SVG Chart Visualization */}
        <div className="bg-[#FAF7F2]/40 border border-[#E2D4C5]/30 rounded-2xl p-6 mb-8 text-left shadow-sm">
          <h3 className="font-serif text-base font-bold text-earth-dark mb-4 flex items-center gap-2">
            <BarChart2 className="h-5 w-5 text-primary" />
            Order Transaction Trends (Last 5 Days)
          </h3>
          
          <div className="w-full h-44 overflow-hidden mt-2">
            <svg viewBox="0 0 500 120" className="w-full h-full">
              {/* Grids */}
              <line x1="30" y1="20" x2="480" y2="20" stroke="#E2D4C5" strokeWidth="0.5" strokeDasharray="3" />
              <line x1="30" y1="60" x2="480" y2="60" stroke="#E2D4C5" strokeWidth="0.5" strokeDasharray="3" />
              <line x1="30" y1="100" x2="480" y2="100" stroke="#E2D4C5" strokeWidth="0.8" />
              
              {/* Bars */}
              {/* Day 1: ₹1250 */}
              <rect x="70" y="50" width="24" height="50" rx="3" fill="#7D8F69" opacity="0.8" />
              <text x="82" y="44" textAnchor="middle" fill="#6E6259" fontSize="8" fontFamily="sans-serif">₹1250</text>
              <text x="82" y="112" textAnchor="middle" fill="#8E8279" fontSize="8">Mon</text>

              {/* Day 2: ₹0 */}
              <rect x="150" y="96" width="24" height="4" rx="1" fill="#7D8F69" opacity="0.3" />
              <text x="162" y="90" textAnchor="middle" fill="#6E6259" fontSize="8">₹0</text>
              <text x="162" y="112" textAnchor="middle" fill="#8E8279" fontSize="8">Tue</text>

              {/* Day 3: ₹600 */}
              <rect x="230" y="76" width="24" height="24" rx="3" fill="#7D8F69" opacity="0.8" />
              <text x="242" y="70" textAnchor="middle" fill="#6E6259" fontSize="8">₹600</text>
              <text x="242" y="112" textAnchor="middle" fill="#8E8279" fontSize="8">Wed</text>

              {/* Day 4: ₹1900 */}
              <rect x="310" y="30" width="24" height="70" rx="3" fill="#7D8F69" opacity="0.9" />
              <text x="322" y="24" textAnchor="middle" fill="#6E6259" fontSize="8">₹1900</text>
              <text x="322" y="112" textAnchor="middle" fill="#8E8279" fontSize="8">Thu</text>

              {/* Day 5: ₹2400 */}
              <rect x="390" y="15" width="24" height="85" rx="3" fill="#637351" />
              <text x="402" y="9" textAnchor="middle" fill="#3A312B" fontSize="8" fontWeight="bold">₹2400</text>
              <text x="402" y="112" textAnchor="middle" fill="#8E8279" fontSize="8">Fri</text>
            </svg>
          </div>
        </div>

        {/* Dashboard Tabs Header */}
        <div className="border-b border-[#E2D4C5]/30 mb-6 flex space-x-6 text-sm font-semibold">
          {[
            { id: 'products', label: 'Inventory list' },
            { id: 'orders', label: 'Client Orders' },
            { id: 'requests', label: 'Custom Requests' }
          ].map((t) => (
            <button
              key={t.id}
              onClick={() => setAdminTab(t.id as 'products' | 'orders' | 'requests')}
              className={`pb-4 border-b-2 transition ${
                adminTab === t.id ? 'border-primary text-primary-dark font-bold' : 'border-transparent text-earth hover:text-primary'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* TAB: PRODUCTS CATALOG INVENTORY */}
        {adminTab === 'products' && (
          <div className="space-y-4">
            <div className="flex justify-between items-center mb-2">
              <h3 className="font-serif text-lg font-bold text-earth-dark">Active Inventory Listings</h3>
              <button
                onClick={handleAddProductClick}
                className="rounded-full bg-primary hover:bg-primary-dark text-white px-5 py-2 text-xs font-semibold flex items-center space-x-1.5 shadow"
              >
                <Plus className="h-4 w-4" />
                <span>Add New Design</span>
              </button>
            </div>

            <div className="border border-[#E2D4C5]/30 rounded-2xl overflow-hidden bg-white shadow-sm overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm text-earth">
                <thead className="bg-[#FAF7F2] text-xs font-bold text-earth-dark uppercase border-b border-[#E2D4C5]/20">
                  <tr>
                    <th className="p-4">Product ID</th>
                    <th className="p-4">Name</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Base Price (₹)</th>
                    <th className="p-4">Stock Qty</th>
                    <th className="p-4 text-center">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2D4C5]/20">
                  {products.map((p) => (
                    <tr key={p.id} className="hover:bg-[#FAF7F2]/20">
                      <td className="p-4 font-mono text-xs">{p.id}</td>
                      <td className="p-4 font-bold text-earth-dark">{p.name}</td>
                      <td className="p-4 capitalize">{p.category}</td>
                      <td className="p-4 font-mono font-semibold">₹{p.price}</td>
                      <td className="p-4 font-mono">{p.stock} units</td>
                      <td className="p-4 flex items-center justify-center space-x-3">
                        <button
                          onClick={() => handleEditProductClick(p)}
                          className="text-primary hover:text-primary-dark"
                          title="Edit"
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => deleteProduct(p.id)}
                          className="text-red-500 hover:text-red-700"
                          title="Delete"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB: CLIENT ORDERS */}
        {adminTab === 'orders' && (
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-earth-dark">Customer Transaction Logs</h3>
            <div className="space-y-4">
              {orders.map((order) => (
                <div key={order.id} className="border border-[#E2D4C5]/30 bg-white rounded-2xl p-5 shadow-sm">
                  
                  {/* Title row */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#E2D4C5]/20 pb-3 mb-3 gap-2">
                    <div>
                      <span className="text-sm font-bold text-earth-dark font-mono">{order.id}</span>
                      <span className="text-xs text-earth/65 ml-2">by {order.userName} ({order.userEmail})</span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-earth/60 font-semibold mr-1">Status:</span>
                      <select
                        value={order.status}
                        onChange={(e) => updateOrderStatus(order.id, e.target.value as Order['status'])}
                        className="text-xs rounded-full border border-[#E2D4C5] bg-white px-3 py-1 font-semibold text-earth-dark focus:outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                      </select>
                    </div>
                  </div>

                  {/* Items spec */}
                  <div className="space-y-2 text-xs text-earth">
                    {order.items.map((item, idx) => (
                      <div key={idx} className="flex justify-between">
                        <span>
                          <strong>{item.product.name}</strong> x{item.quantity}
                          <span className="text-[10px] block text-earth/50">
                            {item.selectedSize} / {item.selectedFabric} {item.customText && `("${item.customText}")`}
                          </span>
                        </span>
                        <span className="font-semibold font-mono">₹{item.product.price * item.quantity}</span>
                      </div>
                    ))}
                  </div>

                  {/* Address and total summary */}
                  <div className="border-t border-[#E2D4C5]/20 pt-3 mt-3 flex flex-col sm:flex-row justify-between items-start sm:items-center text-xs text-earth gap-2">
                    <div>
                      <span className="font-semibold text-earth-dark">Ship to:</span>{' '}
                      {order.shippingAddress.addressLine}, {order.shippingAddress.city}, {order.shippingAddress.state}
                    </div>
                    <div className="font-bold text-earth-dark text-sm">
                      Total: ₹{order.total}
                    </div>
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB: CUSTOM REQUESTS LIST */}
        {adminTab === 'requests' && (
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-earth-dark">Custom Request Worksheets</h3>
            <div className="space-y-4">
              {customRequests.map((req) => (
                <div key={req.id} className="border border-[#E2D4C5]/30 bg-white rounded-2xl p-5 shadow-sm text-xs space-y-3">
                  
                  {/* Top row */}
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-[#E2D4C5]/20 pb-2">
                    <div>
                      <span className="text-sm font-bold text-earth-dark font-mono">{req.id}</span>
                      <span className="text-earth/65 ml-2">from {req.userName} ({req.userEmail})</span>
                    </div>

                    <div className="flex items-center space-x-2 mt-2 sm:mt-0">
                      <span className="font-semibold text-earth/60">Stage:</span>
                      <select
                        value={req.status}
                        onChange={(e) => updateRequestStatus(req.id, e.target.value as CustomRequest['status'], req.quoteAmount)}
                        className="rounded-full border border-[#E2D4C5] bg-white px-3 py-1 font-semibold text-earth-dark focus:outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="quote_sent">Quote Sent</option>
                        <option value="approved">Approved</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </div>
                  </div>

                  {/* Spec metrics */}
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 bg-[#FAF7F2]/40 rounded-xl p-3 border border-[#E2D4C5]/10 text-earth font-mono">
                    <div>
                      <span className="block text-[9px] text-earth/50">Size</span>
                      <span className="font-bold text-earth-dark">{req.size}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-earth/50">Fabric</span>
                      <span className="font-bold text-earth-dark">{req.fabric}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-earth/50">Wood</span>
                      <span className="font-bold text-earth-dark">{req.woodColor}</span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-earth/50">Center Text</span>
                      <span className="font-bold text-earth-dark truncate block max-w-[100px]" title={req.customText}>
                        {req.customText ? `"${req.customText}"` : 'None'}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[9px] text-earth/50">Budget Limit</span>
                      <span className="font-bold text-primary-dark">₹{req.budget} max</span>
                    </div>
                  </div>

                  {/* Details notes */}
                  <p className="text-earth/85 leading-relaxed">
                    <strong>Instructions:</strong> {req.description}
                  </p>

                  {/* Pricing quote submission interface */}
                  <div className="pt-3 border-t border-[#E2D4C5]/20 flex flex-wrap justify-between items-center gap-3">
                    <div className="flex items-center space-x-2 text-earth">
                      <span className="font-semibold">Current Quote:</span>
                      <span className="font-bold text-primary-dark text-sm">
                        {req.quoteAmount ? `₹${req.quoteAmount}` : 'No pricing set yet'}
                      </span>
                    </div>

                    {activeReqId === req.id ? (
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] text-earth font-semibold">Set price (₹):</span>
                        <input
                          type="number"
                          value={quoteVal}
                          onChange={(e) => setQuoteVal(Number(e.target.value))}
                          className="w-16 rounded-lg border border-[#E2D4C5] px-2 py-1 focus:outline-none"
                        />
                        <button
                          onClick={() => handleSendQuoteSubmit(req.id)}
                          className="rounded bg-primary text-white p-1 hover:bg-primary-dark"
                          title="Save Quote"
                        >
                          <Check className="h-4.5 w-4.5" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => { setActiveReqId(req.id); setQuoteVal(req.quoteAmount || 1199); }}
                        className="rounded-full border border-primary/20 bg-primary/5 hover:bg-primary/10 px-4 py-1.5 text-primary-dark font-semibold tracking-wider transition"
                      >
                        {req.quoteAmount ? 'Change Pricing Quote' : 'Set Custom Pricing Quote'}
                      </button>
                    )}
                  </div>

                </div>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* PRODUCT LISTING ADD/EDIT MODAL */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-earth-dark/40 backdrop-blur-sm" onClick={() => setShowProductModal(false)} />
          <div className="relative w-full max-w-lg bg-[#FFFDF9] border border-[#E2D4C5]/30 rounded-3xl p-6 sm:p-8 shadow-2xl text-left animate-slide-up">
            
            <h3 className="font-serif text-xl font-bold text-earth-dark border-b border-[#E2D4C5]/20 pb-3 mb-5">
              {editingProduct ? `Edit ${editingProduct.name}` : 'Create New Design Listing'}
            </h3>

            <form onSubmit={handleProductSubmit} className="space-y-4 text-xs text-earth">
              <div>
                <label className="font-semibold block mb-1">Product Title</label>
                <input
                  type="text"
                  required
                  value={prodName}
                  onChange={(e) => setProdName(e.target.value)}
                  placeholder="e.g. Lavender Garden Hoop"
                  className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-2 text-sm text-earth-dark focus:outline-none"
                />
              </div>

              <div>
                <label className="font-semibold block mb-1">Detailed Description</label>
                <textarea
                  rows={3}
                  required
                  value={prodDesc}
                  onChange={(e) => setProdDesc(e.target.value)}
                  placeholder="Describe stitches, fibers, timeline details..."
                  className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-2 text-sm text-earth-dark focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="font-semibold block mb-1">Base Price (₹)</label>
                  <input
                    type="number"
                    required
                    value={prodPrice}
                    onChange={(e) => setProdPrice(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-2 text-sm text-earth-dark focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1">Stock Level</label>
                  <input
                    type="number"
                    required
                    value={prodStock}
                    onChange={(e) => setProdStock(Number(e.target.value))}
                    className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-2 text-sm text-earth-dark focus:outline-none"
                  />
                </div>

                <div>
                  <label className="font-semibold block mb-1">Theme Collection</label>
                  <select
                    value={prodCategory}
                    onChange={(e) => setProdCategory(e.target.value)}
                    className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-2 text-sm text-earth-dark focus:outline-none"
                  >
                    <option value="floral-embroidery">Floral Embroidery</option>
                    <option value="personalized-name">Personalized Name Hoops</option>
                    <option value="wedding-embroidery">Wedding Embroidery</option>
                    <option value="home-decor">Home Decor Embroidery</option>
                    <option value="couple-portrait">Couple Portrait Embroidery</option>
                    <option value="custom-orders">Custom Orders</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="font-semibold block mb-1">Upload Product Images</label>
                <div className="flex flex-col gap-2">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-1.5 text-sm text-earth-dark focus:outline-none focus:border-primary"
                  />
                  {prodImage && (
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-earth/65">Preview Image:</span>
                      <img
                        src={prodImage}
                        alt="Uploaded preview"
                        className="h-12 w-12 object-cover rounded-lg border border-[#E2D4C5]/50 bg-accent"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div>
                <label className="font-semibold block mb-1">Product Visual Image URL (Optional Fallback)</label>
                <input
                  type="text"
                  value={prodImage}
                  onChange={(e) => setProdImage(e.target.value)}
                  placeholder="/images/hoop_1.jpg"
                  className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-2 text-sm text-earth-dark focus:outline-none"
                />
              </div>

              <div className="flex items-center space-x-2 py-2">
                <input
                  type="checkbox"
                  id="prod-featured"
                  checked={prodFeatured}
                  onChange={(e) => setProdFeatured(e.target.checked)}
                  className="w-4.5 h-4.5 rounded border-[#E2D4C5] text-primary focus:ring-primary"
                />
                <label htmlFor="prod-featured" className="font-semibold text-earth-dark select-none">
                  Highlight this product on Homepage (Featured Product)
                </label>
              </div>

              <div className="pt-4 border-t border-[#E2D4C5]/20 flex justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setShowProductModal(false)}
                  className="rounded-full border border-earth/25 bg-white text-earth px-5 py-2.5 font-semibold transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-full bg-primary hover:bg-primary-dark text-white px-6 py-2.5 font-semibold transition shadow"
                >
                  Save Design Listing
                </button>
              </div>
            </form>

          </div>
        </div>
      )}

    </div>
  );
};
