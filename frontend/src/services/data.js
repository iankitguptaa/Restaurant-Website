import axios from 'axios';
import { getOptimizedImageUrl } from '../utils/imageOptimizer';

const API_URL = import.meta.env.VITE_API_URL || '/api';

export const categories = [
  { id: 1, name: 'Mediterranean', icon: '🫒' },
  { id: 2, name: 'Italian', icon: '🍕' },
  { id: 3, name: 'Asian', icon: '🍜' },
  { id: 4, name: 'American', icon: '🍔' },
  { id: 5, name: 'Mexican', icon: '🌮' },
  { id: 6, name: 'Healthy', icon: '🥬' },
  { id: 7, name: 'Desserts', icon: '🍰' },
];

export const categoryAliases = {
  Mediterranean: ['Mediterranean', 'Salad'],
  Italian: ['Italian', 'Pizza', 'Pasta'],
  Asian: ['Asian', 'Sushi', 'Ramen', 'Indian'],
  American: ['American', 'Burger'],
  Mexican: ['Mexican'],
  Healthy: ['Healthy', 'Salad', 'Drink'],
  Desserts: ['Desserts', 'Dessert'],
};

export const fallbackRestaurants = [
  {
    id: 1,
    name: 'Olive & Thyme',
    cuisine: 'Mediterranean',
    rating: 4.5,
    reviewsCount: 1420,
    prepTime: '25-35 min',
    costForTwo: '₹299 for two',
    deliveryFee: '₹29',
    location: 'Connaught Place, New Delhi',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80',
    discount: '30% OFF up to ₹150',
    isFeatured: true,
    isPureVeg: false,
    dishesCount: 3,
  },
  {
    id: 2,
    name: 'Zest Kitchen',
    cuisine: 'Healthy Food',
    rating: 4.6,
    reviewsCount: 980,
    prepTime: '20-30 min',
    costForTwo: '₹349 for two',
    deliveryFee: '₹19',
    location: 'Saket, New Delhi',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=1200&q=80',
    discount: '20% OFF on Combos',
    isFeatured: true,
    isPureVeg: true,
    dishesCount: 3,
  },
  {
    id: 3,
    name: 'Pizza Locale',
    cuisine: 'Italian',
    rating: 4.4,
    reviewsCount: 2150,
    prepTime: '30-40 min',
    costForTwo: '₹449 for two',
    deliveryFee: '₹39',
    location: 'Hauz Khas, New Delhi',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?auto=format&fit=crop&w=1200&q=80',
    discount: 'FLAT ₹100 OFF',
    isFeatured: true,
    isPureVeg: false,
    dishesCount: 3,
  },
  {
    id: 4,
    name: 'Sushi Kai',
    cuisine: 'Japanese',
    rating: 4.7,
    reviewsCount: 890,
    prepTime: '25-35 min',
    costForTwo: '₹599 for two',
    deliveryFee: '₹29',
    location: 'Cyber Hub, Gurugram',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=1200&q=80',
    discount: 'FREE DELIVERY',
    isFeatured: true,
    isPureVeg: false,
    dishesCount: 3,
  },
  {
    id: 5,
    name: 'Sweet Tooth Bakery',
    cuisine: 'Desserts, Bakery',
    rating: 4.9,
    reviewsCount: 1980,
    prepTime: '15-20 min',
    costForTwo: '₹250 for two',
    deliveryFee: '₹15',
    location: 'Khan Market, New Delhi',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&w=600&q=80',
    bannerImage: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80',
    discount: 'BUY 1 GET 1 FREE',
    isFeatured: true,
    isPureVeg: true,
    dishesCount: 2,
  },
];

export const fallbackData = [
  {
    id: 'spicy-ramen',
    restaurantId: 4,
    restaurantName: 'Sushi Kai',
    name: 'Spicy Ramen',
    description: 'Slow-simmered miso chili broth with handmade noodles, soft egg, and scallions.',
    price: 329,
    category: 'Asian',
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    reviews: 412,
    prepTime: '20-25 min',
    isPopular: true,
    isVeg: false,
  },
  {
    id: 'truffle-pizza',
    restaurantId: 3,
    restaurantName: 'Pizza Locale',
    name: 'Truffle Pizza',
    description: 'Artisanal wood-fired crust with roasted mushrooms, mozzarella, and white truffle oil.',
    price: 399,
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=600&q=80',
    rating: 4.4,
    reviews: 342,
    prepTime: '25-30 min',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'falafel-bowl',
    restaurantId: 1,
    restaurantName: 'Olive & Thyme',
    name: 'Falafel Bowl',
    description: 'Crispy herb falafel over warm saffron rice, creamy hummus, cucumber, and tahini.',
    price: 269,
    category: 'Mediterranean',
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=600&q=80',
    rating: 4.5,
    reviews: 289,
    prepTime: '20-25 min',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'butter-chicken',
    restaurantId: 2,
    restaurantName: 'Zest Kitchen',
    name: 'Butter Chicken',
    description: 'Char-grilled tender chicken simmered in velvety spiced tomato-butter gravy.',
    price: 349,
    category: 'Asian',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    reviews: 520,
    prepTime: '20-25 min',
    isPopular: true,
    isVeg: false,
  },
  {
    id: 'pasta-primavera',
    restaurantId: 3,
    restaurantName: 'Pizza Locale',
    name: 'Pasta Primavera',
    description: 'Fresh seasonal vegetables tossed with al dente spaghetti, garlic, and parmesan.',
    price: 299,
    category: 'Italian',
    image: 'https://images.unsplash.com/photo-1611270629569-8b357cb88da9?auto=format&fit=crop&w=600&q=80',
    rating: 4.3,
    reviews: 215,
    prepTime: '20-25 min',
    isPopular: true,
    isVeg: true,
  },
  {
    id: 'lemon-herb-salmon',
    restaurantId: 2,
    restaurantName: 'Zest Kitchen',
    name: 'Lemon Herb Grilled Salmon',
    description: 'Fresh, zesty & simply unforgettable — wild salmon fillet with roasted asparagus.',
    price: 599,
    category: 'Healthy',
    image: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 410,
    prepTime: '20-25 min',
    isPopular: true,
    isVeg: false,
  },
  {
    id: 'burger-classic',
    restaurantId: 3,
    restaurantName: 'Pizza Locale',
    name: 'Classic Cheeseburger',
    description: 'Juicy patty with melted cheddar, crisp lettuce, vine tomato, and house sauce.',
    price: 219,
    category: 'American',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    reviews: 256,
    prepTime: '15-20 min',
    isPopular: false,
    isVeg: false,
  },
  {
    id: 'mexican-tacos',
    restaurantId: 1,
    restaurantName: 'Olive & Thyme',
    name: 'Loaded Street Tacos',
    description: 'Warm corn tortillas filled with spiced roasted veggies, avocado crema, and salsa.',
    price: 239,
    category: 'Mexican',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=600&q=80',
    rating: 4.6,
    reviews: 198,
    prepTime: '15-20 min',
    isPopular: false,
    isVeg: true,
  },
  {
    id: 'sushi-roll',
    restaurantId: 4,
    restaurantName: 'Sushi Kai',
    name: 'Dragon Sushi Roll',
    description: 'Fresh avocado and cucumber rolled with crispy tempura and sweet glaze.',
    price: 449,
    category: 'Asian',
    image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 189,
    prepTime: '25-30 min',
    isPopular: false,
    isVeg: false,
  },
  {
    id: 'dessert-brownie',
    restaurantId: 5,
    restaurantName: 'Sweet Tooth Bakery',
    name: 'Chocolate Fudge Brownie',
    description: 'Warm, gooey Belgian chocolate brownie served with vanilla bean ice cream.',
    price: 159,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=600&q=80',
    rating: 4.9,
    reviews: 531,
    prepTime: '10-15 min',
    isPopular: false,
    isVeg: true,
  },
  {
    id: 'salad-caesar',
    restaurantId: 2,
    restaurantName: 'Zest Kitchen',
    name: 'Mediterranean Salad',
    description: 'Crisp greens, feta, Kalamata olives, cherry tomatoes, and lemon oregano dressing.',
    price: 199,
    category: 'Mediterranean',
    image: 'https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80',
    rating: 4.7,
    reviews: 224,
    prepTime: '10-15 min',
    isPopular: false,
    isVeg: true,
  },
  {
    id: 'dessert-cheesecake',
    restaurantId: 5,
    restaurantName: 'Sweet Tooth Bakery',
    name: 'Berry Cheesecake',
    description: 'Rich, creamy cheesecake with a graham crust and fresh berry compote.',
    price: 219,
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=600&q=80',
    rating: 4.8,
    reviews: 380,
    prepTime: '10-15 min',
    isPopular: false,
    isVeg: true,
  },
];

export const matchesCategory = (itemCategory, selectedCategory) => {
  if (!selectedCategory || selectedCategory === 'All') return true;
  const aliases = categoryAliases[selectedCategory] || [selectedCategory];
  return aliases.some((alias) => alias.toLowerCase() === String(itemCategory || '').toLowerCase());
};

export const fetchRestaurants = async () => {
  try {
    const response = await axios.get(`${API_URL}/restaurants`);
    if (response.data && response.data.length > 0) {
      return response.data.map((r) => ({
        ...r,
        image: getOptimizedImageUrl(r.image, 600, 75),
        bannerImage: getOptimizedImageUrl(r.bannerImage, 1200, 80),
      }));
    }
    return fallbackRestaurants;
  } catch (err) {
    console.warn('API fetch failed, using fallback restaurants data:', err.message);
    return fallbackRestaurants;
  }
};

export const fetchRestaurantById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/restaurants/${id}`);
    if (response.data) {
      const r = response.data;
      const dishes = (r.dishes || []).map((d) => ({
        ...d,
        id: d.id_string || d.id.toString(),
        image: getOptimizedImageUrl(d.image, 600, 75),
      }));
      return {
        ...r,
        image: getOptimizedImageUrl(r.image, 600, 75),
        bannerImage: getOptimizedImageUrl(r.bannerImage, 1200, 80),
        dishes: dishes.length > 0 ? dishes : fallbackData.filter((item) => item.restaurantId === Number(id)),
      };
    }
  } catch (err) {
    console.warn('API fetch failed, using fallback restaurant details:', err.message);
  }

  const r = fallbackRestaurants.find((item) => item.id === Number(id));
  if (r) {
    const dishes = fallbackData.filter((item) => item.restaurantId === Number(id));
    return {
      ...r,
      dishes,
    };
  }
  throw new Error('Restaurant not found');
};

export const fetchFoodItems = async () => {
  try {
    const response = await axios.get(`${API_URL}/menu`);
    if (response.data && response.data.length > 0) {
      return response.data.map((item) => ({
        ...item,
        id: item.id_string || item.id.toString(),
        restaurantName: item.restaurant?.name || 'BiteRoute Kitchen',
        image: getOptimizedImageUrl(item.image, 600, 75),
      }));
    }
    return fallbackData;
  } catch (err) {
    console.warn('API fetch failed, using fallback food data:', err.message);
    return fallbackData;
  }
};

export const fetchFoodItemById = async (id) => {
  try {
    const response = await axios.get(`${API_URL}/menu`);
    const allItems = response.data.map((item) => ({
      ...item,
      id: item.id_string || item.id.toString(),
      restaurantName: item.restaurant?.name || 'BiteRoute Kitchen',
      image: getOptimizedImageUrl(item.image, 800, 80),
    }));
    const item = allItems.find((f) => f.id === id);
    if (item) return item;
  } catch (err) {
    console.warn('API fetch failed, using fallback data:', err.message);
  }
  const item = fallbackData.find((f) => f.id === id);
  if (item) return item;
  throw new Error('Food item not found');
};
