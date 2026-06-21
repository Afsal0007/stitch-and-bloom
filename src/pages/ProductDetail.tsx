import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Product } from '../db/localDb';
import { Star, Truck, ShieldCheck, ArrowLeft, Plus, Minus, Check } from 'lucide-react';

export const ProductDetail: React.FC = () => {
  const { activeProductId, products, addToCart, navigateTo } = useApp();

  // Find product
  const product = products.find(p => p.id === activeProductId);

  // States
  const [selectedImage, setSelectedImage] = useState<string>(product ? product.images[0] : '');
  const [selectedSize, setSelectedSize] = useState<string>(product ? product.sizes[0] : '');
  const [selectedFabric, setSelectedFabric] = useState<string>(product ? product.fabrics[0] : '');
  const [customText, setCustomText] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'details' | 'sizing' | 'care'>('details');
  const [isAdded, setIsAdded] = useState<boolean>(false);

  if (!product) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center font-sans">
        <h2 className="font-serif text-2xl font-bold text-earth-dark">Product Not Found</h2>
        <p className="mt-2 text-sm text-earth/70">The product you are looking for does not exist or has been removed.</p>
        <button
          onClick={() => navigateTo('shop')}
          className="mt-6 rounded-full bg-primary hover:bg-primary-dark text-white px-6 py-2.5 text-sm font-medium transition"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  // Calculate adjusted price based on hoop size (e.g. 8" is +₹200, 10" is +₹400)
  const getAdjustedPrice = () => {
    let price = product.price;
    if (selectedSize === '8"') price += 200;
    if (selectedSize === '10"') price += 400;
    return price;
  };

  const adjustedPrice = getAdjustedPrice();

  const handleAddToCart = () => {
    // Create product with adjusted price reflecting size choice
    const finalProduct: Product = { ...product, price: adjustedPrice };
    addToCart(finalProduct, quantity, selectedSize, selectedFabric, customText);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 3000);
  };

  // Find related products in same category (excluding current)
  const relatedProducts = products
    .filter(p => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

  return (
    <div className="bg-[#FFFDF9] font-sans min-h-screen pb-16">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Back Link */}
        <button
          onClick={() => navigateTo('shop')}
          className="flex items-center space-x-2 text-sm font-semibold text-earth hover:text-primary mb-8 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to catalog</span>
        </button>

        {/* Product Workspace */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
          
          {/* Images Section */}
          <div className="space-y-4">
            <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-2xl border border-[#E2D4C5]/30 bg-accent">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={product.name}
                  className="h-[480px] w-full object-cover object-center transition-all duration-300"
                />
              ) : (
                <div className="h-[480px] w-full flex flex-col items-center justify-center bg-[#FAF7F2] text-earth/50 text-center p-4">
                  <span className="font-serif text-sm font-semibold">Product Image Coming Soon</span>
                </div>
              )}
            </div>
            
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`aspect-h-1 aspect-w-1 h-20 overflow-hidden rounded-xl border-2 bg-accent transition-all ${
                    selectedImage === img ? 'border-primary' : 'border-transparent'
                  }`}
                >
                  <img src={img} alt="" className="h-full w-full object-cover object-center" />
                </button>
              ))}
            </div>
          </div>

          {/* Details Section */}
          <div className="text-left space-y-6">
            <div>
              <span className="text-xs font-bold text-primary uppercase tracking-widest">{product.category}</span>
              <h1 className="font-serif text-3xl font-bold text-earth-dark mt-1">{product.name}</h1>
              
              {/* Rating stars */}
              <div className="flex items-center space-x-1 mt-2">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`h-4 w-4 ${
                        i < Math.floor(product.rating)
                          ? 'fill-amber-400 stroke-amber-400'
                          : 'text-earth/20'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-xs font-semibold text-earth-dark ml-2">{product.rating}</span>
                <span className="text-xs text-earth/60">({product.reviewsCount} customer reviews)</span>
              </div>
            </div>

            {/* Price */}
            <div className="border-y border-[#E2D4C5]/30 py-4 flex items-baseline space-x-2">
              <span className="font-serif text-3xl font-bold text-primary-dark">₹{adjustedPrice}</span>
              {selectedSize !== product.sizes[0] && (
                <span className="text-xs text-earth/60">(Includes size adjustment)</span>
              )}
            </div>

            {/* Short Desc */}
            <p className="text-sm text-earth/80 leading-relaxed">{product.description}</p>

            {/* Options Form */}
            <div className="space-y-4 pt-2">
              
              {/* Hoop Size Selector */}
              <div>
                <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-2">
                  Hoop Diameter Size
                </label>
                <div className="flex gap-2">
                  {product.sizes.map(size => {
                    const extra = size === '8"' ? ' (+₹200)' : size === '10"' ? ' (+₹400)' : '';
                    return (
                      <button
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`text-xs py-2 px-4 rounded-full border transition-all ${
                          selectedSize === size
                            ? 'border-primary bg-primary text-white font-semibold'
                            : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                        }`}
                      >
                        {size}{extra}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fabric Selector */}
              <div>
                <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-2">
                  Background Fabric Canvas
                </label>
                <div className="flex gap-2">
                  {product.fabrics.map(fabric => (
                    <button
                      key={fabric}
                      onClick={() => setSelectedFabric(fabric)}
                      className={`text-xs py-2 px-4 rounded-full border transition-all ${
                        selectedFabric === fabric
                          ? 'border-primary bg-primary text-white font-semibold'
                          : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {fabric}
                    </button>
                  ))}
                </div>
              </div>

              {/* Monogram Personalized Text Input */}
              {product.category === 'personalized-name' && (
                <div>
                  <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-2">
                    Personalized Letter or Monogram text
                  </label>
                  <input
                    type="text"
                    maxLength={15}
                    value={customText}
                    onChange={(e) => setCustomText(e.target.value)}
                    placeholder="Enter letter/text (max 15 chars)"
                    className="w-full sm:max-w-md rounded-xl border border-[#E2D4C5] bg-white px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-300"
                  />
                  <p className="text-[10px] text-earth/50 mt-1">Specify custom details or characters to be centered inside the wreath.</p>
                </div>
              )}

            </div>

            {/* Qty & Add Button */}
            <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-[#E2D4C5]/30">
              
              {/* Qty */}
              <div className="flex items-center space-x-3 border border-[#E2D4C5] rounded-full px-3 py-2 bg-white">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="text-earth/60 hover:text-earth-dark"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="text-sm font-semibold w-6 text-center text-earth-dark">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => q + 1)}
                  className="text-earth/60 hover:text-earth-dark"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              {/* Add CTA */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-grow sm:flex-grow-0 rounded-full px-8 py-3 text-sm font-semibold tracking-wider shadow transition-all duration-300 flex items-center justify-center space-x-2 ${
                  product.stock === 0
                    ? 'bg-earth/20 text-earth/40 cursor-not-allowed'
                    : isAdded
                    ? 'bg-green-600 hover:bg-green-700 text-white'
                    : 'bg-primary hover:bg-primary-dark text-white'
                }`}
              >
                {isAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to Cart!</span>
                  </>
                ) : product.stock === 0 ? (
                  <span>Out of Stock</span>
                ) : (
                  <span>Add to Shopping Cart</span>
                )}
              </button>

            </div>

            {/* Icons Indicators */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-6 border-t border-[#E2D4C5]/30 text-xs text-earth/75">
              <div className="flex items-center space-x-2">
                <Truck className="h-4 w-4 text-primary" />
                <span>Stitched & ready to ship in 5-7 business days</span>
              </div>
              <div className="flex items-center space-x-2">
                <ShieldCheck className="h-4 w-4 text-primary" />
                <span>100% Satisfaction hand-crafted guarantee</span>
              </div>
            </div>

            {/* Description Tabbed Box */}
            <div className="border border-[#E2D4C5]/40 bg-[#FAF7F2]/30 rounded-2xl overflow-hidden mt-8">
              <div className="flex border-b border-[#E2D4C5]/30 bg-[#FAF7F2]/60">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                    activeTab === 'details' ? 'border-primary text-primary-dark' : 'border-transparent text-earth'
                  }`}
                >
                  Details
                </button>
                <button
                  onClick={() => setActiveTab('sizing')}
                  className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                    activeTab === 'sizing' ? 'border-primary text-primary-dark' : 'border-transparent text-earth'
                  }`}
                >
                  Sizing Guide
                </button>
                <button
                  onClick={() => setActiveTab('care')}
                  className={`px-6 py-3.5 text-xs font-bold uppercase tracking-wider transition-all border-b-2 ${
                    activeTab === 'care' ? 'border-primary text-primary-dark' : 'border-transparent text-earth'
                  }`}
                >
                  Care & Thread
                </button>
              </div>
              <div className="p-6 text-sm text-earth/80 space-y-2 leading-relaxed">
                {activeTab === 'details' && (
                  <p>
                    Each embroidery hoop is created entirely by hand. We map out the patterns onto organic fibers and fill them with premium colorfast cotton threads. Since every piece is handmade, slight variations may occur, making your hoop uniquely yours. Frame is double-hoop beechwood with brass adjusting screw.
                  </p>
                )}
                {activeTab === 'sizing' && (
                  <p>
                    Our hoops are measured by their outer diameter:
                    <br />
                    • <strong>6 inches (15 cm):</strong> Great for small shelves, side tables, or clustered gallery wall groupings.
                    <br />
                    • <strong>8 inches (20 cm):</strong> Our most popular size. Ideal for stand-alone wall display.
                    <br />
                    • <strong>10 inches (25 cm):</strong> Larger showcase size. Highlighted by dense foliage and rich background shading detail.
                  </p>
                )}
                {activeTab === 'care' && (
                  <p>
                    • Keep out of direct prolonged sunlight to prevent fiber fading.
                    <br />
                    • Do not wash or expose to water. If dust accumulates, brush gently with a clean dry microfiber cloth or a lint roller.
                    <br />
                    • Keep threads taut inside frame; do not loosen the brass adjusting screw unless mounting fabric manually.
                  </p>
                )}
              </div>
            </div>

          </div>
        </div>

        {/* Related Products Grid */}
        {relatedProducts.length > 0 && (
          <section className="mt-16 border-t border-[#E2D4C5]/30 pt-12 text-left">
            <h2 className="font-serif text-2xl font-bold text-earth-dark mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedProducts.map((p) => (
                <div
                  key={p.id}
                  onClick={() => navigateTo('product-detail', p.id)}
                  className="group cursor-pointer text-left"
                >
                  <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-2xl border border-[#E2D4C5]/30 bg-accent shadow-sm group-hover:shadow-md transition-all duration-300">
                    <img
                      src={p.images[0]}
                      alt={p.name}
                      className="h-[240px] w-full object-cover object-center group-hover:scale-102 transition-all duration-500"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <h3 className="font-serif text-sm font-bold text-earth-dark group-hover:text-primary transition-colors">
                      {p.name}
                    </h3>
                    <p className="font-serif text-sm font-semibold text-primary-dark">₹{p.price}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>
    </div>
  );
};
