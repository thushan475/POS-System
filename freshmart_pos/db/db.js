// ========================= GROCERY POS - DATABASE =========================

// ------------------------ Customer DB ------------------------------
let customer_db = [];

// ------------------------ Item DB (Pre-loaded Grocery Items) ------------------------------
let item_db = [
    { id: 'ITM001', name: 'Basmati Rice (1kg)',    price: 320.00, qty: 150, category: 'Grains' },
    { id: 'ITM002', name: 'White Sugar (1kg)',       price: 185.00, qty: 200, category: 'Sweeteners' },
    { id: 'ITM003', name: 'All Purpose Flour (1kg)', price: 210.00, qty: 120, category: 'Baking' },
    { id: 'ITM004', name: 'Coconut Oil (500ml)',     price: 490.00, qty: 80,  category: 'Oils' },
    { id: 'ITM005', name: 'Full Cream Milk (1L)',    price: 280.00, qty: 60,  category: 'Dairy' },
    { id: 'ITM006', name: 'Eggs (10 Pack)',           price: 390.00, qty: 90,  category: 'Dairy' },
    { id: 'ITM007', name: 'Red Lentils (500g)',       price: 145.00, qty: 110, category: 'Pulses' },
    { id: 'ITM008', name: 'Table Salt (500g)',         price: 95.00,  qty: 200, category: 'Condiments' },
];

// ------------------------ Order DB ------------------------------
let order_db = [];

// ------------------------ Order Counter ------------------------------
let order_counter = 1;

export { customer_db, item_db, order_db, order_counter };
