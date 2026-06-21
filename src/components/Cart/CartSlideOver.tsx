import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';

interface CartSlideOverProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CartSlideOver: React.FC<CartSlideOverProps> = ({ isOpen, onClose }) => {
  const { cart, cartTotal, updateCartQty, removeFromCart, navigateTo } = useApp();

  if (!isOpen) return null;

  const handleCheckoutClick = () => {
    onClose();
    navigateTo('checkout');
  };

  const handleCartClick = () => {
    onClose();
    navigateTo('cart');
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden font-sans">
      <div className="absolute inset-0 overflow-hidden">
        {/* Dark overlay backdrop */}
        <div 
          onClick={onClose}
          className="absolute inset-0 bg-earth-dark/40 backdrop-blur-sm transition-opacity duration-500" 
        />

        <div className="pointer-events-none fixed inset-y-0 right-0 flex max-w-full pl-10">
          {/* Panel */}
          <div className="pointer-events-auto w-screen max-w-md transform bg-[#FAF7F2] shadow-2xl transition-all duration-500 ease-in-out">
            <div className="flex h-full flex-col overflow-y-scroll">
              
              {/* Header */}
              <div className="flex items-center justify-between border-b border-[#E2D4C5]/50 px-4 py-6 sm:px-6">
                <h2 className="font-serif text-lg font-medium text-earth-dark flex items-center gap-2">
                  <ShoppingBag className="h-5 w-5 text-primary" />
                  Your Shopping Cart
                </h2>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-md text-earth/60 hover:text-earth-dark focus:outline-none"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto py-6 px-4 sm:px-6">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center space-y-4 text-center">
                    <div className="rounded-full bg-accent px-6 py-6 text-earth/40">
                      <ShoppingBag className="h-12 w-12" />
                    </div>
                    <p className="text-base text-earth font-medium">Your cart is empty</p>
                    <p className="text-xs text-earth/60 max-w-xs">
                      Explore our beautiful, handmade embroidery hoops and find something special to brighten your walls.
                    </p>
                    <button
                      onClick={() => { onClose(); navigateTo('shop'); }}
                      className="mt-2 rounded-full bg-primary hover:bg-primary-dark px-6 py-2.5 text-sm font-semibold tracking-wider text-white shadow-sm transition-all"
                    >
                      Start Shopping
                    </button>
                  </div>
                ) : (
                  <ul role="list" className="-my-6 divide-y divide-[#E2D4C5]/30">
                    {cart.map((item) => (
                      <li key={item.id} className="flex py-6">
                        {/* Image */}
                        <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-lg border border-[#E2D4C5]/40 bg-accent flex items-center justify-center">
                          {item.product.images[0] ? (
                            <img
                              src={item.product.images[0]}
                              alt={item.product.name}
                              className="h-full w-full object-cover object-center"
                            />
                          ) : (
                            <span className="text-[9px] text-earth/50 text-center font-bold px-1">Image Coming Soon</span>
                          )}
                        </div>

                        {/* Details */}
                        <div className="ml-4 flex flex-1 flex-col">
                          <div>
                            <div className="flex justify-between text-sm font-medium text-earth-dark">
                              <h3 className="font-serif text-base">{item.product.name}</h3>
                              <p className="ml-4 font-semibold text-primary-dark">₹{item.product.price * item.quantity}</p>
                            </div>
                            <p className="mt-1 text-xs text-earth/70">
                              {item.selectedSize} / {item.selectedFabric}
                            </p>
                            {item.customText && (
                              <p className="mt-1 text-xs px-2 py-0.5 rounded bg-accent/60 text-earth font-mono inline-block">
                                text: "{item.customText}"
                              </p>
                            )}
                          </div>

                          {/* Controls */}
                          <div className="flex flex-1 items-end justify-between text-sm">
                            <div className="flex items-center space-x-2 border border-[#E2D4C5]/80 rounded-full px-2 py-1 bg-white">
                              <button
                                onClick={() => updateCartQty(item.id, item.quantity - 1)}
                                className="text-earth/60 hover:text-earth-dark"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="text-xs font-semibold px-1 text-earth-dark">{item.quantity}</span>
                              <button
                                onClick={() => updateCartQty(item.id, item.quantity + 1)}
                                className="text-earth/60 hover:text-earth-dark"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeFromCart(item.id)}
                              className="font-medium text-red-500 hover:text-red-700 flex items-center space-x-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Summary and Buttons */}
              {cart.length > 0 && (
                <div className="border-t border-[#E2D4C5]/50 px-4 py-6 sm:px-6 bg-[#FAF7F2]">
                  <div className="flex justify-between text-base font-semibold text-earth-dark">
                    <p>Subtotal</p>
                    <p className="text-primary-dark font-serif text-lg">₹{cartTotal}</p>
                  </div>
                  <p className="mt-0.5 text-xs text-earth/75">
                    Shipping and taxes calculated at checkout.
                  </p>
                  
                  <div className="mt-6 space-y-3">
                    <button
                      onClick={handleCheckoutClick}
                      className="flex w-full items-center justify-center rounded-full bg-primary hover:bg-primary-dark px-6 py-3.5 text-sm font-semibold tracking-wider text-white shadow-md transition-all hover:translate-y-[-1px]"
                    >
                      Proceed to Checkout
                    </button>
                    <button
                      onClick={handleCartClick}
                      className="flex w-full items-center justify-center rounded-full border border-earth/30 hover:border-earth bg-white px-6 py-3 text-sm font-semibold tracking-wider text-earth transition-all"
                    >
                      View Detailed Cart
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
