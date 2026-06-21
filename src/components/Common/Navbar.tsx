import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { ShoppingBag, User, LogOut, Shield, Menu, X, Flower } from 'lucide-react';

interface NavbarProps {
  onCartToggle: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onCartToggle }) => {
  const { currentUser, activePage, navigateTo, logout, cartCount } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Home', page: 'home' },
    { label: 'Shop', page: 'shop' },
    { label: 'Custom Requests', page: 'custom-request' },
  ];

  const handleLinkClick = (page: string) => {
    navigateTo(page);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E2D4C5]/40 bg-[#FAF7F2]/80 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        
        {/* Logo */}
        <div 
          onClick={() => handleLinkClick('home')} 
          className="flex cursor-pointer items-center space-x-2 text-primary hover:text-primary-dark transition-colors duration-300"
        >
          <Flower className="h-7 w-7 stroke-[1.8] animate-pulse" />
          <span className="font-serif text-2xl font-semibold tracking-wide">Stitch & Bloom</span>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex space-x-8">
          {navLinks.map((link) => {
            const isActive = activePage === link.page;
            return (
              <button
                key={link.page}
                onClick={() => handleLinkClick(link.page)}
                className={`relative py-2 font-sans text-sm font-medium tracking-wider uppercase transition-colors duration-300 ${
                  isActive ? 'text-primary-dark' : 'text-earth hover:text-primary'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 h-[2px] w-full bg-primary animate-fade-in" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Icons */}
        <div className="hidden md:flex items-center space-x-6">
          {currentUser ? (
            <div className="flex items-center space-x-4">
              <button
                onClick={() => handleLinkClick('admin')}
                className={`flex items-center space-x-1 text-sm font-semibold px-3 py-1.5 rounded-full border border-primary/20 bg-primary/10 text-primary-dark hover:bg-primary/20 transition-all ${
                  activePage === 'admin' ? 'ring-2 ring-primary/40' : ''
                }`}
              >
                <Shield className="h-4 w-4" />
                <span>Admin Dashboard</span>
              </button>
              <button
                onClick={logout}
                title="Log out"
                className="text-earth hover:text-red-600 transition-colors duration-300"
              >
                <LogOut className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleLinkClick('profile')}
              className="flex items-center space-x-1 text-sm text-earth hover:text-primary transition-colors duration-300 font-semibold"
            >
              <User className="h-5 w-5" />
              <span>Admin Access</span>
            </button>
          )}

          {/* Cart Icon */}
          <button
            onClick={onCartToggle}
            className="relative p-2 text-earth hover:text-primary transition-colors duration-300"
          >
            <ShoppingBag className="h-6 w-6 stroke-[1.8]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-earth-dark ring-2 ring-[#FAF7F2]">
                {cartCount}
              </span>
            )}
          </button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center space-x-4 md:hidden">
          {/* Cart Icon Mobile */}
          <button
            onClick={onCartToggle}
            className="relative p-2 text-earth hover:text-primary"
          >
            <ShoppingBag className="h-6 w-6 stroke-[1.8]" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-secondary text-[10px] font-bold text-earth-dark ring-2 ring-[#FAF7F2]">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-earth hover:text-primary focus:outline-none"
          >
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E2D4C5]/30 bg-[#FAF7F2] px-4 pt-2 pb-4 space-y-3 animate-slide-down">
          {navLinks.map((link) => (
            <button
              key={link.page}
              onClick={() => handleLinkClick(link.page)}
              className={`block w-full text-left py-2 text-base font-medium tracking-wider uppercase ${
                activePage === link.page ? 'text-primary-dark font-semibold' : 'text-earth'
              }`}
            >
              {link.label}
            </button>
          ))}

          {currentUser ? (
            <>
              <button
                onClick={() => handleLinkClick('admin')}
                className="flex w-full items-center space-x-2 py-2 text-base font-medium text-primary-dark"
              >
                <Shield className="h-5 w-5" />
                <span>Admin Dashboard</span>
              </button>
              <button
                onClick={logout}
                className="flex w-full items-center space-x-2 py-2 text-base font-medium text-red-600"
              >
                <LogOut className="h-5 w-5" />
                <span>Admin Logout</span>
              </button>
            </>
          ) : (
            <button
              onClick={() => handleLinkClick('profile')}
              className="flex w-full items-center space-x-2 py-2 text-base font-medium text-earth"
            >
              <User className="h-5 w-5" />
              <span>Admin Login</span>
            </button>
          )}
        </div>
      )}
    </header>
  );
};
