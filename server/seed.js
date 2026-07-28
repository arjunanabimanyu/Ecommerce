const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');
const Category = require('./models/Category');
const Brand = require('./models/Brand');
const Coupon = require('./models/Coupon');
const Review = require('./models/Review');
const Order = require('./models/Order');

dotenv.config();

const sampleCategories = [
  {
    name: 'Electronics',
    slug: 'electronics',
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600',
    description: 'Smartphones, Laptops, Audio Gear, and Wearables'
  },
  {
    name: 'Fashion & Apparel',
    slug: 'fashion-apparel',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?w=600',
    description: 'Designer Clothing, Outerwear, and Everyday Wear'
  },
  {
    name: 'Footwear',
    slug: 'footwear',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600',
    description: 'Sneakers, Running Shoes, and Boots'
  },
  {
    name: 'Accessories',
    slug: 'accessories',
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600',
    description: 'Luxury Watches, Sunglasses, and Leather Bags'
  },
  {
    name: 'Home & Living',
    slug: 'home-living',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
    description: 'Modern Furniture, Lighting, and Decor'
  }
];

const sampleBrands = [
  { name: 'Apple', slug: 'apple', logo: 'https://images.unsplash.com/photo-1611186871348-b1ce696e52c9?w=300' },
  { name: 'Sony', slug: 'sony', logo: 'https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=300' },
  { name: 'Nike', slug: 'nike', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300' },
  { name: 'Adidas', slug: 'adidas', logo: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?w=300' },
  { name: 'Samsung', slug: 'samsung', logo: 'https://images.unsplash.com/photo-1610945265064-0e34e5519bbf?w=300' }
];

const sampleProducts = [
  {
    name: 'SphereSound Pro Wireless Headphones',
    slug: 'spheresound-pro-wireless-headphones',
    sku: 'SP-AUDIO-001',
    description: 'Industry-leading Active Noise Cancellation with crisp spatial audio and 40-hour battery life.',
    details: 'Featuring custom 40mm beryllium drivers, memory foam ear cushions, fast USB-C charge (5 mins = 4 hours playback), and multi-point Bluetooth 5.3 connection.',
    price: 29999,
    discountPrice: 24999,
    category: 'Electronics',
    brand: 'Sony',
    stock: 25,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800'
    ],
    specifications: [
      { key: 'Driver Size', value: '40mm' },
      { key: 'Battery Life', value: '40 Hours' },
      { key: 'Weight', value: '254g' },
      { key: 'Bluetooth', value: 'v5.3' }
    ],
    rating: 4.8,
    numReviews: 18,
    isFeatured: true,
    isTrending: true,
    isBestseller: true,
    tags: ['wireless', 'headphones', 'anc', 'audio']
  },
  {
    name: 'AeroGlide Ultra Lightweight Running Shoes',
    slug: 'aeroglide-ultra-lightweight-running-shoes',
    sku: 'SP-FOOT-002',
    description: 'Engineered breathable mesh upper with responsive carbon-infused foam cushioning.',
    details: 'Designed for marathon runners and casual sprinters alike. Offers unmatched energy return and high-durability rubber grip outsoles.',
    price: 12999,
    discountPrice: 9999,
    category: 'Footwear',
    brand: 'Nike',
    stock: 40,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800',
      'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=800',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800'
    ],
    specifications: [
      { key: 'Upper Material', value: 'Flyknit Mesh' },
      { key: 'Midsole', value: 'Zoom Foam' },
      { key: 'Weight', value: '210g' }
    ],
    rating: 4.7,
    numReviews: 32,
    isFeatured: true,
    isTrending: true,
    isBestseller: true,
    tags: ['running', 'sneakers', 'sports', 'footwear']
  },
  {
    name: 'TitanChron Smart Watch Series X',
    slug: 'titanchron-smart-watch-series-x',
    sku: 'SP-TECH-003',
    description: 'Titanium chassis smartwatch with AMOLED display, ECG monitoring, and GPS navigation.',
    details: 'Water resistant to 50 meters, sapphire crystal glass, health sensors tracking heart rate, SpO2, sleep architecture, and 100+ fitness modes.',
    price: 41999,
    discountPrice: 36999,
    category: 'Electronics',
    brand: 'Apple',
    stock: 12,
    images: [
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800',
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800'
    ],
    specifications: [
      { key: 'Display', value: '1.92" OLED 1000 nits' },
      { key: 'Case Material', value: 'Aerospace Grade Titanium' },
      { key: 'Water Resistance', value: '50m (5 ATM)' }
    ],
    rating: 4.9,
    numReviews: 24,
    isFeatured: true,
    isTrending: true,
    isBestseller: false,
    tags: ['smartwatch', 'apple', 'fitness', 'gadgets']
  },
  {
    name: 'Lumina Minimalist Leather Backpack',
    slug: 'lumina-minimalist-leather-backpack',
    sku: 'SP-BAG-004',
    description: 'Handcrafted full-grain Italian leather laptop bag with weatherproof zippers.',
    details: 'Padded sleeve fits up to 16-inch MacBook Pro. Hidden anti-theft back pocket and ergonomic padded shoulder straps.',
    price: 15999,
    discountPrice: 13999,
    category: 'Accessories',
    brand: 'Adidas',
    stock: 15,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800'
    ],
    specifications: [
      { key: 'Material', value: 'Full Grain Leather' },
      { key: 'Laptop Capacity', value: '16 Inch' },
      { key: 'Volume', value: '22 Liters' }
    ],
    rating: 4.6,
    numReviews: 12,
    isFeatured: false,
    isTrending: true,
    isBestseller: true,
    tags: ['backpack', 'leather', 'accessories']
  },
  {
    name: 'Nordic Oak & Steel Desk Lamp',
    slug: 'nordic-oak-steel-desk-lamp',
    sku: 'SP-HOME-005',
    description: 'Warm LED adjustable arch desk lamp with wireless fast phone charging base.',
    details: 'Dimmable touch controls with 3 color temperature spectrums (3000K-6000K). Integrated 15W Qi wireless charger at the solid oak base.',
    price: 6999,
    discountPrice: 4999,
    category: 'Home & Living',
    brand: 'Samsung',
    stock: 30,
    images: [
      'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800',
      'https://images.unsplash.com/photo-1534349762230-e0cadf78f5da?w=800'
    ],
    specifications: [
      { key: 'Wireless Charging', value: '15W Fast Charge' },
      { key: 'Brightness', value: '800 Lumens' },
      { key: 'Material', value: 'Natural Oak & Brushed Metal' }
    ],
    rating: 4.5,
    numReviews: 9,
    isFeatured: true,
    isTrending: false,
    isBestseller: false,
    tags: ['lamp', 'home', 'decor', 'lighting']
  },
  {
    name: 'Velvet Tailored Trench Coat',
    slug: 'velvet-tailored-trench-coat',
    sku: 'SP-CLOTH-006',
    description: 'Double-breasted weather-resistant cotton blend trench coat with belt waist.',
    details: 'Timeless silhouette tailored with satin lining, tortoiseshell buttons, and deep welt pockets.',
    price: 18999,
    discountPrice: 15999,
    category: 'Fashion & Apparel',
    brand: 'Nike',
    stock: 18,
    images: [
      'https://images.unsplash.com/photo-1544441893-675973e31985?w=800',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800'
    ],
    specifications: [
      { key: 'Fabric', value: '100% Organic Cotton Canvas' },
      { key: 'Fit', value: 'Slim Tailored' }
    ],
    rating: 4.8,
    numReviews: 15,
    isFeatured: false,
    isTrending: true,
    isBestseller: true,
    tags: ['jacket', 'fashion', 'trenchcoat']
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/shopsphere');
    console.log('[Seed]: Connected to MongoDB Atlas...');

    // Drop old collections and old indexes cleanly
    const collections = ['users', 'products', 'categories', 'brands', 'coupons', 'reviews', 'orders'];
    for (const col of collections) {
      try {
        await mongoose.connection.db.dropCollection(col);
      } catch (err) {
        // Ignore if collection doesn't exist
      }
    }

    console.log('[Seed]: Wiped old collections & indexes on MongoDB Atlas...');

    // Create Admin User
    const adminUser = await User.create({
      name: 'ShopSphere Admin',
      email: 'admin@shopsphere.com',
      password: 'admin123',
      role: 'admin',
      isVerified: true,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300'
    });

    // Create Customer User
    const customerUser = await User.create({
      name: 'John Doe',
      email: 'john@example.com',
      password: 'user123',
      role: 'customer',
      isVerified: true,
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300',
      addresses: [
        {
          title: 'Home',
          street: '123 Main Street, Apt 4B',
          city: 'Mumbai',
          state: 'Maharashtra',
          zipCode: '400001',
          country: 'India',
          phone: '+91 98765 43210',
          isDefault: true
        }
      ]
    });

    console.log('[Seed]: Users created successfully (Admin & Customer)...');

    // Create Categories & Brands
    await Category.insertMany(sampleCategories);
    await Brand.insertMany(sampleBrands);

    // Create Products
    const createdProducts = await Product.insertMany(sampleProducts);

    // Create Coupons
    await Coupon.create([
      {
        code: 'WELCOME10',
        discountType: 'percentage',
        discountAmount: 10,
        minPurchase: 1000,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
      },
      {
        code: 'SPHERE500',
        discountType: 'fixed',
        discountAmount: 500,
        minPurchase: 3000,
        expiryDate: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000)
      }
    ]);

    // Create Sample Reviews
    await Review.create([
      {
        user: customerUser._id,
        userName: customerUser.name,
        userAvatar: customerUser.avatar,
        product: createdProducts[0]._id,
        rating: 5,
        comment: 'Phenomenal audio quality and noise cancellation! Battery easily lasts my entire work week.',
        isVerifiedPurchase: true
      }
    ]);

    console.log('[Seed]: MongoDB Atlas seed database completed successfully with Indian Rupee (INR) pricing!');
    process.exit(0);
  } catch (error) {
    console.error('[Seed Error]:', error.message);
    process.exit(1);
  }
};

seedDB();
