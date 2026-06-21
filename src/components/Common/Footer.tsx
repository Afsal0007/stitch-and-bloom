import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Flower, Mail, Globe, Send, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const { navigateTo } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  return (
    <footer className="border-t border-[#E2D4C5]/60 bg-[#FAF7F2] text-earth">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          
          {/* Logo & Description */}
          <div className="space-y-4 col-span-1 md:col-span-2">
            <div 
              onClick={() => navigateTo('home')} 
              className="flex cursor-pointer items-center space-x-2 text-primary font-serif text-2xl font-semibold tracking-wide"
            >
              <Flower className="h-6 w-6 stroke-[1.8]" />
              <span>Stitch & Bloom</span>
            </div>
            <p className="text-sm text-earth/80 max-w-sm leading-relaxed">
              Premium, hand-crafted embroidery hoops built to bring warmth, color, and natural botanical beauty into your home. Each stitch is crafted with care in our local studio.
            </p>
            <div className="flex space-x-4 pt-2">
              <a href="#" className="text-earth/60 hover:text-primary transition-colors">
                <Globe className="h-5 w-5" />
              </a>
              <a href="#" className="text-earth/60 hover:text-primary transition-colors">
                <Mail className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xs font-semibold text-earth-dark uppercase tracking-wider font-sans">
              Shop Collections
            </h3>
            <ul className="mt-4 space-y-2">
              <li>
                <button onClick={() => navigateTo('shop')} className="text-sm text-earth/85 hover:text-primary transition-colors">
                  All Embroidery Hoops
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('custom-request')} className="text-sm text-earth/85 hover:text-primary transition-colors">
                  Custom Orders
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('profile')} className="text-sm text-earth/85 hover:text-primary transition-colors">
                  Track My Order
                </button>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xs font-semibold text-earth-dark uppercase tracking-wider font-sans">
              Join Our Stitch Circle
            </h3>
            <p className="mt-4 text-xs text-earth/80 leading-relaxed">
              Subscribe to get styling inspiration, custom request openings, and exclusive botanical templates.
            </p>
            <form onSubmit={handleSubmit} className="mt-4 flex flex-col sm:flex-row gap-2">
              <div className="relative flex-grow">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  required
                  className="w-full rounded-full border border-[#E2D4C5] bg-[#FAF7F2] px-4 py-2 text-sm text-earth-dark placeholder-earth/50 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary transition-all duration-300"
                />
              </div>
              <button
                type="submit"
                className="flex items-center justify-center rounded-full bg-primary hover:bg-primary-dark px-4 py-2 text-white transition-colors duration-300"
              >
                {subscribed ? (
                  <span className="text-xs font-medium">Joined!</span>
                ) : (
                  <Send className="h-4 w-4" />
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-[#E2D4C5]/40 pt-8 flex flex-col sm:flex-row justify-between items-center text-xs text-earth/65">
          <p>&copy; {new Date().getFullYear()} Stitch & Bloom. All rights reserved.</p>
          <p className="flex items-center mt-2 sm:mt-0">
            Made with <Heart className="h-3 w-3 mx-1 text-red-500 fill-red-500" /> for handmade embroidery.
          </p>
        </div>
      </div>
    </footer>
  );
};
