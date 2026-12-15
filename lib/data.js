// Layyah Food Delivery — seed data + helpers

export const AREAS = [
  { id: 'layyah-city', name: 'Layyah City', lat: 30.9693, lng: 70.9428 },
  { id: 'chowk-azam', name: 'Chowk Azam', lat: 30.9483, lng: 71.1853 },
  { id: 'fateh-pur', name: 'Fateh Pur', lat: 31.1064, lng: 71.2353 },
  { id: 'karor', name: 'Karor Lal Esan', lat: 31.2247, lng: 70.9478 },
  { id: 'chaubara', name: 'Chaubara', lat: 30.9056, lng: 71.4903 },
  { id: 'jaman-shah', name: 'Jaman Shah', lat: 30.8319, lng: 70.9536 },
];

export const CATEGORIES = [
  { id: 'food', name: 'Food', icon: 'fast-food-outline' },
  { id: 'grocery', name: 'Grocery', icon: 'basket-outline' },
  { id: 'medicine', name: 'Medicine', icon: 'medkit-outline' },
  { id: 'sweets', name: 'Sweets', icon: 'ice-cream-outline' },
];

export const PAYMENT_METHODS = [
  { id: 'cash', name: 'Cash on Delivery', icon: 'cash-outline' },
  { id: 'easypaisa', name: 'Easypaisa', icon: 'phone-portrait-outline' },
  { id: 'jazzcash', name: 'JazzCash', icon: 'card-outline' },
];

export function areaById(id) {
  return AREAS.find((a) => a.id === id) || AREAS[0];
}

export function distanceKm(a, b) {
  const R = 6371;
  const dLat = ((b.lat - a.lat) * Math.PI) / 180;
  const dLng = ((b.lng - a.lng) * Math.PI) / 180;
  const s =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((a.lat * Math.PI) / 180) *
      Math.cos((b.lat * Math.PI) / 180) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);
  return Math.max(0.6, R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s)));
}

export function deliveryFee(km) {
  return Math.round((50 + km * 30) / 10) * 10;
}

export function etaMinutes(km) {
  return Math.round(15 + km * 4);
}

export function rs(n) {
  return 'Rs ' + Number(n || 0).toLocaleString('en-PK');
}

export const ORDER_STEPS = [
  'Placed',
  'Accepted',
  'Preparing',
  'On the way',
  'Delivered',
];

let seedCounter = 100;
export function newId(prefix) {
  seedCounter += 1;
  return prefix + '-' + Date.now().toString(36) + seedCounter;
}

export function seedShops() {
  return [
    {
      id: 'shop-1', ownerPhone: '+923000000001', name: 'Thal Biryani House',
      category: 'food', areaId: 'layyah-city', address: 'Main Bazaar, Layyah City',
      rating: 4.8, open: true, minOrder: 250, radiusKm: 8, verified: true,
      tagline: 'Chicken biryani, pulao and BBQ',
    },
    {
      id: 'shop-2', ownerPhone: '+923000000002', name: 'Layyah Burger Point',
      category: 'food', areaId: 'layyah-city', address: 'College Road, Layyah City',
      rating: 4.6, open: true, minOrder: 300, radiusKm: 6, verified: true,
      tagline: 'Burgers, shawarma and fries',
    },
    {
      id: 'shop-3', ownerPhone: '+923000000003', name: 'Chowk Azam Pizza & Fast Food',
      category: 'food', areaId: 'chowk-azam', address: 'Multan Road, Chowk Azam',
      rating: 4.7, open: true, minOrder: 400, radiusKm: 10, verified: true,
      tagline: 'Pizza, wings and pasta',
    },
    {
      id: 'shop-4', ownerPhone: '+923000000004', name: 'Fresh Mart Grocery',
      category: 'grocery', areaId: 'layyah-city', address: 'Kachehri Road, Layyah City',
      rating: 4.5, open: true, minOrder: 200, radiusKm: 7, verified: true,
      tagline: 'Daily groceries and essentials',
    },
    {
      id: 'shop-5', ownerPhone: '+923000000005', name: 'City Pharmacy Layyah',
      category: 'medicine', areaId: 'layyah-city', address: 'Hospital Road, Layyah City',
      rating: 4.9, open: true, minOrder: 150, radiusKm: 9, verified: true,
      tagline: 'Medicine and health essentials',
    },
    {
      id: 'shop-6', ownerPhone: '+923000000006', name: 'Rehmat Sweets & Bakers',
      category: 'sweets', areaId: 'fateh-pur', address: 'Main Chowk, Fateh Pur',
      rating: 4.7, open: true, minOrder: 200, radiusKm: 12, verified: true,
      tagline: 'Mithaas, cakes and bakery items',
    },
  ];
}

export function seedMenu() {
  const m = (shopId, name, price, desc, popular) => ({
    id: newId('item'), shopId, name, price, desc, popular: !!popular, available: true,
  });
  return [
    m('shop-1', 'Chicken Biryani (Full)', 350, 'Spicy chicken biryani with raita', true),
    m('shop-1', 'Chicken Pulao', 320, 'Traditional pulao with shami kebab'),
    m('shop-1', 'Chicken Tikka (Leg)', 280, 'Charcoal grilled tikka'),
    m('shop-1', 'Seekh Kebab (4 pcs)', 400, 'Beef seekh kebab with naan'),
    m('shop-1', 'Zarda (Sweet Rice)', 150, 'Sweet rice with dry fruit'),
    m('shop-2', 'Zinger Burger', 380, 'Crispy chicken burger with fries', true),
    m('shop-2', 'Chicken Shawarma', 220, 'Garlic sauce shawarma'),
    m('shop-2', 'Loaded Fries', 300, 'Cheese and chicken loaded fries'),
    m('shop-2', 'Club Sandwich', 350, 'Triple layer chicken sandwich'),
    m('shop-3', 'Chicken Tikka Pizza (Medium)', 950, 'Loaded tikka pizza', true),
    m('shop-3', 'Chicken Wings (6 pcs)', 450, 'Spicy wings with dip'),
    m('shop-3', 'Chicken Pasta', 550, 'Creamy white sauce pasta'),
    m('shop-4', 'Milk 1 Litre', 220, 'Fresh packed milk', true),
    m('shop-4', 'Bread (Large)', 140, 'Fresh bakery bread'),
    m('shop-4', 'Eggs (12 pcs)', 360, 'Farm eggs dozen'),
    m('shop-4', 'Cooking Oil 1 Litre', 550, 'Banaspati cooking oil'),
    m('shop-4', 'Sugar 1 kg', 180, 'White sugar'),
    m('shop-5', 'Paracetamol (Strip)', 60, 'Pain relief tablets', true),
    m('shop-5', 'ORS Sachet (Pack of 5)', 150, 'Oral rehydration salts'),
    m('shop-5', 'Vitamin C Tablets', 250, 'Immunity support'),
    m('shop-5', 'Bandage Roll', 100, 'First aid bandage'),
    m('shop-6', 'Gulab Jamun (500g)', 550, 'Fresh gulab jamun', true),
    m('shop-6', 'Barfi (500g)', 600, 'Milk barfi'),
    m('shop-6', 'Chocolate Cake (1 lb)', 900, 'Fresh cream cake'),
    m('shop-6', 'Jalebi (500g)', 400, 'Crispy hot jalebi'),
  ];
}
