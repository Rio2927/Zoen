import mockProducts from "./mockProducts.json";

const STORAGE_KEY = "zoen_mock_db";

const seedDb = () => ({
  products: [...mockProducts.mobiles, ...mockProducts.footwear],
  cart: [],
  orders: [],
  users: [
    { id: "usr-demo", email: "demo@zoen.store", password: "Demo@123", role: "user" },
  ],
  leads: [],
});

const loadDb = () => {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) {
    const seeded = seedDb();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
  try {
    return JSON.parse(raw);
  } catch (e) {
    const seeded = seedDb();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seeded));
    return seeded;
  }
};

const saveDb = (db) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
};

export const getProducts = () => {
  return loadDb().products;
};

export const getProductsByCategory = (category) => {
  const products = getProducts();
  return products.filter((p) => p.category === category);
};

export const getProductById = (id) => {
  return getProducts().find((p) => p.id === id);
};

export const addProduct = (product) => {
  const db = loadDb();
  const newProduct = {
    ...product,
    id: product.id || `${product.category?.toLowerCase() || "prd"}-${Date.now()}`,
    price: Number(product.price || 0),
    rating: Number(product.rating || 4.5),
    reviews: Number(product.reviews || 0),
  };
  db.products.unshift(newProduct);
  saveDb(db);
  return newProduct;
};

export const deleteProduct = ({ brand, model, release_date }) => {
  const db = loadDb();
  const before = db.products.length;
  db.products = db.products.filter(
    (p) => !(p.brand === brand && p.model === model && String(p.release_date) === String(release_date))
  );
  saveDb(db);
  return db.products.length !== before;
};

export const getCart = () => loadDb().cart;

export const getCartItems = () => {
  const db = loadDb();
  return db.cart
    .map((item) => {
      const product = db.products.find((p) => p.id === item.productId);
      if (!product) return null;
      return {
        ...product,
        qty: item.qty,
        lineTotal: item.qty * product.price,
      };
    })
    .filter(Boolean);
};

export const addToCart = (productId, qty = 1) => {
  const db = loadDb();
  const existing = db.cart.find((c) => c.productId === productId);
  if (existing) {
    existing.qty += qty;
  } else {
    db.cart.push({ productId, qty });
  }
  saveDb(db);
};

export const removeFromCart = (productId) => {
  const db = loadDb();
  db.cart = db.cart.filter((c) => c.productId !== productId);
  saveDb(db);
};

export const clearCart = () => {
  const db = loadDb();
  db.cart = [];
  saveDb(db);
};

export const getOrders = () => loadDb().orders;

export const placeOrder = () => {
  const db = loadDb();
  const items = getCartItems();
  const total = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const order = {
    id: `ZO-${Math.floor(1000 + Math.random() * 9000)}`,
    date: new Date().toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }),
    status: "Processing",
    items,
    total,
  };
  db.orders.unshift(order);
  db.cart = [];
  saveDb(db);
  return order;
};

export const addLead = ({ email, phone }) => {
  const db = loadDb();
  db.leads.unshift({
    id: `lead-${Date.now()}`,
    email,
    phone,
    createdAt: new Date().toISOString(),
  });
  saveDb(db);
};

export const signUp = ({ email, password }) => {
  const db = loadDb();
  const exists = db.users.find((u) => u.email === email);
  if (exists) {
    return { ok: false, message: "User already exists" };
  }
  const user = { id: `usr-${Date.now()}`, email, password, role: "user" };
  db.users.push(user);
  saveDb(db);
  return { ok: true, message: "Account created" };
};

export const login = ({ email, password }) => {
  const db = loadDb();
  const user = db.users.find((u) => u.email === email && u.password === password);
  if (!user) {
    return { ok: false, message: "Invalid credentials" };
  }
  return { ok: true, token: `mock-token-${user.id}`, user };
};
