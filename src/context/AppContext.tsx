import React, { createContext, useContext, useState, useEffect } from 'react';
import { localDb } from '../db/localDb';
import type { Product, Category, User, CartItem, Order, CustomRequest } from '../db/localDb';

interface AppContextType {
  currentUser: User | null;
  activePage: string;
  activeProductId: string | null;
  products: Product[];
  categories: Category[];
  orders: Order[];
  customRequests: CustomRequest[];
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  login: (email: string, password: string) => { success: boolean; error?: string };
  logout: () => void;
  navigateTo: (page: string, productId?: string | null) => void;
  addToCart: (product: Product, quantity: number, size: string, fabric: string, customText: string) => void;
  removeFromCart: (cartItemId: string) => void;
  updateCartQty: (cartItemId: string, qty: number) => void;
  clearCart: () => void;
  placeOrder: (shippingAddress: Order['shippingAddress'], paymentMethod: Order['paymentMethod'], guestEmail?: string) => Order | null;
  submitRequest: (requestData: Omit<CustomRequest, 'id' | 'userId' | 'userName' | 'userEmail' | 'status' | 'quoteAmount' | 'createdAt'>, guestName?: string, guestEmail?: string) => void;
  // Admin functions
  updateOrderStatus: (orderId: string, status: Order['status']) => void;
  updateRequestStatus: (requestId: string, status: CustomRequest['status'], quoteAmount: number | null) => void;
  addOrUpdateProduct: (product: Product) => void;
  deleteProduct: (productId: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Initialize DB once
  useEffect(() => {
    localDb.init();
  }, []);

  // Sync state with local DB
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const session = sessionStorage.getItem('sb_session');
    return session ? JSON.parse(session) : null;
  });

  const [activePage, setActivePage] = useState<string>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash.startsWith('product/')) return 'product-detail';
    return hash || 'home';
  });

  const [activeProductId, setActiveProductId] = useState<string | null>(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash.startsWith('product/')) return hash.split('/')[1];
    return null;
  });

  const [products, setProducts] = useState<Product[]>(() => localDb.getProducts());
  const [categories] = useState<Category[]>(() => localDb.getCategories());
  const [orders, setOrders] = useState<Order[]>(() => localDb.getOrders());
  const [customRequests, setCustomRequests] = useState<CustomRequest[]>(() => localDb.getRequests());
  const [cart, setCart] = useState<CartItem[]>(() => {
    const localCart = localStorage.getItem('sb_cart_v2');
    return localCart ? JSON.parse(localCart) : [];
  });

  // Listen to hash change for back/forward navigation support
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      if (hash.startsWith('product/')) {
        const pid = hash.split('/')[1];
        setActivePage('product-detail');
        setActiveProductId(pid);
      } else {
        setActivePage(hash);
        setActiveProductId(null);
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Sync cart to localStorage
  useEffect(() => {
    localStorage.setItem('sb_cart_v2', JSON.stringify(cart));
  }, [cart]);

  // Derived state
  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  // Helper to change pages and update hash
  const navigateTo = (page: string, productId: string | null = null) => {
    if (page === 'product-detail' && productId) {
      window.location.hash = `product/${productId}`;
      setActivePage('product-detail');
      setActiveProductId(productId);
    } else {
      window.location.hash = page;
      setActivePage(page);
      setActiveProductId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Auth Operations
  const login = (email: string, password: string) => {
    const users = localDb.getUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
    if (user && user.role === 'admin') {
      const sessionUser: User = { id: user.id, email: user.email, name: user.name, role: user.role };
      setCurrentUser(sessionUser);
      sessionStorage.setItem('sb_session', JSON.stringify(sessionUser));
      return { success: true };
    }
    return { success: false, error: 'Access denied. Authorized administrators only.' };
  };

  const logout = () => {
    setCurrentUser(null);
    sessionStorage.removeItem('sb_session');
    navigateTo('home');
  };

  // Cart Operations
  const addToCart = (product: Product, quantity: number, size: string, fabric: string, customText: string) => {
    // Generate unique ID based on options
    const cartItemId = `${product.id}-${size}-${fabric}-${customText}`;
    setCart(prevCart => {
      const existingIdx = prevCart.findIndex(item => item.id === cartItemId);
      if (existingIdx >= 0) {
        const updated = [...prevCart];
        updated[existingIdx].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { id: cartItemId, product, quantity, selectedSize: size, selectedFabric: fabric, customText }];
      }
    });
  };

  const removeFromCart = (cartItemId: string) => {
    setCart(prevCart => prevCart.filter(item => item.id !== cartItemId));
  };

  const updateCartQty = (cartItemId: string, qty: number) => {
    if (qty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart(prevCart => prevCart.map(item => item.id === cartItemId ? { ...item, quantity: qty } : item));
  };

  const clearCart = () => {
    setCart([]);
  };

  // Order Operations
  const placeOrder = (
    shippingAddress: Order['shippingAddress'],
    paymentMethod: Order['paymentMethod'],
    guestEmail?: string
  ) => {
    const userId = currentUser ? currentUser.id : 'guest-' + Math.random().toString(36).substr(2, 9);
    const userName = currentUser ? currentUser.name : shippingAddress.fullName;
    const userEmail = currentUser ? currentUser.email : (guestEmail || 'guest@example.com');
    const newOrder: Order = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      userId,
      userName,
      userEmail,
      items: [...cart],
      subtotal: cartTotal,
      shipping: 150,
      total: cartTotal + 150,
      shippingAddress,
      paymentMethod,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    localDb.saveOrder(newOrder);
    setOrders(localDb.getOrders());
    clearCart();
    return newOrder;
  };

  // Custom Request Operations
  const submitRequest = (
    requestData: Omit<CustomRequest, 'id' | 'userId' | 'userName' | 'userEmail' | 'status' | 'quoteAmount' | 'createdAt'>,
    guestName?: string,
    guestEmail?: string
  ) => {
    const userId = currentUser ? currentUser.id : 'guest-' + Math.random().toString(36).substr(2, 9);
    const userName = currentUser ? currentUser.name : (guestName || 'Guest Client');
    const userEmail = currentUser ? currentUser.email : (guestEmail || 'guest@example.com');
    const newRequest: CustomRequest = {
      ...requestData,
      id: 'REQ-' + Math.floor(1000 + Math.random() * 9000),
      userId,
      userName,
      userEmail,
      status: 'pending',
      quoteAmount: null,
      createdAt: new Date().toISOString()
    };
    localDb.saveRequest(newRequest);
    setCustomRequests(localDb.getRequests());
  };

  // Admin Actions
  const updateOrderStatus = (orderId: string, status: Order['status']) => {
    const list = localDb.getOrders();
    const order = list.find(o => o.id === orderId);
    if (order) {
      order.status = status;
      localDb.saveOrder(order);
      setOrders(localDb.getOrders());
    }
  };

  const updateRequestStatus = (requestId: string, status: CustomRequest['status'], quoteAmount: number | null) => {
    const list = localDb.getRequests();
    const req = list.find(r => r.id === requestId);
    if (req) {
      req.status = status;
      if (quoteAmount !== null) {
        req.quoteAmount = quoteAmount;
      }
      localDb.saveRequest(req);
      setCustomRequests(localDb.getRequests());
    }
  };

  const addOrUpdateProduct = (product: Product) => {
    localDb.saveProduct(product);
    setProducts(localDb.getProducts());
  };

  const deleteProduct = (productId: string) => {
    localDb.deleteProduct(productId);
    setProducts(localDb.getProducts());
  };

  return (
    <AppContext.Provider
      value={{
        currentUser,
        activePage,
        activeProductId,
        products,
        categories,
        orders,
        customRequests,
        cart,
        cartCount,
        cartTotal,
        login,
        logout,
        navigateTo,
        addToCart,
        removeFromCart,
        updateCartQty,
        clearCart,
        placeOrder,
        submitRequest,
        updateOrderStatus,
        updateRequestStatus,
        addOrUpdateProduct,
        deleteProduct
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
