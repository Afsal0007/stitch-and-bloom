import { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Common/Navbar';
import { Footer } from './components/Common/Footer';
import { CartSlideOver } from './components/Cart/CartSlideOver';

// Pages
import { Home } from './pages/Home';
import { Shop } from './pages/Shop';
import { ProductDetail } from './pages/ProductDetail';
import { CustomRequest } from './pages/CustomRequest';
import { CartPage } from './pages/CartPage';
import { Checkout } from './pages/Checkout';
import { Profile } from './pages/Profile';
import { AdminDashboard } from './pages/AdminDashboard';

import './App.css';

function MainAppContent() {
  const { activePage, activeProductId } = useApp();
  const [cartOpen, setCartOpen] = useState(false);

  // Simple routing switcher
  const renderPage = () => {
    switch (activePage) {
      case 'shop':
        return <Shop />;
      case 'product-detail':
        return <ProductDetail key={activeProductId || 'detail'} />;
      case 'custom-request':
        return <CustomRequest />;
      case 'cart':
        return <CartPage />;
      case 'checkout':
        return <Checkout />;
      case 'profile':
        return <Profile />;
      case 'admin':
        return <AdminDashboard />;
      case 'home':
      default:
        return <Home />;
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#FFFDF9] text-earth">
      {/* Navigation */}
      <Navbar onCartToggle={() => setCartOpen(true)} />

      {/* Main Page Area */}
      <main className="flex-grow">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Slide-over cart panel */}
      <CartSlideOver isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}

export default App;
