const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    role: { type: String, default: 'user' },
  },
  { timestamps: true }
);

const restaurantSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    cuisine: { type: String, required: true },
    rating: { type: Number, default: 4.5 },
    reviewsCount: { type: Number, default: 150 },
    prepTime: { type: String, default: '20-25 min' },
    costForTwo: { type: String, default: '₹400 for two' },
    deliveryFee: { type: String, default: '₹29' },
    location: { type: String, default: 'Connaught Place, New Delhi' },
    image: { type: String },
    bannerImage: { type: String },
    discount: { type: String },
    isFeatured: { type: Boolean, default: true },
    isPureVeg: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const foodItemSchema = new mongoose.Schema(
  {
    id_string: { type: String, unique: true, sparse: true },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: '' },
    price: { type: Number, required: true },
    category: { type: String, default: 'Italian' },
    image: { type: String },
    rating: { type: Number, default: 4.5 },
    reviews: { type: Number, default: 0 },
    prepTime: { type: String, default: '15-20 min' },
    isPopular: { type: Boolean, default: false },
    isVeg: { type: Boolean, default: true },
    restaurantId: { type: Number, index: true },
  },
  { timestamps: true }
);

const orderItemSchema = new mongoose.Schema(
  {
    id: { type: String },
    name: { type: String, required: true },
    price: { type: Number, required: true },
    quantity: { type: Number, required: true },
    image: { type: String },
  },
  { _id: false }
);

const orderSchema = new mongoose.Schema(
  {
    order_id: { type: String, required: true, unique: true },
    total: { type: Number, required: true },
    status: { type: String, default: 'Preparing' },
    items: { type: [orderItemSchema], default: [] },
    userId: { type: String, required: true, index: true },
    date: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const User = mongoose.models.User || mongoose.model('User', userSchema);
const Restaurant = mongoose.models.Restaurant || mongoose.model('Restaurant', restaurantSchema);
const FoodItem = mongoose.models.FoodItem || mongoose.model('FoodItem', foodItemSchema);
const Order = mongoose.models.Order || mongoose.model('Order', orderSchema);

module.exports = { User, Restaurant, FoodItem, Order };
