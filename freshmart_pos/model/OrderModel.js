// ========================= ORDER MODEL =========================
import { order_db } from '../db/db.js';

class Order {
    #orderId;
    #customerId;
    #customerName;
    #items;
    #grandTotal;
    #date;

    constructor(orderId, customerId, customerName, items, grandTotal) {
        this.#orderId      = orderId;
        this.#customerId   = customerId;
        this.#customerName = customerName;
        this.#items        = items;
        this.#grandTotal   = grandTotal;
        this.#date         = new Date().toLocaleString('en-LK');
    }

    get orderId()      { return this.#orderId; }
    get customerId()   { return this.#customerId; }
    get customerName() { return this.#customerName; }
    get items()        { return this.#items; }
    get grandTotal()   { return this.#grandTotal; }
    get date()         { return this.#date; }
}

// ---------- Generate Order ID ----------
const generateOrderId = () => {
    let num = order_db.length + 1;
    return 'ORD-' + String(num).padStart(4, '0');
};

// ---------- Add Order ----------
const addOrder = (customerId, customerName, items, grandTotal) => {
    let id = generateOrderId();
    order_db.push(new Order(id, customerId, customerName, items, grandTotal));
    return id;
};

// ---------- Get All Orders ----------
const getAllOrders = () => order_db;

// ---------- Rollback Order ----------
const cancelOrder = (orderId) => {
    const idx = order_db.findIndex(o => o.orderId === orderId);
    if (idx !== -1) {
        const order = order_db[idx];
        order_db.splice(idx, 1);
        return order; // return cancelled order so stock can be restored
    }
    return null;
};

export { addOrder, getAllOrders, generateOrderId, cancelOrder };
