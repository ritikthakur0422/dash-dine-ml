export type Food = {
  id: string;
  name: string;
  category: "Burgers" | "Pizza" | "Biryani" | "Chinese" | "Desserts" | "Drinks";
  price: number;
  rating: number;
  deliveryMin: number;
  veg: boolean;
  image: string;
  desc: string;
};

export const FOODS: Food[] = [
  { id: "f1", name: "Classic Cheeseburger", category: "Burgers", price: 249, rating: 4.5, deliveryMin: 25, veg: false, image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80", desc: "Juicy beef patty with cheddar" },
  { id: "f2", name: "Paneer Tikka Burger", category: "Burgers", price: 219, rating: 4.3, deliveryMin: 28, veg: true, image: "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=600&q=80", desc: "Spiced paneer in a soft bun" },
  { id: "f3", name: "Double Chicken Burger", category: "Burgers", price: 299, rating: 4.6, deliveryMin: 30, veg: false, image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=600&q=80", desc: "Two crispy chicken patties" },
  { id: "f4", name: "Margherita Pizza", category: "Pizza", price: 349, rating: 4.7, deliveryMin: 30, veg: true, image: "https://images.unsplash.com/photo-1604382354936-07c5d9983bd3?w=600&q=80", desc: "Classic mozzarella & basil" },
  { id: "f5", name: "Pepperoni Pizza", category: "Pizza", price: 499, rating: 4.8, deliveryMin: 32, veg: false, image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80", desc: "Loaded with pepperoni" },
  { id: "f6", name: "Farmhouse Pizza", category: "Pizza", price: 429, rating: 4.4, deliveryMin: 35, veg: true, image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&q=80", desc: "Fresh veggies & cheese" },
  { id: "f7", name: "Hyderabadi Chicken Biryani", category: "Biryani", price: 329, rating: 4.8, deliveryMin: 40, veg: false, image: "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?w=600&q=80", desc: "Authentic dum biryani" },
  { id: "f8", name: "Veg Dum Biryani", category: "Biryani", price: 259, rating: 4.4, deliveryMin: 38, veg: true, image: "https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600&q=80", desc: "Aromatic basmati & veggies" },
  { id: "f9", name: "Mutton Biryani", category: "Biryani", price: 449, rating: 4.7, deliveryMin: 45, veg: false, image: "https://images.unsplash.com/photo-1701579231378-3726490a407b?w=600&q=80", desc: "Slow-cooked mutton" },
  { id: "f10", name: "Hakka Noodles", category: "Chinese", price: 199, rating: 4.3, deliveryMin: 25, veg: true, image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&q=80", desc: "Stir-fried with veggies" },
  { id: "f11", name: "Chicken Manchurian", category: "Chinese", price: 279, rating: 4.5, deliveryMin: 28, veg: false, image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=600&q=80", desc: "Indo-Chinese favorite" },
  { id: "f12", name: "Veg Fried Rice", category: "Chinese", price: 179, rating: 4.2, deliveryMin: 22, veg: true, image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=600&q=80", desc: "Wok-tossed rice" },
  { id: "f13", name: "Gulab Jamun", category: "Desserts", price: 99, rating: 4.6, deliveryMin: 20, veg: true, image: "https://images.unsplash.com/photo-1601303516534-bf9a8b3c1a1f?w=600&q=80", desc: "Warm syrup-soaked dumplings" },
  { id: "f14", name: "Chocolate Brownie", category: "Desserts", price: 149, rating: 4.7, deliveryMin: 22, veg: true, image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=600&q=80", desc: "Fudgy with walnuts" },
  { id: "f15", name: "Rasmalai", category: "Desserts", price: 129, rating: 4.5, deliveryMin: 25, veg: true, image: "https://images.unsplash.com/photo-1606471191009-63994c53433b?w=600&q=80", desc: "Soft cottage cheese in milk" },
  { id: "f16", name: "Cold Coffee", category: "Drinks", price: 119, rating: 4.4, deliveryMin: 15, veg: true, image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80", desc: "Chilled & creamy" },
  { id: "f17", name: "Mango Lassi", category: "Drinks", price: 99, rating: 4.6, deliveryMin: 15, veg: true, image: "https://images.unsplash.com/photo-1571805341302-f857805d59bf?w=600&q=80", desc: "Sweet yogurt smoothie" },
  { id: "f18", name: "Fresh Lime Soda", category: "Drinks", price: 79, rating: 4.2, deliveryMin: 12, veg: true, image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=600&q=80", desc: "Refreshing & tangy" },
];

export const CATEGORIES = ["All", "Burgers", "Pizza", "Biryani", "Chinese", "Desserts", "Drinks"] as const;
