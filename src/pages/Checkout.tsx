import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import type { Order } from '../db/localDb';
import { CreditCard, Truck, CheckCircle2, ChevronRight, Lock } from 'lucide-react';

export const Checkout: React.FC = () => {
  const { cart, cartTotal, currentUser, placeOrder, navigateTo } = useApp();

  // Redirect if empty cart (unless success screen)
  const [successOrder, setSuccessOrder] = useState<Order | null>(null);

  // Stepper state: 1 = Shipping, 2 = Payment
  const [step, setStep] = useState<number>(1);

  // Form States: Shipping
  const [fullName, setFullName] = useState(currentUser?.name || '');
  const [email, setEmail] = useState(currentUser?.email || '');
  const [addressLine, setAddressLine] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('');
  const [zipCode, setZipCode] = useState('');
  const country = 'India';
  const [phone, setPhone] = useState('');

  // Form States: Payment
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Local Form Error States
  const [error, setError] = useState('');

  if (successOrder) {
    return (
      <div className="bg-[#FFFDF9] font-sans min-h-screen py-16 flex items-center">
        <div className="mx-auto max-w-2xl px-4 text-left space-y-6">
          <div className="text-center flex flex-col items-center mb-6">
            <CheckCircle2 className="h-16 w-16 text-primary stroke-[1.5] animate-bounce mb-3" />
            <h2 className="font-serif text-3xl font-bold text-earth-dark">Order Confirmed!</h2>
            <p className="mt-1 text-sm text-earth/80">Order Reference: {successOrder.id}</p>
          </div>

          {/* Receipt Panel */}
          <div className="border border-[#E2D4C5]/30 rounded-2xl bg-white p-6 shadow-sm space-y-4 text-sm">
            <h3 className="font-serif text-lg font-bold border-b border-[#E2D4C5]/20 pb-2 text-earth-dark">Invoice Receipt</h3>
            
            {/* Address */}
            <div>
              <p className="font-semibold text-earth-dark">Shipping Address:</p>
              <p className="text-earth/85 mt-1">
                {successOrder.shippingAddress.fullName}
                <br />
                {successOrder.shippingAddress.addressLine}
                <br />
                {successOrder.shippingAddress.city}, {successOrder.shippingAddress.state} {successOrder.shippingAddress.zipCode}
                <br />
                {successOrder.shippingAddress.country}
              </p>
            </div>

            {/* Items */}
            <div className="border-t border-[#E2D4C5]/20 pt-4">
              <p className="font-semibold text-earth-dark mb-2">Stitched Items:</p>
              <div className="space-y-2">
                {successOrder.items.map((item, idx) => (
                  <div key={idx} className="flex justify-between items-center text-xs">
                    <div>
                      <span className="font-medium text-earth-dark">{item.product.name}</span>
                      <span className="text-earth/60 ml-2">x{item.quantity}</span>
                      <span className="text-[10px] block text-earth/50">
                        {item.selectedSize} / {item.selectedFabric} {item.customText && `("${item.customText}")`}
                      </span>
                    </div>
                    <span className="font-medium font-mono">₹{item.product.price * item.quantity}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Totals */}
            <div className="border-t border-[#E2D4C5]/20 pt-4 text-xs space-y-1">
              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>₹{successOrder.subtotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>₹{successOrder.shipping}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-earth-dark pt-1 border-t border-[#E2D4C5]/10">
                <span>Total Paid:</span>
                <span className="font-serif">₹{successOrder.total}</span>
              </div>
            </div>

            {/* Payment Met */}
            <div className="text-xs text-earth/60 pt-2 flex items-center space-x-1.5">
              <Lock className="h-3.5 w-3.5" />
              <span>Paid via {successOrder.paymentMethod.cardType} ending in {successOrder.paymentMethod.lastFour}</span>
            </div>
          </div>

          <div className="rounded-2xl border border-primary/20 bg-primary/5 p-5 mt-6 text-xs text-earth/80 space-y-2">
            <p className="font-bold text-sm text-primary-dark">Guest Order Confirmation Notice</p>
            <p>Since customer accounts are not required, please make a note of your <strong>Order Reference ID ({successOrder.id})</strong>.</p>
            <p>An email receipt has been sent to <strong>{successOrder.userEmail}</strong>. If you need any updates on the stitching status or delivery of your hoop, please feel free to reach out to us at <strong>support@stitchandbloom.com</strong> with your Order ID.</p>
          </div>

          <div className="flex justify-center pt-2">
            <button
              onClick={() => navigateTo('shop')}
              className="w-48 rounded-full bg-primary hover:bg-primary-dark text-white px-6 py-3 text-sm font-semibold transition text-center shadow-md"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  // If cart is empty, show empty state
  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-20 text-center font-sans">
        <h2 className="font-serif text-2xl font-bold text-earth-dark">Your bag is empty</h2>
        <p className="mt-2 text-sm text-earth/70">Add products to your cart before proceeding to checkout.</p>
        <button
          onClick={() => navigateTo('shop')}
          className="mt-6 rounded-full bg-primary hover:bg-primary-dark text-white px-6 py-2.5 text-sm font-medium transition"
        >
          Browse Shop
        </button>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !email || !addressLine || !city || !state || !zipCode || !phone) {
      setError('Please fill in all shipping fields');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address');
      return;
    }
    setError('');
    setStep(2);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cardName || !cardNumber || !cardExpiry || !cardCvv) {
      setError('Please fill in all credit card payment fields');
      return;
    }
    // simple card validation checks
    if (cardNumber.replace(/\s/g, '').length < 15) {
      setError('Invalid Credit Card Number');
      return;
    }
    if (cardExpiry.length < 5) {
      setError('Invalid expiration date format (MM/YY)');
      return;
    }
    if (cardCvv.length < 3) {
      setError('Invalid CVV');
      return;
    }

    setError('');
    
    // Determine card type mock
    let cardType = 'Visa';
    if (cardNumber.startsWith('5') || cardNumber.startsWith('2')) cardType = 'Mastercard';
    if (cardNumber.startsWith('3')) cardType = 'Amex';

    const lastFour = cardNumber.replace(/\s/g, '').slice(-4);

    const shipAddress = {
      fullName,
      addressLine,
      city,
      state,
      zipCode,
      country,
      phone
    };

    const payMethod = {
      cardType,
      lastFour
    };

    const order = placeOrder(shipAddress, payMethod, email);
    if (order) {
      setSuccessOrder(order);
    }
  };

  // Format Card Number (adds space every 4 digits)
  const formatCardNumberValue = (value: string) => {
    const v = value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    const matches = v.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      return parts.join(' ');
    } else {
      return v;
    }
  };

  const onCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCardNumber(formatCardNumberValue(e.target.value));
  };

  // Format Expiry (adds slash MM/YY)
  const onCardExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\s+/g, '').replace(/[^0-9]/gi, '');
    if (val.length >= 2) {
      val = val.slice(0, 2) + '/' + val.slice(2, 4);
    }
    setCardExpiry(val.slice(0, 5));
  };

  return (
    <div className="bg-[#FFFDF9] font-sans min-h-screen pb-16">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Header crumbs */}
        <div className="flex items-center space-x-2 text-xs font-semibold text-earth/60 mb-6">
          <span onClick={() => navigateTo('cart')} className="cursor-pointer hover:text-primary">Shopping Cart</span>
          <ChevronRight className="h-3 w-3" />
          <span className={step === 1 ? 'text-primary-dark font-bold' : ''}>Shipping Address</span>
          <ChevronRight className="h-3 w-3" />
          <span className={step === 2 ? 'text-primary-dark font-bold' : ''}>Secure Payment</span>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start text-left">
          
          {/* Left panel: checkout form step */}
          <div className="lg:col-span-7">
            
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 p-4 mb-6 text-sm text-red-800 font-medium">
                {error}
              </div>
            )}

            {/* STEP 1 SHIPPING FORM */}
            {step === 1 && (
              <form onSubmit={handleShippingSubmit} className="space-y-6 bg-white border border-[#E2D4C5]/30 rounded-3xl p-6 sm:p-8 shadow-sm">
                <div className="flex items-center space-x-2 border-b border-[#E2D4C5]/20 pb-4 mb-2">
                  <Truck className="h-5 w-5 text-primary" />
                  <h2 className="font-serif text-xl font-bold text-earth-dark">Shipping Address</h2>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-earth block mb-1">Full Name</label>
                      <input
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-earth block mb-1">Email Address</label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="jane@example.com"
                        className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-earth block mb-1">Street Address</label>
                    <input
                      type="text"
                      required
                      value={addressLine}
                      onChange={(e) => setAddressLine(e.target.value)}
                      placeholder="123 Creative Lane, Apt 4"
                      className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-earth block mb-1">City</label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Portland"
                        className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-earth block mb-1">State / Province</label>
                      <input
                        type="text"
                        required
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                        placeholder="OR"
                        className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold text-earth block mb-1">ZIP / Postal Code</label>
                      <input
                        type="text"
                        required
                        value={zipCode}
                        onChange={(e) => setZipCode(e.target.value)}
                        placeholder="97201"
                        className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                      />
                    </div>
                    <div>
                      <label className="text-xs font-semibold text-earth block mb-1">Phone Number</label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="503-555-0199"
                        className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-[#E2D4C5]/20 mt-6 flex justify-end">
                  <button
                    type="submit"
                    className="rounded-full bg-primary hover:bg-primary-dark text-white px-8 py-3 text-xs font-bold tracking-wider transition shadow flex items-center space-x-1"
                  >
                    <span>Proceed to Payment</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </form>
            )}

            {/* STEP 2 SECURE PAYMENT FORM */}
            {step === 2 && (
              <div className="space-y-8">
                
                {/* Visual Premium Credit Card mockup */}
                <div className="relative mx-auto w-full max-w-sm h-48 bg-gradient-to-tr from-earth-dark to-earth/80 rounded-2xl p-6 text-white shadow-xl flex flex-col justify-between overflow-hidden">
                  <div className="absolute top-0 right-0 -mr-6 -mt-6 w-24 h-24 bg-primary/20 rounded-full blur-xl" />
                  <div className="absolute bottom-0 left-0 -ml-6 -mb-6 w-24 h-24 bg-secondary/20 rounded-full blur-xl" />
                  
                  <div className="flex justify-between items-start">
                    <span className="font-serif text-sm italic font-medium">Stitch & Bloom</span>
                    <CreditCard className="h-8 w-8 opacity-70" />
                  </div>
                  
                  {/* Card Number display */}
                  <div className="font-mono text-base tracking-widest text-center py-2">
                    {cardNumber || '•••• •••• •••• ••••'}
                  </div>

                  <div className="flex justify-between text-[10px] uppercase font-mono">
                    <div>
                      <p className="opacity-60 text-[8px]">Cardholder</p>
                      <p className="font-bold tracking-wider truncate max-w-[180px]">{cardName || 'JANE DOE'}</p>
                    </div>
                    <div className="text-right">
                      <p className="opacity-60 text-[8px]">Expires</p>
                      <p className="font-bold">{cardExpiry || 'MM/YY'}</p>
                    </div>
                  </div>
                </div>

                {/* Billing inputs */}
                <form onSubmit={handlePaymentSubmit} className="space-y-6 bg-white border border-[#E2D4C5]/30 rounded-3xl p-6 sm:p-8 shadow-sm">
                  <div className="flex items-center space-x-2 border-b border-[#E2D4C5]/20 pb-4 mb-2">
                    <Lock className="h-4 w-4 text-primary" />
                    <h2 className="font-serif text-xl font-bold text-earth-dark">Secure Card Details</h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="text-xs font-semibold text-earth block mb-1">Name on Credit Card</label>
                      <input
                        type="text"
                        required
                        value={cardName}
                        onChange={(e) => setCardName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold text-earth block mb-1">Card Number</label>
                      <input
                        type="text"
                        required
                        value={cardNumber}
                        onChange={onCardNumberChange}
                        placeholder="4111 2222 3333 4444"
                        maxLength={19}
                        className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold text-earth block mb-1">Expiration Date</label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={onCardExpiryChange}
                          placeholder="MM/YY"
                          maxLength={5}
                          className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-semibold text-earth block mb-1">CVV / CVC</label>
                        <input
                          type="password"
                          required
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value.replace(/[^0-9]/g, ''))}
                          placeholder="•••"
                          maxLength={4}
                          className="w-full rounded-xl border border-[#E2D4C5] px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#E2D4C5]/20 mt-6 flex justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="rounded-full border border-earth/25 bg-white text-earth px-6 py-2.5 text-xs font-semibold transition"
                    >
                      Back to shipping
                    </button>
                    <button
                      type="submit"
                      className="rounded-full bg-primary hover:bg-primary-dark text-white px-8 py-3 text-xs font-bold tracking-wider transition shadow flex items-center space-x-1"
                    >
                      <span>Submit Secure Payment</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

          </div>

          {/* Right panel: Order Summary */}
          <div className="lg:col-span-5 border border-[#E2D4C5]/30 rounded-3xl p-6 bg-[#FAF7F2]/40 space-y-6">
            <h2 className="font-serif text-lg font-bold text-earth-dark border-b border-[#E2D4C5]/20 pb-3">Order Summary</h2>
            
            {/* Items list */}
            <div className="max-h-72 overflow-y-auto space-y-4 pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <div>
                    <p className="font-serif font-bold text-earth-dark">{item.product.name} <span className="font-sans text-xs text-earth/65">x{item.quantity}</span></p>
                    <p className="text-xs text-earth/60">{item.selectedSize} / {item.selectedFabric}</p>
                    {item.customText && (
                      <p className="text-[10px] font-mono text-primary italic">text: "{item.customText}"</p>
                    )}
                  </div>
                  <span className="font-semibold text-primary-dark font-mono">₹{item.product.price * item.quantity}</span>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="border-t border-[#E2D4C5]/25 pt-4 space-y-2 text-xs text-earth">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping fee</span>
                <span>₹150</span>
              </div>
              <div className="flex justify-between text-base font-bold text-earth-dark border-t border-[#E2D4C5]/20 pt-2">
                <span>Grand Total</span>
                <span className="font-serif text-primary-dark text-lg">₹{cartTotal + 150}</span>
              </div>
            </div>

            {/* Trust badge */}
            <div className="rounded-xl border border-primary/20 bg-primary/5 p-4 text-xs text-earth/85 leading-relaxed">
              <p className="font-bold flex items-center space-x-1 text-primary-dark">
                <Lock className="h-3.5 w-3.5" />
                <span>SSL Encrypted Checkout</span>
              </p>
              <p className="mt-1">
                Your transaction details are encrypted. Cards are checked against mockup test credentials securely.
              </p>
            </div>

          </div>

        </div>
      </div>
    </div>
  );
};
