import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Heart, Scissors, Compass, ArrowRight } from 'lucide-react';

export const Home: React.FC = () => {
  const { products, categories, navigateTo } = useApp();
  const featuredProducts = products.filter(p => p.featured).slice(0, 3);

  const valueProps = [
    {
      icon: <Scissors className="h-6 w-6 text-primary-dark" />,
      title: "100% Hand-Stitched",
      description: "No machines here. Every leaf, stem, and letter is stitched meticulously by hand in our studio, taking between 5 to 20 hours per piece."
    },
    {
      icon: <Heart className="h-6 w-6 text-primary-dark" />,
      title: "Sustainable Materials",
      description: "We use natural organic linen, high-grade cotton canvas, polished sustainable beechwood hoops, and premium colorfast DMC thread."
    },
    {
      icon: <Compass className="h-6 w-6 text-primary-dark" />,
      title: "Interactive Customizer",
      description: "Use our live simulator to see exactly how your custom font, fabric, frame, and color combinations will look before you order."
    }
  ];

  return (
    <div className="bg-[#FFFDF9] font-sans pb-12">
      
      {/* Hero Banner Section */}
      <section className="relative overflow-hidden bg-[#FAF7F2] py-20 lg:py-32">
        <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#FAF7F2] to-[#FFFDF9]" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 items-center">
            
            {/* Hero Left Content */}
            <div className="space-y-6 text-left max-w-xl">
              <div className="inline-flex items-center space-x-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary-dark">
                <Sparkles className="h-4 w-4" />
                <span>Summer Botanical Collection Open</span>
              </div>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-earth-dark leading-[1.1]">
                Stitched with Love, <br />
                <span className="text-primary italic font-semibold">Bloomed with Nature</span>
              </h1>
              <p className="text-base sm:text-lg text-earth/80 leading-relaxed">
                Transform your spaces with exquisite, handmade botanical and custom typographic embroidery. Designed, hoop-stretched, and intricately hand-threaded for modern walls.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <button
                  onClick={() => navigateTo('shop')}
                  className="rounded-full bg-primary hover:bg-primary-dark text-white px-8 py-3.5 text-sm font-semibold tracking-wider transition-all duration-300 shadow-md transform hover:translate-y-[-2px]"
                >
                  Shop the Collection
                </button>
                <button
                  onClick={() => navigateTo('custom-request')}
                  className="rounded-full border border-earth/35 hover:border-earth bg-white text-earth px-8 py-3.5 text-sm font-semibold tracking-wider transition-all duration-300 shadow-sm"
                >
                  Create Custom Hoop
                </button>
              </div>
            </div>

            {/* Hero Right Visual */}
            <div className="relative flex justify-center">
              <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-secondary-light to-primary-light opacity-30 blur-2xl animate-pulse" />
              <div className="relative h-[340px] w-[340px] sm:h-[420px] sm:w-[420px] rounded-full overflow-hidden border-8 border-[#FAF7F2] shadow-2xl ring-4 ring-[#EAD3C7]">
                <img
                  src="/images/hoop_12.jpg"
                  alt="Beautiful Handcrafted Floral Embroidery Hoop"
                  className="h-full w-full object-cover transform hover:scale-105 transition-all duration-700"
                />
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Value Props */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {valueProps.map((prop, idx) => (
            <div 
              key={idx} 
              className="flex flex-col items-center text-center p-6 bg-[#FAF7F2]/50 border border-[#E2D4C5]/30 rounded-2xl hover:bg-white hover:border-[#E2D4C5]/80 transition-all duration-300 shadow-sm hover:shadow-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-accent text-primary mb-4 ring-4 ring-accent-light">
                {prop.icon}
              </div>
              <h3 className="font-serif text-lg font-bold text-earth-dark mb-2">{prop.title}</h3>
              <p className="text-sm text-earth/80 leading-relaxed">{prop.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Collections / Categories */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-serif text-3xl font-bold tracking-tight text-earth-dark">Browse Collections</h2>
          <p className="mt-3 text-sm text-earth/75">
            Discover catalog designs categorized by themes, from floral wreaths to personalized initials.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = products.filter(p => p.category === cat.id).length;
            return (
              <div
                key={cat.id}
                onClick={() => {
                  if (cat.id === 'custom-orders') {
                    navigateTo('custom-request');
                  } else {
                    navigateTo('shop');
                  }
                }}
                className="group relative cursor-pointer overflow-hidden rounded-3xl border border-[#E2D4C5]/30 bg-white p-4 shadow-sm hover:shadow-md transition-all duration-300 transform hover:-translate-y-1 text-center"
              >
                <div className="aspect-h-1 aspect-w-1 h-64 w-full overflow-hidden rounded-2xl bg-accent">
                  {cat.image ? (
                    <img
                      src={cat.image}
                      alt={cat.name}
                      className="h-full w-full object-cover object-center group-hover:scale-103 transition-transform duration-500 ease-out"
                    />
                  ) : (
                    <div className="h-full w-full flex items-center justify-center bg-[#FAF7F2] text-earth/50">
                      <span className="font-serif text-xs font-semibold">Product Image Coming Soon</span>
                    </div>
                  )}
                </div>
                <div className="mt-4">
                  <h3 className="font-serif text-lg font-bold text-earth-dark group-hover:text-primary transition-colors duration-300">
                    {cat.name}
                  </h3>
                  <p className="text-xs text-earth/60 mt-1 font-semibold">
                    ({count} {count === 1 ? 'Product' : 'Products'})
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Canvas Teaser Banner */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-earth-dark py-16 px-8 sm:px-12 md:py-20 text-left shadow-xl">
          <div className="absolute inset-0 z-0 opacity-20">
            <img 
              src="/images/hoop_11.jpg" 
              alt="Art abstract texture background" 
              className="h-full w-full object-cover"
            />
          </div>
          <div className="relative z-10 max-w-2xl">
            <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-tight text-white leading-tight">
              Create Your Dream Embroidery <br />
              With Our Live Hoop Customizer
            </h2>
            <p className="mt-4 text-base text-white/80 leading-relaxed">
              Choose your size, select raw wood or bamboo frame, choose black velvet or natural linen fabric, and draft custom messages. Watch your designs render in real-time.
            </p>
            <div className="mt-8">
              <button
                onClick={() => navigateTo('custom-request')}
                className="inline-flex items-center space-x-2 rounded-full bg-secondary hover:bg-secondary-dark text-earth-dark px-6 py-3.5 text-sm font-semibold tracking-wider transition-all duration-300 shadow-md hover:translate-x-1"
              >
                <span>Launch Hoop Customizer</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between border-b border-[#E2D4C5]/30 pb-6 mb-12">
          <div className="text-left">
            <h2 className="font-serif text-3xl font-bold tracking-tight text-earth-dark">Curated Hand-Made Styles</h2>
            <p className="mt-1 text-sm text-earth/70">
              Popular hoops that have brought botanical delight to other customer homes.
            </p>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="mt-4 sm:mt-0 flex items-center space-x-1 text-sm font-semibold text-primary hover:text-primary-dark transition-colors"
          >
            <span>View All Products</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-y-10 gap-x-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              onClick={() => navigateTo('product-detail', product.id)}
              className="group cursor-pointer text-left"
            >
              <div className="aspect-h-1 aspect-w-1 w-full overflow-hidden rounded-2xl border border-[#E2D4C5]/30 bg-accent shadow-sm group-hover:shadow-md transition-all duration-300">
                {product.images[0] ? (
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="h-[320px] w-full object-cover object-center group-hover:scale-102 transition-all duration-500"
                  />
                ) : (
                  <div className="h-[320px] w-full flex flex-col items-center justify-center bg-[#FAF7F2] text-earth/50 text-center p-4">
                    <span className="font-serif text-sm font-semibold">Product Image Coming Soon</span>
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center justify-between">
                <div>
                  <h3 className="font-serif text-lg font-bold text-earth-dark group-hover:text-primary transition-colors duration-300">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-earth/65 capitalize">{product.category}</p>
                </div>
                <p className="font-serif text-lg font-semibold text-primary-dark">₹{product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
