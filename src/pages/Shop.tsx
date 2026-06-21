import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Search, SlidersHorizontal, ArrowUpDown, Star } from 'lucide-react';

export const Shop: React.FC = () => {
  const { products, categories, navigateTo } = useApp();

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [priceRange, setPriceRange] = useState<number>(4999);
  const [sortBy, setSortBy] = useState<string>('featured');
  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Compute filtered & sorted products
  const processedProducts = useMemo(() => {
    let result = [...products];

    // Search query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        p => p.name.toLowerCase().includes(q) || p.description.toLowerCase().includes(q)
      );
    }

    // Category
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price
    result = result.filter(p => p.price <= priceRange);

    // Sorting
    if (sortBy === 'price-low') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else {
      // default: featured or featured first, then standard sorting
      result.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0));
    }

    return result;
  }, [products, searchQuery, selectedCategory, priceRange, sortBy]);

  return (
    <div className="bg-[#FFFDF9] font-sans min-h-screen">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-left border-b border-[#E2D4C5]/30 pb-6 mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-earth-dark">The Embroidery Shop</h1>
          <p className="mt-2 text-sm text-earth/70">
            Browse our curated collections of botanical landscapes, minimalist foliage, and celestial motifs.
          </p>
        </div>

        {/* Toolbar */}
        <div className="flex flex-col md:flex-row gap-4 justify-between items-center mb-8">
          {/* Search Input */}
          <div className="relative w-full md:max-w-sm">
            <input
              type="text"
              placeholder="Search embroidery hoops..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-full border border-[#E2D4C5] bg-[#FAF7F2] pl-10 pr-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-300"
            />
            <Search className="absolute left-3.5 top-3.5 h-4.5 w-4.5 text-earth/50" />
          </div>

          {/* Action Row */}
          <div className="flex w-full md:w-auto justify-between md:justify-end items-center gap-4">
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="flex md:hidden items-center space-x-2 text-sm font-semibold border border-earth/25 px-4 py-2.5 rounded-full bg-white text-earth hover:bg-[#FAF7F2]"
            >
              <SlidersHorizontal className="h-4 w-4" />
              <span>Filters</span>
            </button>

            <div className="flex items-center space-x-2 w-full sm:w-auto">
              <ArrowUpDown className="h-4 w-4 text-earth/70 hidden sm:block" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full sm:w-44 rounded-full border border-[#E2D4C5] bg-white px-4 py-2.5 text-sm text-earth-dark focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-300"
              >
                <option value="featured">Featured First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        <div className="flex gap-8 items-start">
          
          {/* Left Sidebar Filters (Desktop) */}
          <aside className="hidden md:block w-64 flex-shrink-0 text-left border border-[#E2D4C5]/30 rounded-2xl p-6 bg-[#FAF7F2]/40">
            <div className="space-y-6">
              
              {/* Categories */}
              <div>
                <h3 className="text-sm font-bold text-earth-dark uppercase tracking-wider mb-3">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`block w-full text-left text-sm py-1.5 px-3 rounded-lg transition-colors ${
                      selectedCategory === 'all' 
                        ? 'bg-primary/10 text-primary-dark font-semibold' 
                        : 'text-earth hover:bg-accent/40'
                    }`}
                  >
                    All Collections
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`block w-full text-left text-sm py-1.5 px-3 rounded-lg transition-colors ${
                        selectedCategory === cat.id 
                          ? 'bg-primary/10 text-primary-dark font-semibold' 
                          : 'text-earth hover:bg-accent/40'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="border-t border-[#E2D4C5]/40 pt-6">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-bold text-earth-dark uppercase tracking-wider">Max Price</h3>
                  <span className="text-sm font-semibold text-primary-dark font-mono">₹{priceRange}</span>
                </div>
                <input
                  type="range"
                  min="499"
                  max="4999"
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-1 bg-[#E2D4C5] rounded-lg appearance-none cursor-pointer accent-primary"
                />
                <div className="flex justify-between text-xs text-earth/50 mt-1 font-mono">
                  <span>₹499</span>
                  <span>₹4999</span>
                </div>
              </div>

            </div>
          </aside>

          {/* Mobile Filters Dropdown panel */}
          {showMobileFilters && (
            <div className="md:hidden w-full text-left border border-[#E2D4C5]/30 rounded-2xl p-6 bg-[#FAF7F2] mb-6 space-y-6">
              <div>
                <h3 className="text-sm font-bold text-earth-dark uppercase tracking-wider mb-3">Categories</h3>
                <div className="flex flex-wrap gap-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`text-xs py-2 px-4 rounded-full border transition-all ${
                      selectedCategory === 'all'
                        ? 'border-primary bg-primary text-white font-semibold'
                        : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                    }`}
                  >
                    All
                  </button>
                  {categories.map(cat => (
                    <button
                      key={cat.id}
                      onClick={() => setSelectedCategory(cat.id)}
                      className={`text-xs py-2 px-4 rounded-full border transition-all ${
                        selectedCategory === cat.id
                          ? 'border-primary bg-primary text-white font-semibold'
                          : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                      }`}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#E2D4C5]/40 pt-4">
                <div className="flex justify-between items-center mb-3">
                  <h3 className="text-sm font-bold text-earth-dark uppercase tracking-wider">Max Price</h3>
                  <span className="text-sm font-semibold text-primary-dark font-mono">₹{priceRange}</span>
                </div>
                <input
                  type="range"
                  min="499"
                  max="4999"
                  step="100"
                  value={priceRange}
                  onChange={(e) => setPriceRange(Number(e.target.value))}
                  className="w-full h-1 bg-[#E2D4C5] rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            </div>
          )}

          {/* Product Grid */}
          <main className="flex-grow">
            {processedProducts.length === 0 ? (
              <div className="text-center py-20 bg-[#FAF7F2]/30 border border-[#E2D4C5]/20 rounded-3xl">
                <p className="text-lg text-earth font-medium">No embroidery designs found</p>
                <p className="text-sm text-earth/60 mt-1">Try adjusting your filters or search keywords.</p>
                <button
                  onClick={() => { setSearchQuery(''); setSelectedCategory('all'); setPriceRange(4999); }}
                  className="mt-4 rounded-full bg-primary hover:bg-primary-dark text-white px-6 py-2 text-sm font-medium transition-colors shadow"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
                {processedProducts.map((product) => (
                  <div
                    key={product.id}
                    onClick={() => navigateTo('product-detail', product.id)}
                    className="group cursor-pointer text-left"
                  >
                    {/* Card Image */}
                    <div className="relative aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-2xl border border-[#E2D4C5]/30 bg-accent shadow-sm group-hover:shadow-md transition-all duration-300">
                      {product.images[0] ? (
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="h-[280px] w-full object-cover object-center group-hover:scale-102 transition-all duration-500"
                        />
                      ) : (
                        <div className="h-[280px] w-full flex flex-col items-center justify-center bg-[#FAF7F2] text-earth/50 text-center p-4">
                          <span className="font-serif text-sm font-semibold">Product Image Coming Soon</span>
                        </div>
                      )}
                      {product.featured && (
                        <span className="absolute top-3 left-3 bg-secondary text-earth-dark text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-sm">
                          Best Seller
                        </span>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="mt-4">
                      <div className="flex justify-between items-start">
                        <h3 className="font-serif text-base font-bold text-earth-dark group-hover:text-primary transition-colors duration-300">
                          {product.name}
                        </h3>
                        <p className="font-serif text-base font-semibold text-primary-dark ml-2">₹{product.price}</p>
                      </div>

                      {/* Details & Ratings */}
                      <div className="flex items-center justify-between mt-1">
                        <p className="text-xs text-earth/65 capitalize">{product.category}</p>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3.5 w-3.5 fill-amber-400 stroke-amber-400" />
                          <span className="text-xs font-semibold text-earth-dark">{product.rating}</span>
                          <span className="text-xs text-earth/60">({product.reviewsCount})</span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </main>

        </div>
      </div>
    </div>
  );
};
