// ========================= ITEM MODEL =========================
import { item_db } from '../db/db.js';

class Item {
    #id;
    #name;
    #price;
    #qty;
    #category;

    constructor(id, name, price, qty, category) {
        this.#id       = id;
        this.#name     = name;
        this.#price    = price;
        this.#qty      = qty;
        this.#category = category;
    }

    get id()       { return this.#id; }
    get name()     { return this.#name; }
    get price()    { return this.#price; }
    get qty()      { return this.#qty; }
    get category() { return this.#category; }

    set name(v)     { this.#name = v; }
    set price(v)    { this.#price = v; }
    set qty(v)      { this.#qty = v; }
    set category(v) { this.#category = v; }
}

// ---------- Add ----------
const addItem = (id, name, price, qty, category) => {
    item_db.push(new Item(id, name, parseFloat(price), parseInt(qty), category));
};

// ---------- Update ----------
const updateItem = (id, name, price, qty, category) => {
    let obj = item_db.find(i => i.id === id);
    if (obj) { obj.name = name; obj.price = parseFloat(price); obj.qty = parseInt(qty); obj.category = category; }
};

// ---------- Delete ----------
const deleteItem = (id) => {
    let idx = item_db.findIndex(i => i.id === id);
    if (idx !== -1) item_db.splice(idx, 1);
};

// ---------- Reduce stock on order ----------
const reduceItemStock = (id, amount) => {
    let obj = item_db.find(i => i.id === id);
    if (obj) {
        let newQty = obj.qty - parseInt(amount);
        obj.qty = newQty;
    }
};

// ---------- Restore stock on rollback ----------
const restoreItemStock = (id, amount) => {
    let obj = item_db.find(i => i.id === id);
    if (obj) {
        obj.qty = parseInt(obj.qty) + parseInt(amount);
    }
};

export const updateStockAfterOrder = (itemId, orderQty) => {
    let item = item_db.find(i => i.id === itemId);
    if (item) {
        item.qty = parseInt(item.qty) - parseInt(orderQty);
    }
};

// ---------- Read All ----------
const getAllItems = () => item_db;

// ---------- Read by ID ----------
const getItemById = (id) => item_db.find(i => i.id === id);

// ---------- Read by Index ----------
const getItemByIndex = (index) => item_db[index];

export { addItem, updateItem, deleteItem, reduceItemStock, restoreItemStock, getAllItems, getItemById, getItemByIndex };
