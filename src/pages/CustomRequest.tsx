import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { InteractiveCanvas } from '../components/CustomHoop/InteractiveCanvas';
import { Palette, Send, ArrowRight, ArrowLeft, CheckCircle2 } from 'lucide-react';

export const CustomRequest: React.FC = () => {
  const { currentUser, submitRequest, navigateTo } = useApp();

  // Form States
  const [step, setStep] = useState<number>(1);
  const [size, setSize] = useState<string>('8"');
  const [fabric, setFabric] = useState<string>('Natural Linen');
  const [woodColor, setWoodColor] = useState<string>('Natural Beechwood');
  const [customText, setCustomText] = useState<string>('');
  const [textStyle, setTextStyle] = useState<string>('cursive');
  const [textColor, setTextColor] = useState<string>('#637351'); // default Sage Dark
  const [accents, setAccents] = useState<string[]>(['floral-wreath']);
  const [description, setDescription] = useState<string>('');
  const [budget, setBudget] = useState<number>(1999);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [guestName, setGuestName] = useState('');
  const [guestEmail, setGuestEmail] = useState('');

  // Styling palette options
  const threadColors = [
    { name: 'Sage Dark', value: '#637351' },
    { name: 'Dusty Peach', value: '#B8907A' },
    { name: 'Warm Teracotta', value: '#A0522D' },
    { name: 'Olive Green', value: '#556B2F' },
    { name: 'Rose Gold', value: '#B76E79' },
    { name: 'Dark Indigo', value: '#1A237E' },
    { name: 'Cream Ivory', value: '#FFF8DC' },
    { name: 'Soft Charcoal', stroke: '#FFF', value: '#2C3E50' },
  ];

  const handleAccentToggle = (val: string) => {
    if (val === 'none') {
      setAccents([]);
      return;
    }
    setAccents(prev => {
      if (prev.includes(val)) {
        return prev.filter(a => a !== val);
      } else {
        // remove simple border if other selected or vice versa
        return [...prev.filter(a => a !== 'none'), val];
      }
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    submitRequest({
      category: 'custom-orders',
      size,
      fabric,
      woodColor,
      customText,
      textStyle,
      textColor,
      accents,
      description: description || `Custom Hoop Design with text "${customText}"`,
      budget
    }, guestName, guestEmail);

    setIsSubmitted(true);
  };

  const nextStep = () => setStep(s => Math.min(3, s + 1));
  const prevStep = () => setStep(s => Math.max(1, s - 1));

  if (isSubmitted) {
    return (
      <div className="bg-[#FFFDF9] font-sans min-h-screen py-16 flex items-center">
        <div className="mx-auto max-w-xl px-4 text-center">
          <div className="flex justify-center mb-6">
            <CheckCircle2 className="h-16 w-16 text-primary stroke-[1.5] animate-bounce" />
          </div>
          <h2 className="font-serif text-3xl font-bold text-earth-dark">Custom Request Submitted!</h2>
          <p className="mt-4 text-sm text-earth/80 leading-relaxed">
            Thank you for sending your custom request. Our design team will review your specs, draft a sketch, and send a custom pricing quote to your dashboard within 24 hours.
          </p>
          <div className="mt-8 space-y-3">
            <button
              onClick={() => navigateTo('home')}
              className="w-full rounded-full bg-primary hover:bg-primary-dark text-white px-6 py-3 text-sm font-semibold tracking-wider transition"
            >
              Back to Home
            </button>
            <button
              onClick={() => {
                setIsSubmitted(false);
                setStep(1);
                setCustomText('');
                setDescription('');
                setAccents(['floral-wreath']);
              }}
              className="w-full rounded-full border border-earth/25 bg-white text-earth hover:bg-[#FAF7F2] px-6 py-3 text-sm font-semibold transition"
            >
              Design Another Hoop
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FFFDF9] font-sans min-h-screen pb-16">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        {/* Page Header */}
        <div className="text-left border-b border-[#E2D4C5]/30 pb-6 mb-8">
          <h1 className="font-serif text-3xl sm:text-4xl font-bold text-earth-dark">Interactive Customizer</h1>
          <p className="mt-2 text-sm text-earth/70">
            Configure your custom handmade embroidery hoop live and send the specification directly to our designers.
          </p>
        </div>

        {/* Outer Split Wrapper */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          
          {/* Left Column: Live Canvas Preview */}
          <div className="lg:col-span-5 sticky top-24">
            <InteractiveCanvas
              size={size}
              fabric={fabric}
              woodColor={woodColor}
              customText={customText}
              textStyle={textStyle}
              textColor={textColor}
              accents={accents}
            />
            <p className="text-[11px] text-earth/50 mt-4 text-center">
              *The preview above is an approximation. Hand embroidery threads have unique organic texture and sheens.
            </p>
          </div>

          {/* Right Column: Steps panel */}
          <div className="lg:col-span-7 border border-[#E2D4C5]/30 bg-white rounded-3xl p-6 sm:p-8 shadow-sm">
            
            {/* Step Indicators */}
            <div className="flex items-center justify-between mb-8 border-b border-[#E2D4C5]/20 pb-4">
              {[
                { number: 1, label: 'Base Hoop' },
                { number: 2, label: 'Embroidery & Text' },
                { number: 3, label: 'Request Details' }
              ].map((s) => (
                <div key={s.number} className="flex items-center space-x-2">
                  <span className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-bold ${
                    step === s.number
                      ? 'bg-primary text-white'
                      : step > s.number
                      ? 'bg-primary/20 text-primary-dark'
                      : 'bg-accent text-earth/60'
                  }`}>
                    {s.number}
                  </span>
                  <span className={`text-xs font-semibold hidden sm:inline ${
                    step === s.number ? 'text-earth-dark' : 'text-earth/60'
                  }`}>
                    {s.label}
                  </span>
                </div>
              ))}
            </div>

            {/* Step Content */}
            <form onSubmit={handleSubmit} className="text-left space-y-6">
              
              {/* STEP 1: Hoop & Fabric config */}
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Size Choice */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-3">
                      Hoop Outer Diameter
                    </label>
                    <div className="grid grid-cols-3 gap-3">
                      {[
                        { size: '6"', desc: 'Mini accent (₹499+)' },
                        { size: '8"', desc: 'Standard display (₹1299+)' },
                        { size: '10"', desc: 'Showcase statement (₹1899+)' }
                      ].map((item) => (
                        <button
                          key={item.size}
                          type="button"
                          onClick={() => setSize(item.size)}
                          className={`flex flex-col items-center justify-center p-4 rounded-xl border text-center transition-all ${
                            size === item.size
                              ? 'border-primary bg-primary/5 text-primary-dark font-semibold ring-1 ring-primary'
                              : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                          }`}
                        >
                          <span className="text-sm">{item.size}</span>
                          <span className="text-[10px] text-earth/60 mt-1">{item.desc}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Canvas Backing */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-3">
                      Embroidery Backing Fabric
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['Natural Linen', 'Warm Cotton', 'Navy Canvas', 'Black Velvet'].map((fab) => (
                        <button
                          key={fab}
                          type="button"
                          onClick={() => setFabric(fab)}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-medium text-center transition-all ${
                            fabric === fab
                              ? 'border-primary bg-primary text-white font-semibold'
                              : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                          }`}
                        >
                          {fab}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Frame Wood */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-3">
                      Polished Beechwood Outer Ring
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Natural Beechwood', 'Dark Walnut', 'Bamboo Wood'].map((wood) => (
                        <button
                          key={wood}
                          type="button"
                          onClick={() => setWoodColor(wood)}
                          className={`py-2.5 px-3 rounded-xl border text-xs font-medium text-center transition-all ${
                            woodColor === wood
                              ? 'border-primary bg-primary text-white font-semibold'
                              : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                          }`}
                        >
                          {wood}
                        </button>
                      ))}
                    </div>
                  </div>

                </div>
              )}

              {/* STEP 2: Lettering & Accents */}
              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Custom Center Text */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-2">
                      Custom Typography Text
                    </label>
                    <input
                      type="text"
                      maxLength={18}
                      value={customText}
                      onChange={(e) => setCustomText(e.target.value)}
                      placeholder="Type letters/numbers/initials..."
                      className="w-full rounded-xl border border-[#E2D4C5] bg-white px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-300"
                    />
                    <p className="text-[10px] text-earth/50 mt-1">Maximum 18 characters. Will be central-aligned inside the hoop.</p>
                  </div>

                  {/* Font Face styles */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-3">
                      Lettering Font Style
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[
                        { id: 'cursive', label: 'Playfair Cursive' },
                        { id: 'serif', label: 'Classic Serif' },
                        { id: 'sans', label: 'Modern Sans' },
                        { id: 'monospace', label: 'Spacer Block' }
                      ].map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setTextStyle(item.id)}
                          className={`py-2.5 px-2 rounded-xl border text-xs font-medium text-center transition-all ${
                            textStyle === item.id
                              ? 'border-primary bg-primary text-white font-semibold'
                              : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Thread Colors Selection */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-3">
                      Thread Color Selection
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {threadColors.map((color) => (
                        <button
                          key={color.name}
                          type="button"
                          onClick={() => setTextColor(color.value)}
                          className={`w-9 h-9 rounded-full border-2 transition-all flex items-center justify-center ${
                            textColor === color.value ? 'border-primary scale-110' : 'border-transparent hover:scale-105'
                          }`}
                          style={{ backgroundColor: color.value }}
                          title={color.name}
                        >
                          {textColor === color.value && (
                            <span 
                              className="text-[10px] font-bold" 
                              style={{ color: color.name.includes('Cream') || color.name.includes('Peach') ? '#000' : '#FFF' }}
                            >
                              ✓
                            </span>
                          )}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Accents Border selections */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-3">
                      Floral or Celestial Accent Framing
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { id: 'floral-wreath', label: 'Floral Wreath' },
                        { id: 'celestial-stars', label: 'Starry Night' },
                        { id: 'simple-border', label: 'Dashed Stitches' }
                      ].map((acc) => {
                        const isSel = accents.includes(acc.id);
                        return (
                          <button
                            key={acc.id}
                            type="button"
                            onClick={() => handleAccentToggle(acc.id)}
                            className={`py-3 px-2 rounded-xl border text-xs font-semibold text-center transition-all ${
                              isSel
                                ? 'border-primary bg-primary/5 text-primary-dark ring-1 ring-primary'
                                : 'border-[#E2D4C5] bg-white text-earth hover:bg-[#FAF7F2]'
                            }`}
                          >
                            {acc.label}
                          </button>
                        );
                      })}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleAccentToggle('none')}
                      className="mt-2 text-xs text-primary hover:text-primary-dark underline font-medium"
                    >
                      Clear Border Accents
                    </button>
                  </div>

                </div>
              )}

              {/* STEP 3: Description, Upload & Submit */}
              {step === 3 && (
                <div className="space-y-6 animate-fade-in">
                  
                  {/* Detailed Description */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-2">
                      Design Notes / Floral instructions
                    </label>
                    <textarea
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="e.g. I would like yellow wildflowers at the bottom of the wreath, with small red berries interspersed. Keep the lettering thread distinct..."
                      required
                      className="w-full rounded-xl border border-[#E2D4C5] bg-white px-4 py-2.5 text-sm text-earth-dark focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-300"
                    />
                  </div>

                  {/* Budget Estimate */}
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <label className="text-xs font-bold text-earth-dark uppercase tracking-wider">
                        My Budget Allocation
                      </label>
                      <span className="text-sm font-semibold text-primary-dark font-mono">₹{budget} max</span>
                    </div>
                    <input
                      type="range"
                      min="499"
                      max="4999"
                      step="100"
                      value={budget}
                      onChange={(e) => setBudget(Number(e.target.value))}
                      className="w-full h-1 bg-[#E2D4C5] rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-[10px] text-earth/50 mt-1 font-mono">
                      <span>₹499</span>
                      <span>₹4999</span>
                    </div>
                  </div>

                  {/* Reference Image upload mock */}
                  <div>
                    <label className="text-xs font-bold text-earth-dark uppercase tracking-wider block mb-2">
                      Upload Reference Sketch/Image (Optional)
                    </label>
                    <div className="border-2 border-dashed border-[#E2D4C5] hover:border-primary rounded-2xl p-6 text-center cursor-pointer transition-all bg-accent/15">
                      <Palette className="h-8 w-8 text-earth/50 mx-auto mb-2" />
                      <span className="text-xs font-semibold text-earth-dark block">Click to select files</span>
                      <span className="text-[10px] text-earth/60 mt-1 block">Supports JPG, PNG, HEIC up to 5MB</span>
                    </div>
                  </div>

                  {/* Guest details form if not logged in */}
                  {!currentUser && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border border-[#E2D4C5]/30 bg-[#FAF7F2]/45 rounded-2xl p-4">
                      <div>
                        <label className="text-xs font-bold text-[#6E6259] uppercase tracking-wider block mb-1">
                          Your Name
                        </label>
                        <input
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="Jane Doe"
                          className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-2 text-xs text-earth-dark focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="text-xs font-bold text-[#6E6259] uppercase tracking-wider block mb-1">
                          Your Email Address
                        </label>
                        <input
                          type="email"
                          required
                          value={guestEmail}
                          onChange={(e) => setGuestEmail(e.target.value)}
                          placeholder="jane@example.com"
                          className="w-full rounded-xl border border-[#E2D4C5] bg-white px-3 py-2 text-xs text-earth-dark focus:outline-none"
                        />
                      </div>
                    </div>
                  )}

                </div>
              )}

              {/* Stepper Navigation Buttons */}
              <div className="flex justify-between items-center pt-6 border-t border-[#E2D4C5]/20 mt-8">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={prevStep}
                    className="rounded-full border border-earth/25 bg-white text-earth px-6 py-2.5 text-xs font-semibold transition flex items-center space-x-1"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back</span>
                  </button>
                ) : (
                  <div />
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={nextStep}
                    className="rounded-full bg-primary hover:bg-primary-dark text-white px-6 py-2.5 text-xs font-semibold transition flex items-center space-x-1"
                  >
                    <span>Next step</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="rounded-full px-8 py-3 text-xs font-semibold tracking-wider transition-all duration-300 flex items-center space-x-2 text-white bg-primary hover:bg-primary-dark shadow-md"
                  >
                    <span>Submit Request Spec</span>
                    <Send className="h-4 w-4" />
                  </button>
                )}
              </div>

            </form>

          </div>

        </div>
      </div>
    </div>
  );
};
