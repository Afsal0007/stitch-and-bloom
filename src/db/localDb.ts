// High-Fidelity Local Database utilizing localStorage

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  images: string[];
  category: string;
  stock: number;
  featured: boolean;
  rating: number;
  reviewsCount: number;
  sizes: string[];
  fabrics: string[];
}

export interface Category {
  id: string;
  name: string;
  description: string;
  image: string;
}

export interface User {
  id: string;
  email: string;
  password?: string;
  name: string;
  role: 'customer' | 'admin';
}

export interface CartItem {
  id: string; // unique item id including options
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedFabric: string;
  customText: string;
}

export interface Order {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  shippingAddress: {
    fullName: string;
    addressLine: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    phone: string;
  };
  paymentMethod: {
    cardType: string;
    lastFour: string;
  };
  status: 'pending' | 'processing' | 'shipped' | 'delivered';
  createdAt: string;
}

export interface CustomRequest {
  id: string;
  userId: string;
  userName: string;
  userEmail: string;
  category: string;
  size: string;
  fabric: string;
  woodColor: string;
  customText: string;
  textStyle: string;
  textColor: string;
  accents: string[];
  description: string;
  budget: number;
  status: 'pending' | 'quote_sent' | 'approved' | 'in_progress' | 'completed';
  quoteAmount: number | null;
  createdAt: string;
}

// Initial Seed Data (Etsy-style Indian Premium Handmade Embroidery Store)
// Initial Seed Data (Etsy-style Indian Premium Handmade Embroidery Store)
const INITIAL_CATEGORIES: Category[] = [
  {
    id: 'floral-embroidery',
    name: 'Floral Embroidery',
    description: 'Delicately hand-stitched floral bouquets, wildflowers, and lavender sprigs.',
    image: '/images/uploaded_floral.jpg'
  },
  {
    id: 'personalized-name',
    name: 'Personalized Name Hoops',
    description: 'Custom monogram initials, baby name hoops, and home blessings.',
    image: '/images/uploaded_name_aarohi.jpg'
  },
  {
    id: 'wedding-embroidery',
    name: 'Wedding Embroidery',
    description: 'Cherished keepsake hoops celebrating couples, anniversaries, and custom floral dates.',
    image: '/images/uploaded_wedding.jpg'
  },
  {
    id: 'home-decor',
    name: 'Home Decor Embroidery',
    description: 'Warm blessings, welcome signs, and botanical frames to bring hand-stitched elegance to your walls.',
    image: '/images/hoop_4.jpg'
  },
  {
    id: 'couple-portrait',
    name: 'Couple Portrait Embroidery',
    description: 'Elegant stitched outlines of couples, customizable text, and flower bouquet details.',
    image: '/images/uploaded_couple.jpg'
  },
  {
    id: 'custom-orders',
    name: 'Custom Orders',
    description: 'Design your own custom hoop request using our interactive preview canvas simulator.',
    image: '/images/uploaded_name_ridhima.jpg'
  }
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'prod-1',
    name: 'Wildflower Meadow Hoop',
    description: 'A vibrant collection of daisy, lavender, and poppy embroidery stitches on warm organic linen. Perfect for bringing a touch of botanical elegance to your walls. Stitched by hand with premium Indian cotton threads.',
    price: 1299,
    images: ['/images/uploaded_floral.jpg'],
    category: 'floral-embroidery',
    stock: 5,
    featured: true,
    rating: 4.8,
    reviewsCount: 12,
    sizes: ['6"', '8"', '10"'],
    fabrics: ['Natural Linen', 'Warm Cotton', 'Navy Canvas']
  },
  {
    id: 'prod-2',
    name: 'Heart Floral Wreath',
    description: 'A heart-shaped wreath containing layered blossom petals and olive leaves. Ideal gift for weddings, anniversaries, or housewarmings.',
    price: 2499,
    images: ['/images/uploaded_wedding.jpg'],
    category: 'wedding-embroidery',
    stock: 4,
    featured: true,
    rating: 4.9,
    reviewsCount: 18,
    sizes: ['8"', '10"'],
    fabrics: ['Warm Cotton', 'Natural Linen']
  },
  {
    id: 'prod-3',
    name: 'Lavender Bouquet Sprigs',
    description: 'Minimalist double-hoop arrangement of purple lavender sprigs tied with a tiny rustic jute rope bow. Delicate French knot textures on soft cream cotton.',
    price: 799,
    images: ['/images/hoop_3.jpg'],
    category: 'floral-embroidery',
    stock: 8,
    featured: false,
    rating: 4.7,
    reviewsCount: 9,
    sizes: ['6"', '8"'],
    fabrics: ['Warm Cotton', 'Natural Linen']
  },
  {
    id: 'prod-4',
    name: 'Home Sweet Home Leafy Hoop',
    description: 'A classic typography hoop featuring hand-lettered "home sweet home" inside a dense olive leaf wreath. Brought to life with green satin stitches.',
    price: 1499,
    images: ['/images/hoop_4.jpg'],
    category: 'home-decor',
    stock: 6,
    featured: true,
    rating: 5.0,
    reviewsCount: 15,
    sizes: ['8"', '10"'],
    fabrics: ['Natural Linen', 'Warm Cotton']
  },
  {
    id: 'prod-5',
    name: 'Eternal Love Wedding Outline',
    description: 'A customizable minimal wedding silhouette of a bride and groom, sitting above a rich bed of pink, red, and cream roses. Ideal wedding or anniversary gift.',
    price: 2499,
    images: ['/images/uploaded_couple.jpg'],
    category: 'couple-portrait',
    stock: 3,
    featured: true,
    rating: 4.9,
    reviewsCount: 22,
    sizes: ['8"', '10"'],
    fabrics: ['Warm Cotton', 'Natural Linen']
  },
  {
    id: 'prod-6',
    name: 'Monogram Floral Initial (Letter A)',
    description: 'A beautiful monogram letter "A" decorated with an elegant pastel floral spray. (Custom letters available upon request).',
    price: 1299,
    images: ['/images/uploaded_name_aarohi.jpg'],
    category: 'personalized-name',
    stock: 12,
    featured: false,
    rating: 4.6,
    reviewsCount: 14,
    sizes: ['6"', '8"', '10"'],
    fabrics: ['Natural Linen', 'Warm Cotton']
  },
  {
    id: 'prod-7',
    name: 'Stitched Dog Pet Portrait',
    description: 'A lifelike pet portrait of a smiling Golden Retriever. Each stitch captures the soft texture of fur, surrounded by leaf details and small flowers.',
    price: 3999,
    images: ['/images/hoop_7.jpg'],
    category: 'home-decor',
    stock: 2,
    featured: true,
    rating: 5.0,
    reviewsCount: 25,
    sizes: ['8"', '10"'],
    fabrics: ['Natural Linen', 'Warm Cotton']
  },
  {
    id: 'prod-8',
    name: 'Custom Baby Name Aarav Hoop',
    description: 'An elegant name hoop featuring "Aarav" with a birthdate "12.05.2023" underneath a stitched royal crown and olive branches.',
    price: 1499,
    images: ['/images/hoop_8.jpg'],
    category: 'personalized-name',
    stock: 5,
    featured: false,
    rating: 4.8,
    reviewsCount: 7,
    sizes: ['8"', '10"'],
    fabrics: ['Warm Cotton', 'Natural Linen']
  },
  {
    id: 'prod-9',
    name: 'Be You Inspirational Ring',
    description: 'A motivational "Be You" hoop stitched in clean typography, circled by a colorful pastel daisy wreath.',
    price: 1299,
    images: ['/images/hoop_9.jpg'],
    category: 'home-decor',
    stock: 7,
    featured: false,
    rating: 4.8,
    reviewsCount: 6,
    sizes: ['6"', '8"'],
    fabrics: ['Warm Cotton', 'Natural Linen']
  },
  {
    id: 'prod-10',
    name: 'Daisy Wildflower Cluster',
    description: 'A detailed bouquet of asters, golden daisies, and purple clover leaves stitched onto thick linen.',
    price: 799,
    images: ['/images/hoop_10.jpg'],
    category: 'floral-embroidery',
    stock: 10,
    featured: false,
    rating: 4.7,
    reviewsCount: 8,
    sizes: ['6"', '8"', '10"'],
    fabrics: ['Natural Linen', 'Warm Cotton']
  },
  {
    id: 'prod-11',
    name: 'Ridhima Personalized Name Hoop',
    description: 'An elegant custom initial hoop with R and name Ridhima hand-stitched inside a thick, beautiful floral border of roses and leaves.',
    price: 2499,
    images: ['/images/uploaded_name_ridhima.jpg'],
    category: 'personalized-name',
    stock: 4,
    featured: true,
    rating: 4.9,
    reviewsCount: 19,
    sizes: ['8"', '10"'],
    fabrics: ['Natural Linen', 'Warm Cotton']
  },
  {
    id: 'prod-12',
    name: 'Blush Peony Twine Bouquet',
    description: 'High-density premium satin stitches depicting a peony and rose bouquet wrapped in a rustic rope tie.',
    price: 1499,
    images: ['/images/hoop_12.jpg'],
    category: 'floral-embroidery',
    stock: 6,
    featured: true,
    rating: 4.9,
    reviewsCount: 11,
    sizes: ['8"', '10"'],
    fabrics: ['Natural Linen', 'Warm Cotton']
  }
];

const INITIAL_USERS: User[] = [
  {
    id: 'usr-1',
    email: 'admin@stitchandbloom.com',
    password: 'admin123',
    name: 'Admin Bloom',
    role: 'admin'
  }
];

const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9843',
    userId: 'guest-usr-2',
    userName: 'Jane Doe',
    userEmail: 'hello@customer.com',
    items: [
      {
        id: 'prod-1-8"-Natural Linen-',
        product: INITIAL_PRODUCTS[0],
        quantity: 1,
        selectedSize: '8"',
        selectedFabric: 'Natural Linen',
        customText: ''
      },
      {
        id: 'prod-3-6"-Warm Cotton-',
        product: INITIAL_PRODUCTS[2],
        quantity: 2,
        selectedSize: '6"',
        selectedFabric: 'Warm Cotton',
        customText: ''
      }
    ],
    subtotal: 2897,
    shipping: 150,
    total: 3047,
    shippingAddress: {
      fullName: 'Jane Doe',
      addressLine: 'Block 4, Lodhi Colony',
      city: 'New Delhi',
      state: 'Delhi',
      zipCode: '110003',
      country: 'India',
      phone: '9810055566'
    },
    paymentMethod: {
      cardType: 'Visa',
      lastFour: '4242'
    },
    status: 'delivered',
    createdAt: '2026-06-15T10:30:00.000Z'
  },
  {
    id: 'ORD-4321',
    userId: 'guest-usr-2',
    userName: 'Jane Doe',
    userEmail: 'hello@customer.com',
    items: [
      {
        id: 'prod-7-10"-Natural Linen-',
        product: INITIAL_PRODUCTS[6],
        quantity: 1,
        selectedSize: '10"',
        selectedFabric: 'Natural Linen',
        customText: ''
      }
    ],
    subtotal: 3999,
    shipping: 150,
    total: 4149,
    shippingAddress: {
      fullName: 'Jane Doe',
      addressLine: 'Block 4, Lodhi Colony',
      city: 'New Delhi',
      state: 'Delhi',
      zipCode: '110003',
      country: 'India',
      phone: '9810055566'
    },
    paymentMethod: {
      cardType: 'Mastercard',
      lastFour: '8812'
    },
    status: 'processing',
    createdAt: '2026-06-20T14:45:00.000Z'
  }
];

const INITIAL_REQUESTS: CustomRequest[] = [
  {
    id: 'REQ-7261',
    userId: 'guest-usr-2',
    userName: 'Jane Doe',
    userEmail: 'hello@customer.com',
    category: 'personalized-name',
    size: '8"',
    fabric: 'Warm Cotton',
    woodColor: 'Bamboo Wood',
    customText: 'Love Grows Here',
    textStyle: 'cursive',
    textColor: '#637351',
    accents: ['floral-wreath'],
    description: 'I would like a cute hoop with "Love Grows Here" in goldish brown, surrounded by sage green eucalyptus leaves and tiny white flowers. It is for a housewarming gift!',
    budget: 1800,
    status: 'quote_sent',
    quoteAmount: 1650,
    createdAt: '2026-06-19T09:15:00.000Z'
  }
];

// DB Helper Keys
const KEYS = {
  CATEGORIES: 'sb_categories_v3',
  PRODUCTS: 'sb_products_v3',
  USERS: 'sb_users_v3',
  ORDERS: 'sb_orders_v3',
  REQUESTS: 'sb_requests_v3'
};

// Storage Utilities
function get<T>(key: string, fallback: T): T {
  const data = localStorage.getItem(key);
  if (!data) {
    localStorage.setItem(key, JSON.stringify(fallback));
    return fallback;
  }
  try {
    return JSON.parse(data) as T;
  } catch {
    return fallback;
  }
}

function set<T>(key: string, val: T): void {
  localStorage.setItem(key, JSON.stringify(val));
}

// Database Engine
export const localDb = {
  // Initialize Database
  init() {
    get(KEYS.CATEGORIES, INITIAL_CATEGORIES);
    get(KEYS.PRODUCTS, INITIAL_PRODUCTS);
    get(KEYS.USERS, INITIAL_USERS);
    get(KEYS.ORDERS, INITIAL_ORDERS);
    get(KEYS.REQUESTS, INITIAL_REQUESTS);
  },

  // Categories
  getCategories(): Category[] {
    return get(KEYS.CATEGORIES, INITIAL_CATEGORIES);
  },

  // Products
  getProducts(): Product[] {
    return get(KEYS.PRODUCTS, INITIAL_PRODUCTS);
  },
  getProductById(id: string): Product | undefined {
    return this.getProducts().find(p => p.id === id);
  },
  saveProduct(product: Product): void {
    const list = this.getProducts();
    const idx = list.findIndex(p => p.id === product.id);
    if (idx >= 0) {
      list[idx] = product;
    } else {
      list.push(product);
    }
    set(KEYS.PRODUCTS, list);
  },
  deleteProduct(id: string): void {
    const list = this.getProducts().filter(p => p.id !== id);
    set(KEYS.PRODUCTS, list);
  },

  // Users
  getUsers(): User[] {
    return get(KEYS.USERS, INITIAL_USERS);
  },
  saveUser(user: User): void {
    const list = this.getUsers();
    const idx = list.findIndex(u => u.id === user.id || u.email.toLowerCase() === user.email.toLowerCase());
    if (idx >= 0) {
      list[idx] = { ...list[idx], ...user };
    } else {
      list.push(user);
    }
    set(KEYS.USERS, list);
  },

  // Orders
  getOrders(): Order[] {
    return get(KEYS.ORDERS, INITIAL_ORDERS);
  },
  saveOrder(order: Order): void {
    const list = this.getOrders();
    const idx = list.findIndex(o => o.id === order.id);
    if (idx >= 0) {
      list[idx] = order;
    } else {
      list.push(order);
    }
    set(KEYS.ORDERS, list);
  },

  // Custom Requests
  getRequests(): CustomRequest[] {
    return get(KEYS.REQUESTS, INITIAL_REQUESTS);
  },
  saveRequest(req: CustomRequest): void {
    const list = this.getRequests();
    const idx = list.findIndex(r => r.id === req.id);
    if (idx >= 0) {
      list[idx] = req;
    } else {
      list.push(req);
    }
    set(KEYS.REQUESTS, list);
  }
};
