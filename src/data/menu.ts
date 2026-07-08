export type SizePrice = { label: string; price: number | null };

export type MenuItem = {
  id: string;
  name: string;
  category: Category;
  group?: string;
  price?: number;
  unit?: string;
  sizes?: SizePrice[];
  note?: string;
};

export const categories = [
  "All",
  "Pizza",
  "Signature Pizzas",
  "Appetizers",
  "Beverages",
  "Sandwiches",
  "Rolls",
  "Water",
  "Dip Sauces",
] as const;

export type Category = (typeof categories)[number];

// Standard size pricing shared by all regular pizza flavours
const REGULAR_SIZES: SizePrice[] = [
  { label: "Small", price: 380 },
  { label: "Medium", price: 680 },
  { label: "Large", price: 1080 },
  { label: "Extra Large", price: 1380 },
];

export const pizzaSizeChart = REGULAR_SIZES;

let uid = 0;
const id = (prefix: string) => `${prefix}-${uid++}`;

export const menu: MenuItem[] = [
  // ---------------- Pizza — Chicken / Veg Base Flavours ----------------
  { id: id("pizza"), name: "Chicken Tikka", category: "Pizza", group: "Chicken / Veg Base Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Chicken Fajita", category: "Pizza", group: "Chicken / Veg Base Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Chicken Afghani", category: "Pizza", group: "Chicken / Veg Base Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Cheese Lover", category: "Pizza", group: "Chicken / Veg Base Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Creamy Tikka", category: "Pizza", group: "Chicken / Veg Base Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Veggie Pizza", category: "Pizza", group: "Chicken / Veg Base Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Veggie Creamy", category: "Pizza", group: "Chicken / Veg Base Flavours", sizes: REGULAR_SIZES },

  // ---------------- Pizza — Special Flavours ----------------
  { id: id("pizza"), name: "BBQ Tikka", category: "Pizza", group: "Special Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Peri Peri", category: "Pizza", group: "Special Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Supreme", category: "Pizza", group: "Special Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Bone Fire", category: "Pizza", group: "Special Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Chipotle", category: "Pizza", group: "Special Flavours", sizes: REGULAR_SIZES },
  { id: id("pizza"), name: "Sriracha", category: "Pizza", group: "Special Flavours", sizes: REGULAR_SIZES },

  // ---------------- Signature Pizzas ----------------
  { id: id("sig"), name: "Lava Pizza (Signature)", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 550 }, { label: "Medium", price: 1000 }, { label: "Large", price: 1600 }, { label: "Extra Large", price: null },
  ] },
  { id: id("sig"), name: "Lava Pizza (Spicy)", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 550 }, { label: "Medium", price: 1000 }, { label: "Large", price: 1600 }, { label: "Extra Large", price: null },
  ] },
  { id: id("sig"), name: "Cheezistan Special Creamy", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 430 }, { label: "Medium", price: 750 }, { label: "Large", price: 1150 }, { label: "Extra Large", price: 1450 },
  ] },
  { id: id("sig"), name: "Crown Crust", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 550 }, { label: "Medium", price: 1000 }, { label: "Large", price: 1400 }, { label: "Extra Large", price: null },
  ] },
  { id: id("sig"), name: "Kababish Pizza", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 480 }, { label: "Medium", price: 880 }, { label: "Large", price: 1280 }, { label: "Extra Large", price: 1680 },
  ] },
  { id: id("sig"), name: "Deep Dish Pizza", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 480 }, { label: "Medium", price: 880 }, { label: "Large", price: 1280 }, { label: "Extra Large", price: 1680 },
  ] },
  { id: id("sig"), name: "Ranch Pizza", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 430 }, { label: "Medium", price: 750 }, { label: "Large", price: 1150 }, { label: "Extra Large", price: 1450 },
  ] },
  { id: id("sig"), name: "Malai Boti Pizza", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 430 }, { label: "Medium", price: 750 }, { label: "Large", price: 1150 }, { label: "Extra Large", price: 1450 },
  ] },
  { id: id("sig"), name: "Special Afghani Pizza", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 400 }, { label: "Medium", price: 700 }, { label: "Large", price: 1100 }, { label: "Extra Large", price: 1400 },
  ] },
  { id: id("sig"), name: "Kabab Stuff Pizza", category: "Signature Pizzas", sizes: [
    { label: "Small", price: 400 }, { label: "Medium", price: 700 }, { label: "Large", price: 1100 }, { label: "Extra Large", price: 1400 },
  ] },
  { id: id("sig"), name: "Cheese Stuff Pizza", category: "Signature Pizzas", sizes: [
    { label: "Small", price: null }, { label: "Medium", price: null }, { label: "Large", price: 1250 }, { label: "Extra Large", price: 1550 },
  ] },

  // ---------------- Appetizers ----------------
  { id: id("app"), name: "Creamy Pasta (Half)", category: "Appetizers", price: 380 },
  { id: id("app"), name: "Creamy Pasta (Full)", category: "Appetizers", price: 680 },
  { id: id("app"), name: "Lasagna (Half)", category: "Appetizers", price: 400 },
  { id: id("app"), name: "Lasagna (Full)", category: "Appetizers", price: 750 },
  { id: id("app"), name: "Twister Roll", category: "Appetizers", price: 300 },
  { id: id("app"), name: "Lava Cake", category: "Appetizers", price: 300 },
  { id: id("app"), name: "Wings Plain (Baked)", category: "Appetizers", price: 450 },
  { id: id("app"), name: "Wings BBQ (Baked) 6 Piece", category: "Appetizers", price: 450 },
  { id: id("app"), name: "Wings Plain (Baked) 12 Piece", category: "Appetizers", price: 850 },
  { id: id("app"), name: "Wings BBQ (Baked) 12 Piece", category: "Appetizers", price: 850 },

  // ---------------- Beverages ----------------
  { id: id("bev"), name: "345ml Cold Drink", category: "Beverages", price: 90 },
  { id: id("bev"), name: "500ml Cold Drink", category: "Beverages", price: 120 },
  { id: id("bev"), name: "1 Liter Cold Drink", category: "Beverages", price: 180 },
  { id: id("bev"), name: "1.5 Liter Cold Drink", category: "Beverages", price: 250 },

  // ---------------- Sandwiches ----------------
  { id: id("sand"), name: "Mexican Sandwich (Signature)", category: "Sandwiches", price: 490 },
  { id: id("sand"), name: "Mexican Sandwich (Spicy)", category: "Sandwiches", price: 490 },

  // ---------------- Rolls ----------------
  { id: id("roll"), name: "Cheezistaan Special", category: "Rolls", price: 250 },
  { id: id("roll"), name: "Peri Peri", category: "Rolls", price: 250 },
  { id: id("roll"), name: "Mayo Roll", category: "Rolls", price: 250 },
  { id: id("roll"), name: "Sriracha Roll", category: "Rolls", price: 250 },
  { id: id("roll"), name: "Kababish Roll", category: "Rolls", price: 280 },
  { id: id("roll"), name: "Malai Boti Roll", category: "Rolls", price: 280 },

  // ---------------- Water ----------------
  { id: id("water"), name: "Water (Small)", category: "Water", price: 60 },
  { id: id("water"), name: "Water (Large)", category: "Water", price: 120 },

  // ---------------- Dip Sauces (no listed prices — partial list) ----------------
  { id: id("dip"), name: "Thousand Island", category: "Dip Sauces", note: "Ask staff for price" },
  { id: id("dip"), name: "Peri Peri", category: "Dip Sauces", note: "Ask staff for price" },
  { id: id("dip"), name: "Siracha", category: "Dip Sauces", note: "Ask staff for price" },
  { id: id("dip"), name: "Creamy Mayo", category: "Dip Sauces", note: "Ask staff for price" },
  { id: id("dip"), name: "Dynamite", category: "Dip Sauces", note: "Ask staff for price" },
  { id: id("dip"), name: "French", category: "Dip Sauces", note: "Ask staff for price" },
];

export const BUSINESS = {
  name: "Cheezistaan",
  tagline: "Fresh, Cheesy & Irresistible",
  phone: "+92 300 7095052",
  phoneRaw: "+923007095052",
  whatsapp: "923007095052",
  address: "Alamdar Chowk, Main St, Abdullah Valley, Qasimabad, Hyderabad, Pakistan",
  hours: "6:00 PM – 4:30 AM (Daily)",
  rating: 4.8,
  reviews: 138,
};
