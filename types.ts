
export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  price: string; // Display price
  image: string;
  description: string;
  isTrending?: boolean;
}

export interface OrderDetails {
  orderId: string;
  customerName: string;
  contactNumber: string;
  email: string;
  address: string;
  brandName: string;
  category: string;
  productName: string;
  quantity: number;
  details: string;
  timestamp: string;
  paymentStatus: 'Pending' | 'Paid';
  paymentMode: 'UPI' | 'Cash' | 'Razorpay' | 'PayPal' | 'Online';
  transactionId?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
}

export const BRANDS = ["Astaberry", "Yuthika", "L'Oreal", "Lotus"];

export const PRODUCTS: Product[] = [
  // --- ASTABERRY PRODUCTS (Authorized Distributor) ---
  
  // Facial Kits
  { 
    id: 'a-1', 
    name: 'Wine Facial Kit (Mini)', 
    brand: 'Astaberry', 
    category: 'Facial Kit', 
    price: '₹250', 
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400', 
    description: 'Improves skin elasticity, reduces fine lines, and gives a radiant glow.', 
    isTrending: true 
  },
  { 
    id: 'a-2', 
    name: 'Gold Facial Kit', 
    brand: 'Astaberry', 
    category: 'Facial Kit', 
    price: '₹550', 
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=400', 
    description: 'Enriched with 24-carat pure gold for ultimate radiance and shine.' 
  },
  { 
    id: 'a-3', 
    name: 'Diamond Facial Kit', 
    brand: 'Astaberry', 
    category: 'Facial Kit', 
    price: '₹600', 
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9af908?auto=format&fit=crop&q=80&w=400', 
    description: 'Heals skin tissues and provides a diamond-like glow. Best for parties.' 
  },
  { 
    id: 'a-4', 
    name: 'Detan Facial Kit', 
    brand: 'Astaberry', 
    category: 'Facial Kit', 
    price: '₹475', 
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400', 
    description: 'Removes tan effectively and restores natural brightness.' 
  },
  { 
    id: 'a-12', 
    name: 'Pearl Facial Kit', 
    brand: 'Astaberry', 
    category: 'Facial Kit', 
    price: '₹275', 
    image: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=400', 
    description: 'For fair and blemish-free skin. Contains real pearl powder.' 
  },

  // Sun Protection
  { 
    id: 'a-5', 
    name: 'UV Guard Sunscreen SPF 40', 
    brand: 'Astaberry', 
    category: 'Sun Care', 
    price: '₹180', 
    image: 'https://images.unsplash.com/photo-1556228720-19777f9888fb?auto=format&fit=crop&q=80&w=400', 
    description: 'Broad spectrum protection preventing tanning and sunburns.',
    isTrending: true
  },
  { 
    id: 'a-6', 
    name: 'UV Guard Sunscreen SPF 50', 
    brand: 'Astaberry', 
    category: 'Sun Care', 
    price: '₹225', 
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=400', 
    description: 'High protection formula with skin brightening benefits.' 
  },
  { 
    id: 'a-7', 
    name: 'Sunscreen SPF 60', 
    brand: 'Astaberry', 
    category: 'Sun Care', 
    price: '₹290', 
    image: 'https://images.unsplash.com/photo-1615397349754-084990b90e6e?auto=format&fit=crop&q=80&w=400', 
    description: 'Advanced protection for prolonged sun exposure.' 
  },

  // Face Wash & Serums
  { 
    id: 'a-8', 
    name: 'Vitamin C Face Serum', 
    brand: 'Astaberry', 
    category: 'Serum', 
    price: '₹450', 
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=400', 
    description: 'Boosts collagen and brightens complexion with Hyaluronic Acid.',
    isTrending: true
  },
  { 
    id: 'a-9', 
    name: 'Acai Berry Face Wash', 
    brand: 'Astaberry', 
    category: 'Face Wash', 
    price: '₹160', 
    image: 'https://images.unsplash.com/photo-1602164804374-2c5e533c3704?auto=format&fit=crop&q=80&w=400', 
    description: 'Rich in antioxidants, gently cleanses and rejuvenates skin.' 
  },
  { 
    id: 'a-10', 
    name: 'Papaya Face Wash', 
    brand: 'Astaberry', 
    category: 'Face Wash', 
    price: '₹130', 
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400', 
    description: 'Reduces pigmentation and removes dead skin cells.' 
  },

  // Hair Removal
  { 
    id: 'a-11', 
    name: 'Ikin Hair Removal Cream (Rose)', 
    brand: 'Astaberry', 
    category: 'Personal Care', 
    price: '₹85', 
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=400', 
    description: 'Effective hair removal in 3 mins with Rose fragrance.' 
  },

  // --- YUTHIKA PRODUCTS (Authorized Distributor) ---
  
  // Hair Care
  { 
    id: 'y-1', 
    name: 'Yutika Natural Herbal Henna', 
    brand: 'Yuthika', 
    category: 'Hair Care', 
    price: '₹80', 
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?auto=format&fit=crop&q=80&w=400', 
    description: 'Enriched with 9 Himalayan herbs for natural conditioning and rich color.',
    isTrending: true 
  },
  { 
    id: 'y-2', 
    name: 'Yutika Professional Hair Color Crème', 
    brand: 'Yuthika', 
    category: 'Hair Care', 
    price: '₹150', 
    image: 'https://images.unsplash.com/photo-1631730486784-5456119f69ae?auto=format&fit=crop&q=80&w=400', 
    description: 'Ammonia-free formula with Macadamia & Argan Oil for 100% grey coverage.' 
  },
  { 
    id: 'y-8', 
    name: 'Yutika Hair Oil (Almond)', 
    brand: 'Yuthika', 
    category: 'Hair Care', 
    price: '₹140', 
    image: 'https://images.unsplash.com/photo-1599305090598-fe179d501227?auto=format&fit=crop&q=80&w=400', 
    description: 'Strengthens hair from roots and prevents breakage.' 
  },

  // Body Care
  { 
    id: 'y-3', 
    name: 'Yutika Cocoa Butter Body Lotion', 
    brand: 'Yuthika', 
    category: 'Body Care', 
    price: '₹220', 
    image: 'https://images.unsplash.com/photo-1608248597279-f99d160bfbc8?auto=format&fit=crop&q=80&w=400', 
    description: 'Intense moisture for dry skin, keeping it soft and glowing all day.',
    isTrending: true 
  },
  { 
    id: 'y-4', 
    name: 'Yutika Aloe Vera Body Lotion', 
    brand: 'Yuthika', 
    category: 'Body Care', 
    price: '₹210', 
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400', 
    description: 'Non-sticky, lightweight hydration perfect for summers.' 
  },
  { 
    id: 'y-5', 
    name: 'Yutika Sunscreen Lotion SPF 30', 
    brand: 'Yuthika', 
    category: 'Sun Care', 
    price: '₹190', 
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=400', 
    description: 'Protects skin from harmful UVA/UVB rays and prevents tanning.' 
  },

  // Face Care
  { 
    id: 'y-6', 
    name: 'Yutika Neem & Tulsi Face Wash', 
    brand: 'Yuthika', 
    category: 'Face Wash', 
    price: '₹95', 
    image: 'https://images.unsplash.com/photo-1602164804374-2c5e533c3704?auto=format&fit=crop&q=80&w=400', 
    description: 'Purifies skin, removes impurities, and prevents acne.' 
  },
  { 
    id: 'y-7', 
    name: 'Yutika Apricot Walnut Scrub', 
    brand: 'Yuthika', 
    category: 'Face Care', 
    price: '₹125', 
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=400', 
    description: 'Exfoliates dead skin cells to reveal smoother, brighter skin.' 
  },

  // --- LOTUS HERBALS PRODUCTS (Authorized Distributor) ---

  // Face Care (WhiteGlow Series)
  { 
    id: 'lo-1', 
    name: 'WhiteGlow Skin Whitening & Brightening Gel Crème', 
    brand: 'Lotus', 
    category: 'Face Care', 
    price: '₹395', 
    image: 'https://images.unsplash.com/photo-1611080626919-7cf5a9dbab5b?auto=format&fit=crop&q=80&w=400', 
    description: 'Enriched with Grape, Mulberry, Saxifraga extracts and Milk enzymes for radiant skin.',
    isTrending: true
  },
  { 
    id: 'lo-8', 
    name: 'WhiteGlow Deep Moisturising Creme', 
    brand: 'Lotus', 
    category: 'Face Care', 
    price: '₹425', 
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?auto=format&fit=crop&q=80&w=400', 
    description: 'SPF 20 formula that deeply hydrates and brightens skin tone.' 
  },

  // Sun Care (Safe Sun Series)
  { 
    id: 'lo-2', 
    name: 'Safe Sun 3-in-1 Matte Look Daily Sunblock SPF 40', 
    brand: 'Lotus', 
    category: 'Sun Care', 
    price: '₹455', 
    image: 'https://images.unsplash.com/photo-1556228720-19777f9888fb?auto=format&fit=crop&q=80&w=400', 
    description: 'Non-greasy, matte finish sunblock suitable for all skin types. India’s favorite.' 
  },
  { 
    id: 'lo-5', 
    name: 'Safe Sun UV Screen Matte Gel SPF 50', 
    brand: 'Lotus', 
    category: 'Sun Care', 
    price: '₹495', 
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e72858f?auto=format&fit=crop&q=80&w=400', 
    description: 'Ultra-soothing matte gel formula for oily and acne-prone skin.',
    isTrending: true
  },

  // Facial Kits
  { 
    id: 'lo-3', 
    name: 'Radiant Gold Cellular Glow Facial Kit', 
    brand: 'Lotus', 
    category: 'Facial Kit', 
    price: '₹1,250', 
    image: 'https://images.unsplash.com/photo-1616683693504-3ea7e9ad6fec?auto=format&fit=crop&q=80&w=400', 
    description: 'Contains 24K Gold leaves, Papaya & Horse Chestnut for ultimate radiance.' 
  },
  { 
    id: 'lo-9', 
    name: 'Radiant Diamond Cellular Radiance Facial Kit', 
    brand: 'Lotus', 
    category: 'Facial Kit', 
    price: '₹1,350', 
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9af908?auto=format&fit=crop&q=80&w=400', 
    description: 'Exfoliates and polishes skin with diamond dust for a bright, youthful look.' 
  },

  // Daily Essentials
  { 
    id: 'lo-4', 
    name: 'Apriscrub Fresh Apricot Scrub', 
    brand: 'Lotus', 
    category: 'Face Care', 
    price: '₹195', 
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=400', 
    description: 'Walnut shell powder cleanses clogged pores and removes blackheads.' 
  },
  { 
    id: 'lo-6', 
    name: 'ColorKick Kajal', 
    brand: 'Lotus', 
    category: 'Makeup', 
    price: '₹249', 
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdd403348?auto=format&fit=crop&q=80&w=400', 
    description: 'Smudge-proof, waterproof herbal kajal enriched with almond oil.' 
  },
  
  // Professional Series
  { 
    id: 'lo-7', 
    name: 'Phyto-Rx Whitening & Brightening Creme', 
    brand: 'Lotus', 
    category: 'Professional', 
    price: '₹695', 
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=400', 
    description: 'Advanced organic formula for spotless, even-toned skin.' 
  },

  // --- L'OREAL (Sample) ---
  { id: 'l-1', name: 'Total Repair 5 Shampoo', brand: "L'Oreal", category: 'Hair Care', price: '₹399', image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=400', description: 'Combats 5 signs of damaged hair.', isTrending: true },
  { id: 'l-2', name: 'Hyaluron Moisture Shampoo', brand: "L'Oreal", category: 'Hair Care', price: '₹449', image: 'https://images.unsplash.com/photo-1629198688000-71f23e745b6e?auto=format&fit=crop&q=80&w=400', description: '72H moisture filling shampoo.' },
];
