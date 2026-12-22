// FOODZO Smart Food Ordering System - Central Data Storage & Mock Database
// Built with LocalStorage for high-fidelity interactive prototyping

const FOODZO_STORAGE_KEYS = {
  MENU: 'foodzo_menu_items_v2',
  CATEGORIES: 'foodzo_categories_v2',
  CART: 'foodzo_cart_v2',
  ORDERS: 'foodzo_orders_v2',
  CURRENT_USER: 'foodzo_current_user_v2',
  TABLE_SESSION: 'foodzo_table_session',
  TABLES: 'foodzo_tables_list_v3' // v3 for 8 Tables setup
};

// Initial Seed Data - Authentic & Premium Indian Restaurant Menu Items
const DEFAULT_CATEGORIES = [
  { id: 'all', name: 'All Dishes', icon: '🍽️' },
  { id: 'thali', name: 'Royal Indian Thali', icon: '🍛' },
  { id: 'starters', name: 'Tandoori & Starters', icon: '🍢' },
  { id: 'mains', name: 'Signature Curries & Gravies', icon: '🥘' },
  { id: 'biryani', name: 'Dum Biryani & Breads', icon: '🍚' },
  { id: 'desserts', name: 'Mithai & Shahi Desserts', icon: '🍨' },
  { id: 'beverages', name: 'Desi Lassi & Beverages', icon: '🥤' }
];

const DEFAULT_MENU_ITEMS = [
  {
    id: 'fz-101',
    name: 'Maharaja Special Shahi Thali',
    category: 'thali',
    price: 380,
    prepTime: '20 mins',
    prepMinutes: 20,
    calories: '850 kcal',
    rating: 4.9,
    reviewsCount: 312,
    isBestseller: true,
    isChefSpecial: true,
    dietary: 'Veg',
    description: 'A grand feast featuring Paneer Butter Masala, Dal Makhani, Dum Aloo, fragrant Jeera Rice, 2 Butter Naan, Gulab Jamun, Boondi Raita, Roasted Papad and fresh mint chutney.',
    image: 'https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?auto=format&fit=crop&w=800&q=80',
    tags: ['Thali', 'Shahi', 'Traditional', 'Royal'],
    ingredients: ['Paneer Makhani', 'Slow Cooked Dal Makhani', 'Basmati Rice', 'Amul Butter Naan', 'Gulab Jamun']
  },
  {
    id: 'fz-102',
    name: 'Old Delhi Butter Chicken with Butter Naan',
    category: 'mains',
    price: 360,
    prepTime: '18 mins',
    prepMinutes: 18,
    calories: '720 kcal',
    rating: 4.9,
    reviewsCount: 420,
    isBestseller: true,
    isChefSpecial: true,
    dietary: 'Non-Veg',
    description: 'Tandoor roasted tender chicken simmered in rich, velvety makhani gravy enriched with fresh cream, kasuri methi, and slow-churned butter.',
    image: 'https://images.unsplash.com/photo-1588166524941-3bf61a9c41db?auto=format&fit=crop&w=800&q=80',
    tags: ['ButterChicken', 'OldDelhi', 'RichCurry'],
    ingredients: ['Tandoori Chicken', 'Fresh Tomato Puree', 'Cashew Paste', 'Kasuri Methi', 'Desi Butter']
  },
  {
    id: 'fz-103',
    name: 'Hyderabadi Dum Chicken Biryani Handi',
    category: 'biryani',
    price: 340,
    prepTime: '22 mins',
    prepMinutes: 22,
    calories: '680 kcal',
    rating: 5.0,
    reviewsCount: 510,
    isBestseller: true,
    isChefSpecial: true,
    dietary: 'Non-Veg',
    description: 'Authentic layered kachhi dum biryani cooked in sealed clay pot with long-grain aged basmati rice, saffron, kewra water, and succulent marinated chicken pieces. Served with Mirchi ka Salan.',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=800&q=80',
    tags: ['Biryani', 'Hyderabadi', 'ClayPotDum'],
    ingredients: ['Aged Basmati Rice', 'Kashmiri Saffron', 'Marinated Chicken', 'Caramelized Crispy Onions', 'Mint']
  },
  {
    id: 'fz-104',
    name: 'Tandoori Paneer Tikka Angara',
    category: 'starters',
    price: 260,
    prepTime: '15 mins',
    prepMinutes: 15,
    calories: '420 kcal',
    rating: 4.8,
    reviewsCount: 195,
    isBestseller: true,
    isChefSpecial: false,
    dietary: 'Veg',
    description: 'Char-grilled cottage cheese cubes marinated in spiced mustard oil, hung curd, ajwain and crushed spices, cooked on clay tandoor skewers with bell peppers and onions.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=800&q=80',
    tags: ['Tandoori', 'Paneer', 'Smoky'],
    ingredients: ['Fresh Malai Paneer', 'Hung Curd', 'Mustard Oil', 'Ajwain', 'Tandoori Masala']
  },
  {
    id: 'fz-105',
    name: 'Slow-Cooked Dal Makhani Bukhara',
    category: 'mains',
    price: 240,
    prepTime: '15 mins',
    prepMinutes: 15,
    calories: '490 kcal',
    rating: 4.9,
    reviewsCount: 280,
    isBestseller: true,
    isChefSpecial: true,
    dietary: 'Veg',
    description: 'Traditional black urad lentils and kidney beans slow-cooked overnight over glowing embers for 24 hours, finished with churned white butter and rich dairy cream.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=800&q=80',
    tags: ['DalMakhani', 'SlowCooked', 'Creamy'],
    ingredients: ['Whole Black Urad', 'Rajma', 'Overnight Slow Flame', 'Makhan', 'Fresh Cream']
  },
  {
    id: 'fz-106',
    name: 'Amritsari Crispy Fish Fry',
    category: 'starters',
    price: 320,
    prepTime: '12 mins',
    prepMinutes: 12,
    calories: '390 kcal',
    rating: 4.8,
    reviewsCount: 140,
    isBestseller: false,
    isChefSpecial: true,
    dietary: 'Non-Veg',
    description: 'Succulent river sole fillets marinated in carom seeds, ginger-garlic and gram flour batter, fried to golden crisp perfection. Sprinkled with spicy chaat masala.',
    image: 'https://images.unsplash.com/photo-1599488615731-7e5c2823ff28?auto=format&fit=crop&w=800&q=80',
    tags: ['Amritsari', 'CrispyFish', 'Punjabi'],
    ingredients: ['Fresh Fish Fillet', 'Ajwain', 'Besan Batter', 'Chilli Garlic', 'Lemon Chutney']
  },
  {
    id: 'fz-107',
    name: 'Paneer Lababdar with Garlic Naan',
    category: 'mains',
    price: 290,
    prepTime: '16 mins',
    prepMinutes: 16,
    calories: '560 kcal',
    rating: 4.8,
    reviewsCount: 185,
    isBestseller: false,
    isChefSpecial: false,
    dietary: 'Veg',
    description: 'Soft cottage cheese chunks cooked in rich creamy onion tomato gravy with grated paneer and freshly pounded whole aromatic spices.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=800&q=80',
    tags: ['PaneerLababdar', 'Curry', 'DesiStyle'],
    ingredients: ['Fresh Paneer', 'Cashew Tomato Gravy', 'Grated Cheese', 'Cardamom', 'Cream']
  },
  {
    id: 'fz-108',
    name: 'Subz Dum Biryani Handi',
    category: 'biryani',
    price: 270,
    prepTime: '20 mins',
    prepMinutes: 20,
    calories: '510 kcal',
    rating: 4.7,
    reviewsCount: 165,
    isBestseller: false,
    isChefSpecial: false,
    dietary: 'Veg',
    description: 'Handpicked fresh garden vegetables, paneer cubes, and basmati rice slow dum cooked with whole garam masalas, kewra water and fried golden onions.',
    image: 'https://images.unsplash.com/photo-1642821373181-696a54913e9a?auto=format&fit=crop&w=800&q=80',
    tags: ['VegBiryani', 'DumHandi', 'Aromatic'],
    ingredients: ['Basmati Rice', 'Seasonal Veggies', 'Paneer', 'Brown Onions', 'Kewra & Saffron']
  },
  {
    id: 'fz-109',
    name: 'Shahi Angoori Gulab Jamun (2 Pcs)',
    category: 'desserts',
    price: 110,
    prepTime: '5 mins',
    prepMinutes: 5,
    calories: '320 kcal',
    rating: 4.9,
    reviewsCount: 380,
    isBestseller: true,
    isChefSpecial: false,
    dietary: 'Veg',
    description: 'Warm, melt-in-mouth soft khoya dumplings soaked in fragrant cardamom and rose sugar syrup, garnished with crushed Iranian pistachios.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&w=800&q=80',
    tags: ['GulabJamun', 'Mithai', 'WarmSweet'],
    ingredients: ['Pure Khoya (Mawa)', 'Rose Water Sugar Syrup', 'Cardamom', 'Roasted Pistachio']
  },
  {
    id: 'fz-110',
    name: 'Kesar Pista Rasmalai Bowl (2 Pcs)',
    category: 'desserts',
    price: 130,
    prepTime: '5 mins',
    prepMinutes: 5,
    calories: '280 kcal',
    rating: 4.9,
    reviewsCount: 290,
    isBestseller: true,
    isChefSpecial: true,
    dietary: 'Veg',
    description: 'Spongy chhena discs gently poached and soaked in chilled, thickened saffron and cardamom-infused rabdi milk, topped with sliced almonds.',
    image: 'https://images.unsplash.com/photo-1541781774459-bb2af2f05b55?auto=format&fit=crop&w=800&q=80',
    tags: ['Rasmalai', 'Kesar', 'ChilledSweet'],
    ingredients: ['Chhena', 'Thickened Saffron Milk', 'Kashmiri Kesar', 'Pistachios & Almonds']
  },
  {
    id: 'fz-111',
    name: 'Special Amritsari Kulhad Masala Chaas / Lassi',
    category: 'beverages',
    price: 90,
    prepTime: '5 mins',
    prepMinutes: 5,
    calories: '180 kcal',
    rating: 4.9,
    reviewsCount: 320,
    isBestseller: true,
    isChefSpecial: true,
    dietary: 'Veg',
    description: 'Thick, creamy slow-churned sweet Punjabi lassi served in an authentic earthen clay kulhad with fresh malai layer and slivered dry fruits.',
    image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?auto=format&fit=crop&w=800&q=80',
    tags: ['Lassi', 'Kulhad', 'DesiDrink', 'Refreshing'],
    ingredients: ['Fresh Curd (Dahi)', 'Malai Topping', 'Cardamom', 'Pistachio Flakes']
  },
  {
    id: 'fz-112',
    name: 'Nimbu Shikanji / Masala Soda',
    category: 'beverages',
    price: 70,
    prepTime: '4 mins',
    prepMinutes: 4,
    calories: '80 kcal',
    rating: 4.8,
    reviewsCount: 190,
    isBestseller: false,
    isChefSpecial: false,
    dietary: 'Veg',
    description: 'Street-style zesty fresh lemon drink brewed with roasted cumin (bhuna jeera), black salt, fresh mint leaves and sparkling soda water.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&w=800&q=80',
    tags: ['Shikanji', 'MasalaSoda', 'Digestive'],
    ingredients: ['Fresh Lemon', 'Bhuna Jeera Powder', 'Kala Namak', 'Mint', 'Chilled Soda']
  }
];

// EXACT 8 TABLES SETUP:
// Table 01-04: 2 Persons (4 tables)
// Table 05-06: 4 Persons (2 tables)
// Table 07-08: 6 Persons (2 tables)
const DEFAULT_TABLES = [
  { id: 'T-01', tableNumber: '01', capacity: 2, section: 'Cozy Corner / Window', status: 'Available' },
  { id: 'T-02', tableNumber: '02', capacity: 2, section: 'Cozy Corner / Window', status: 'Occupied' },
  { id: 'T-03', tableNumber: '03', capacity: 2, section: 'Courtyard Seating', status: 'Available' },
  { id: 'T-04', tableNumber: '04', capacity: 2, section: 'Courtyard Seating', status: 'Available' },
  { id: 'T-05', tableNumber: '05', capacity: 4, section: 'Family Dining Hall', status: 'Available' },
  { id: 'T-06', tableNumber: '06', capacity: 4, section: 'Family Dining Hall', status: 'Reserved' },
  { id: 'T-07', tableNumber: '07', capacity: 6, section: 'Royal Baithak (Large)', status: 'Available' },
  { id: 'T-08', tableNumber: '08', capacity: 6, section: 'Royal Baithak (Large)', status: 'Available' }
];

// Seed Initial Orders in INR
const DEFAULT_ORDERS = [
  {
    orderId: 'FZ-9821',
    orderType: 'Dine-In',
    tableNumber: '02',
    customerName: 'Rahul Sharma',
    customerPhone: '+91 98765 43210',
    customerEmail: 'rahul.s@example.in',
    createdAt: new Date(Date.now() - 1000 * 60 * 18).toISOString(),
    status: 'Preparing',
    paymentMethod: 'UPI / Google Pay (Simulated)',
    paymentStatus: 'Paid',
    estimatedPrepMins: 20,
    items: [
      { id: 'fz-101', name: 'Maharaja Special Shahi Thali', price: 380, quantity: 2, instructions: 'Extra ghee on roti please' },
      { id: 'fz-111', name: 'Special Amritsari Kulhad Masala Chaas / Lassi', price: 90, quantity: 2, instructions: 'Less sweet' }
    ],
    subtotal: 940,
    tax: 47,
    serviceCharge: 30,
    total: 1017,
    timeline: [
      { status: 'Order Placed', time: '18 mins ago', note: 'Order sent to FOODZO Smart Kitchen' },
      { status: 'Preparing', time: '14 mins ago', note: 'Chef began preparing Fresh Roti & Gravy' }
    ]
  },
  {
    orderId: 'FZ-9820',
    orderType: 'Dine-In',
    tableNumber: '06',
    customerName: 'Priya Verma',
    customerPhone: '+91 98111 22334',
    customerEmail: 'priya.verma@example.in',
    createdAt: new Date(Date.now() - 1000 * 60 * 32).toISOString(),
    status: 'Ready',
    paymentMethod: 'Credit / Debit Card (Simulated)',
    paymentStatus: 'Paid',
    estimatedPrepMins: 18,
    items: [
      { id: 'fz-102', name: 'Old Delhi Butter Chicken with Butter Naan', price: 360, quantity: 1, instructions: 'Crisp naan' },
      { id: 'fz-109', name: 'Shahi Angoori Gulab Jamun (2 Pcs)', price: 110, quantity: 1, instructions: 'Serve hot' }
    ],
    subtotal: 470,
    tax: 23.5,
    serviceCharge: 20,
    total: 513.5,
    timeline: [
      { status: 'Order Placed', time: '32 mins ago', note: 'Customer ordered via Table 06 QR' },
      { status: 'Preparing', time: '28 mins ago', note: 'Curry cooking in progress' },
      { status: 'Ready', time: '5 mins ago', note: 'Ready at kitchen counter, waiting for server' }
    ]
  },
  {
    orderId: 'FZ-9819',
    orderType: 'Takeaway',
    tableNumber: null,
    customerName: 'Amit Patel',
    customerPhone: '+91 97234 56789',
    customerEmail: 'amit.patel@example.in',
    createdAt: new Date(Date.now() - 1000 * 60 * 50).toISOString(),
    status: 'Served',
    paymentMethod: 'Cash at Counter (Simulated)',
    paymentStatus: 'Paid',
    estimatedPrepMins: 15,
    items: [
      { id: 'fz-103', name: 'Hyderabadi Dum Chicken Biryani Handi', price: 340, quantity: 2, instructions: 'Extra salan and raita' }
    ],
    subtotal: 680,
    tax: 34,
    serviceCharge: 20,
    total: 734,
    timeline: [
      { status: 'Order Placed', time: '50 mins ago', note: 'Takeaway parcel order' },
      { status: 'Preparing', time: '45 mins ago', note: 'Dum handi packed' },
      { status: 'Ready', time: '28 mins ago', note: 'Packed with cutlery' },
      { status: 'Served', time: '20 mins ago', note: 'Customer received parcel at counter' }
    ]
  }
];

// Initialize Storage if empty
function initializeStorage() {
  if (!localStorage.getItem(FOODZO_STORAGE_KEYS.MENU)) {
    localStorage.setItem(FOODZO_STORAGE_KEYS.MENU, JSON.stringify(DEFAULT_MENU_ITEMS));
  }
  if (!localStorage.getItem(FOODZO_STORAGE_KEYS.CATEGORIES)) {
    localStorage.setItem(FOODZO_STORAGE_KEYS.CATEGORIES, JSON.stringify(DEFAULT_CATEGORIES));
  }
  if (!localStorage.getItem(FOODZO_STORAGE_KEYS.TABLES)) {
    localStorage.setItem(FOODZO_STORAGE_KEYS.TABLES, JSON.stringify(DEFAULT_TABLES));
  }
  if (!localStorage.getItem(FOODZO_STORAGE_KEYS.ORDERS)) {
    localStorage.setItem(FOODZO_STORAGE_KEYS.ORDERS, JSON.stringify(DEFAULT_ORDERS));
  }
  if (!localStorage.getItem(FOODZO_STORAGE_KEYS.CART)) {
    localStorage.setItem(FOODZO_STORAGE_KEYS.CART, JSON.stringify([]));
  }
}

// Data Helper Functions
const FoodzoDB = {
  formatPrice: (amount) => {
    return '₹' + Number(amount).toLocaleString('en-IN', { maximumFractionDigits: 2, minimumFractionDigits: 0 });
  },

  getMenu: () => {
    initializeStorage();
    try {
      return JSON.parse(localStorage.getItem(FOODZO_STORAGE_KEYS.MENU)) || DEFAULT_MENU_ITEMS;
    } catch (e) {
      return DEFAULT_MENU_ITEMS;
    }
  },
  getMenuItem: (id) => {
    const menu = FoodzoDB.getMenu();
    return menu.find(item => item.id === id);
  },
  saveMenu: (items) => {
    localStorage.setItem(FOODZO_STORAGE_KEYS.MENU, JSON.stringify(items));
    window.dispatchEvent(new Event('foodzo-menu-updated'));
    if (typeof syncToFirebase === 'function') syncToFirebase('menu', items);
  },
  addMenuItem: (item) => {
    const menu = FoodzoDB.getMenu();
    item.id = 'fz-' + Date.now().toString().slice(-4);
    menu.unshift(item);
    FoodzoDB.saveMenu(menu);
    return item;
  },
  updateMenuItem: (id, updatedFields) => {
    const menu = FoodzoDB.getMenu();
    const idx = menu.findIndex(i => i.id === id);
    if (idx !== -1) {
      menu[idx] = { ...menu[idx], ...updatedFields };
      FoodzoDB.saveMenu(menu);
      return menu[idx];
    }
    return null;
  },
  deleteMenuItem: (id) => {
    const menu = FoodzoDB.getMenu().filter(i => i.id !== id);
    FoodzoDB.saveMenu(menu);
  },

  getCategories: () => {
    initializeStorage();
    try {
      return JSON.parse(localStorage.getItem(FOODZO_STORAGE_KEYS.CATEGORIES)) || DEFAULT_CATEGORIES;
    } catch(e) {
      return DEFAULT_CATEGORIES;
    }
  },
  saveCategories: (cats) => {
    localStorage.setItem(FOODZO_STORAGE_KEYS.CATEGORIES, JSON.stringify(cats));
  },

  // Tables Management with ADD / EDIT / DELETE (Subtract) by Admin
  getTables: () => {
    initializeStorage();
    try {
      return JSON.parse(localStorage.getItem(FOODZO_STORAGE_KEYS.TABLES)) || DEFAULT_TABLES;
    } catch(e) {
      return DEFAULT_TABLES;
    }
  },
  saveTables: (tables) => {
    localStorage.setItem(FOODZO_STORAGE_KEYS.TABLES, JSON.stringify(tables));
    window.dispatchEvent(new Event('foodzo-tables-updated'));
  },
  addTable: (tableData) => {
    const tables = FoodzoDB.getTables();
    const tableNum = (tableData.tableNumber || (tables.length + 1)).toString().padStart(2, '0');
    const newTable = {
      id: `T-${tableNum}`,
      tableNumber: tableNum,
      capacity: parseInt(tableData.capacity) || 2,
      section: tableData.section || 'Dining Area',
      status: tableData.status || 'Available'
    };
    tables.push(newTable);
    // Sort by table number
    tables.sort((a, b) => parseInt(a.tableNumber) - parseInt(b.tableNumber));
    FoodzoDB.saveTables(tables);
    return newTable;
  },
  updateTable: (tableNum, updatedFields) => {
    const tables = FoodzoDB.getTables();
    const cleanNum = tableNum.toString().padStart(2, '0');
    const idx = tables.findIndex(t => t.tableNumber === cleanNum);
    if (idx !== -1) {
      tables[idx] = { ...tables[idx], ...updatedFields };
      FoodzoDB.saveTables(tables);
      return tables[idx];
    }
    return null;
  },
  deleteTable: (tableNum) => {
    let tables = FoodzoDB.getTables();
    const cleanNum = tableNum.toString().padStart(2, '0');
    tables = tables.filter(t => t.tableNumber !== cleanNum);
    FoodzoDB.saveTables(tables);
    return tables;
  },
  updateTableStatus: (tableNum, status) => {
    const tables = FoodzoDB.getTables();
    const cleanNum = tableNum.toString().padStart(2, '0');
    const t = tables.find(item => item.tableNumber === cleanNum);
    if (t) {
      t.status = status;
      FoodzoDB.saveTables(tables);
    }
  },

  // Active Dine-in Table Session
  getTableSession: () => {
    const urlParams = new URLSearchParams(window.location.search);
    const urlTable = urlParams.get('table');
    if (urlTable) {
      const formatted = urlTable.toString().padStart(2, '0');
      FoodzoDB.setTableSession(formatted);
      return formatted;
    }
    return localStorage.getItem(FOODZO_STORAGE_KEYS.TABLESESSION) || sessionStorage.getItem('foodzo_current_table') || null;
  },
  setTableSession: (tableNum) => {
    if (!tableNum) {
      localStorage.removeItem(FOODZO_STORAGE_KEYS.TABLESESSION);
      sessionStorage.removeItem('foodzo_current_table');
      return;
    }
    const cleanNum = tableNum.toString().replace(/[^0-9]/g, '').padStart(2, '0');
    localStorage.setItem(FOODZO_STORAGE_KEYS.TABLESESSION, cleanNum);
    sessionStorage.setItem('foodzo_current_table', cleanNum);
    window.dispatchEvent(new CustomEvent('foodzo-table-changed', { detail: { tableNumber: cleanNum } }));
  },
  clearTableSession: () => {
    localStorage.removeItem(FOODZO_STORAGE_KEYS.TABLESESSION);
    sessionStorage.removeItem('foodzo_current_table');
    window.dispatchEvent(new CustomEvent('foodzo-table-changed', { detail: { tableNumber: null } }));
  },

  // Cart Management
  getCart: () => {
    try {
      return JSON.parse(localStorage.getItem(FOODZO_STORAGE_KEYS.CART)) || [];
    } catch (e) {
      return [];
    }
  },
  saveCart: (cart) => {
    localStorage.setItem(FOODZO_STORAGE_KEYS.CART, JSON.stringify(cart));
    window.dispatchEvent(new CustomEvent('foodzo-cart-updated', { detail: { cart } }));
  },
  addToCart: (item, quantity = 1, instructions = '') => {
    const cart = FoodzoDB.getCart();
    const existingIndex = cart.findIndex(c => c.id === item.id && (c.instructions || '') === instructions);
    if (existingIndex > -1) {
      cart[existingIndex].quantity += quantity;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: Number(item.price),
        image: item.image,
        prepMinutes: item.prepMinutes || 15,
        prepTime: item.prepTime || '15 mins',
        quantity: quantity,
        instructions: instructions || ''
      });
    }
    FoodzoDB.saveCart(cart);
    return cart;
  },
  updateCartQuantity: (itemId, delta, instructions = '') => {
    let cart = FoodzoDB.getCart();
    const idx = cart.findIndex(c => c.id === itemId && (c.instructions || '') === instructions);
    if (idx !== -1) {
      cart[idx].quantity += delta;
      if (cart[idx].quantity <= 0) {
        cart.splice(idx, 1);
      }
    }
    FoodzoDB.saveCart(cart);
    return cart;
  },
  removeFromCart: (itemId, instructions = '') => {
    let cart = FoodzoDB.getCart();
    cart = cart.filter(c => !(c.id === itemId && (c.instructions || '') === instructions));
    FoodzoDB.saveCart(cart);
    return cart;
  },
  clearCart: () => {
    FoodzoDB.saveCart([]);
  },
  getCartTotals: () => {
    const cart = FoodzoDB.getCart();
    const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const tax = subtotal * 0.05; // 5% GST
    const serviceCharge = cart.length > 0 ? (subtotal > 500 ? 30 : 20) : 0;
    const total = subtotal + tax + serviceCharge;
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const maxPrepMinutes = cart.length > 0 ? Math.max(...cart.map(i => i.prepMinutes || 15)) : 0;

    return {
      subtotal: Math.round(subtotal * 100) / 100,
      tax: Math.round(tax * 100) / 100,
      serviceCharge: serviceCharge,
      total: Math.round(total * 100) / 100,
      totalItems,
      maxPrepMinutes: maxPrepMinutes + 5
    };
  },

  // Orders Management
  getOrders: () => {
    initializeStorage();
    try {
      return JSON.parse(localStorage.getItem(FOODZO_STORAGE_KEYS.ORDERS)) || DEFAULT_ORDERS;
    } catch (e) {
      return DEFAULT_ORDERS;
    }
  },
  saveOrders: (orders) => {
    localStorage.setItem(FOODZO_STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    window.dispatchEvent(new Event('foodzo-orders-updated'));
    if (typeof syncToFirebase === 'function') syncToFirebase('orders', orders);
  },
  createOrder: (orderPayload) => {
    const orders = FoodzoDB.getOrders();
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const newOrder = {
      orderId: `FZ-${randomSuffix}`,
      createdAt: new Date().toISOString(),
      status: 'Pending',
      timeline: [
        { status: 'Order Placed', time: 'Just now', note: 'Sent to FOODZO kitchen management' }
      ],
      ...orderPayload
    };
    orders.unshift(newOrder);
    FoodzoDB.saveOrders(orders);
    FoodzoDB.clearCart();

    if (newOrder.tableNumber) {
      FoodzoDB.updateTableStatus(newOrder.tableNumber, 'Occupied');
    }

    return newOrder;
  },
  updateOrderStatus: (orderId, newStatus, note = '') => {
    const orders = FoodzoDB.getOrders();
    const order = orders.find(o => o.orderId === orderId);
    if (order) {
      order.status = newStatus;
      const timeStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      order.timeline = order.timeline || [];
      order.timeline.unshift({
        status: newStatus,
        time: timeStr,
        note: note || `Order status updated to ${newStatus}`
      });
      FoodzoDB.saveOrders(orders);

      if (newStatus === 'Served' || newStatus === 'Completed') {
        if (order.tableNumber) {
          FoodzoDB.updateTableStatus(order.tableNumber, 'Available');
        }
      }
      return order;
    }
    return null;
  },
  getOrderById: (orderId) => {
    const orders = FoodzoDB.getOrders();
    return orders.find(o => o.orderId === orderId);
  },

  // Auth / User Simulation
  getCurrentUser: () => {
    try {
      return JSON.parse(localStorage.getItem(FOODZO_STORAGE_KEYS.CURRENT_USER));
    } catch(e) {
      return null;
    }
  },
  setCurrentUser: (user) => {
    if (!user) {
      localStorage.removeItem(FOODZO_STORAGE_KEYS.CURRENT_USER);
    } else {
      localStorage.setItem(FOODZO_STORAGE_KEYS.CURRENT_USER, JSON.stringify(user));
    }
    window.dispatchEvent(new CustomEvent('foodzo-auth-changed', { detail: { user } }));
  },
  logout: () => {
    FoodzoDB.setCurrentUser(null);
  },

  // Rule-Based Smart Recommendation Engine
  getRecommendations: (currentCartItems = [], limit = 3) => {
    const menu = FoodzoDB.getMenu();
    const cartIds = currentCartItems.map(c => c.id);
    const candidates = menu.filter(item => !cartIds.includes(item.id));

    const hasHeavyMain = currentCartItems.some(c => {
      const item = FoodzoDB.getMenuItem(c.id);
      return item && (item.category === 'mains' || item.category === 'thali' || item.category === 'biryani');
    });

    const hasDessert = currentCartItems.some(c => {
      const item = FoodzoDB.getMenuItem(c.id);
      return item && item.category === 'desserts';
    });

    let scored = candidates.map(item => {
      let score = 0;
      if (item.isBestseller) score += 3;
      if (item.isChefSpecial) score += 2;
      if (item.rating >= 4.8) score += 2;

      if (hasHeavyMain) {
        if (item.category === 'beverages') score += 5;
        if (item.category === 'desserts') score += 4;
      }
      if (!hasDessert && item.category === 'desserts') score += 3;
      if (currentCartItems.length === 0 && item.isBestseller) score += 5;

      return { item, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return scored.slice(0, limit).map(s => s.item);
  }
};

initializeStorage();
window.FoodzoDB = FoodzoDB;

// --- Firebase Realtime Database Live Sync ---
const FIREBASE_DB_URL = 'https://foodzo-order-default-rtdb.asia-southeast1.firebasedatabase.app';

async function syncToFirebase(key, data) {
  try {
    await fetch(`${FIREBASE_DB_URL}/${key}.json`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data)
    });
  } catch (err) {
    console.warn('Firebase sync write error:', err);
  }
}

async function syncFromFirebase() {
  try {
    const [menuRes, ordersRes] = await Promise.all([
      fetch(`${FIREBASE_DB_URL}/menu.json`),
      fetch(`${FIREBASE_DB_URL}/orders.json`)
    ]);

    if (menuRes.ok) {
      const remoteMenu = await menuRes.json();
      if (Array.isArray(remoteMenu) && remoteMenu.length > 0) {
        const localMenuStr = localStorage.getItem(FOODZO_STORAGE_KEYS.MENU);
        const remoteMenuStr = JSON.stringify(remoteMenu);
        if (localMenuStr !== remoteMenuStr) {
          localStorage.setItem(FOODZO_STORAGE_KEYS.MENU, remoteMenuStr);
          window.dispatchEvent(new Event('foodzo-menu-updated'));
        }
      } else if (remoteMenu === null) {
        // First-time seed: push local menu to Firebase
        syncToFirebase('menu', FoodzoDB.getMenu());
      }
    }

    if (ordersRes.ok) {
      const remoteOrders = await ordersRes.json();
      if (Array.isArray(remoteOrders)) {
        const localOrdersStr = localStorage.getItem(FOODZO_STORAGE_KEYS.ORDERS);
        const remoteOrdersStr = JSON.stringify(remoteOrders);
        if (localOrdersStr !== remoteOrdersStr) {
          localStorage.setItem(FOODZO_STORAGE_KEYS.ORDERS, remoteOrdersStr);
          window.dispatchEvent(new Event('foodzo-orders-updated'));
        }
      } else if (remoteOrders === null) {
        // First-time seed: push local orders to Firebase
        syncToFirebase('orders', FoodzoDB.getOrders());
      }
    }
  } catch (err) {
    // Offline or network error: silently fall back to localStorage
  }
}

// Initial sync + live polling every 3 seconds
syncFromFirebase();
setInterval(syncFromFirebase, 3000);
