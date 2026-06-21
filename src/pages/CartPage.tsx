import React from 'react';
import { useApp } from '../context/AppContext';
import { Trash2, Plus, Minus, ArrowLeft, ArrowRight, ShoppingBag } from 'lucide-react';

export const CartPage: React.FC = () => {
  const { cart, cartTotal, updateCartQty, removeFromCart, navigateTo, clearCart } = useApp();

  return (
    <div className="bg-[#FFFDF9] font-sans min-h-screen pb-16">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-left border-b border-[#E2D4C5]/30 pb-6 mb-8">
          <h1 className="font-serif text-3xl font-bold text-earth-dark">Shopping Bag</h1>
          <p className="mt-2 text-sm text-earth/70">
            Review and adjust the handmade embroidery items currently in your cart.
          </p>
        </div>

        {cart.length === 0 ? (
          <div className="text-center py-20 bg-[#FAF7F2]/30 border border-[#E2D4C5]/20 rounded-3xl space-y-4">
            <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent text-earth/40">
              <ShoppingBag className="h-8 w-8" />
            </div>
            <p className="text-lg text-earth font-medium">Your shopping cart is empty</p>
            <p className="text-xs text-earth/65 max-w-sm mx-auto">
              Find beautiful wildflower, custom monogram, or starry landscape hoops to add to your list.
            </p>
            <button
              onClick={() => navigateTo('shop')}
              className="rounded-full bg-primary hover:bg-primary-dark text-white px-8 py-3 text-sm font-semibold tracking-wider transition"
            >
              Browse Collections
            </button>
          </div>
        ) : (
          <div className="space-y-8 text-left">
            
            {/* List */}
            <div className="border border-[#E2D4C5]/30 rounded-2xl overflow-hidden bg-white shadow-sm">
              <ul role="list" className="divide-y divide-[#E2D4C5]/30">
                {cart.map((item) => (
                  <li key={item.id} className="flex flex-col sm:flex-row p-6 items-start sm:items-center justify-between gap-4">
                    
                    {/* Visual & Info */}
                    <div className="flex items-center space-x-4">
                      <div className="h-20 w-20 flex-shrink-0 overflow-hidden rounded-xl border border-[#E2D4C5]/40 bg-accent flex items-center justify-center">
                        {item.product.images[0] ? (
                          <img
                            src={item.product.images[0]}
                            alt={item.product.name}
                            className="h-full w-full object-cover object-center"
                          />
                        ) : (
                          <span className="text-[10px] text-earth/50 text-center font-bold px-1">Coming Soon</span>
                        )}
                      </div>
                      <div>
                        <h3 className="font-serif text-base font-bold text-earth-dark">{item.product.name}</h3>
                        <p className="text-xs text-earth/60 mt-0.5">
                          Size: {item.selectedSize} | Fabric: {item.selectedFabric}
                        </p>
                        {item.customText && (
                          <span className="inline-block text-[10px] font-mono bg-accent/65 px-2 py-0.5 rounded text-earth-dark mt-1">
                            Monogram text: "{item.customText}"
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Quantity Controls & pricing */}
                    <div className="flex items-center justify-between w-full sm:w-auto gap-8">
                      {/* Qty controls */}
                      <div className="flex items-center space-x-2 border border-[#E2D4C5] rounded-full px-2.5 py-1 bg-[#FAF7F2]/50">
                        <button
                          onClick={() => updateCartQty(item.id, item.quantity - 1)}
                          className="text-earth/60 hover:text-earth-dark"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="text-xs font-bold w-6 text-center text-earth-dark">{item.quantity}</span>
                        <button
                          onClick={() => updateCartQty(item.id, item.quantity + 1)}
                          className="text-earth/60 hover:text-earth-dark"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>

                      {/* Pricing total */}
                      <p className="font-serif text-lg font-semibold text-primary-dark w-20 text-right">
                        ₹{item.product.price * item.quantity}
                      </p>

                      {/* Trash */}
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-red-500 hover:text-red-700"
                        title="Remove item"
                      >
                        <Trash2 className="h-4.5 w-4.5" />
                      </button>
                    </div>

                  </li>
                ))}
              </ul>
            </div>

            {/* Total summary board */}
            <div className="border border-[#E2D4C5]/30 rounded-2xl p-6 bg-[#FAF7F2]/50 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
              
              <div className="space-y-1">
                <button
                  onClick={clearCart}
                  className="text-xs text-red-600 hover:underline font-semibold"
                >
                  Clear Entire Shopping Bag
                </button>
                <div className="text-xs text-earth/70 pt-2 flex flex-col gap-1">
                  <span>Shipping: ₹150 Flat rate</span>
                  <span>Estimated Tax: Included in checkout</span>
                </div>
              </div>

              <div className="text-right w-full md:w-auto space-y-4">
                <div className="flex justify-between md:justify-end gap-8 items-center border-b border-[#E2D4C5] pb-2">
                  <span className="text-sm font-semibold text-earth">Subtotal</span>
                  <span className="font-serif text-2xl font-bold text-primary-dark">₹{cartTotal}</span>
                </div>

                <div className="flex flex-wrap gap-3 w-full justify-end">
                  <button
                    onClick={() => navigateTo('shop')}
                    className="rounded-full border border-earth/25 bg-white text-earth px-6 py-3 text-xs font-bold transition flex items-center space-x-1"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Continue Shopping</span>
                  </button>
                  
                  <button
                    onClick={() => navigateTo('checkout')}
                    className="rounded-full bg-primary hover:bg-primary-dark text-white px-8 py-3 text-xs font-bold transition flex items-center space-x-1.5 shadow"
                  >
                    <span>Checkout Now</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
};
