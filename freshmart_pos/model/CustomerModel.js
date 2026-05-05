// ========================= CUSTOMER MODEL =========================
import { customer_db } from '../db/db.js';

class Customer {
    #id;
    #name;
    #contact;
    #address;

    constructor(id, name, contact, address) {
        this.#id  = id;
        this.#name    = name;
        this.#contact = contact;
        this.#address = address;
    }

    get id()      { return this.#id; }
    get name()    { return this.#name; }
    get contact() { return this.#contact; }
    get address() { return this.#address; }

    set name(v)    { this.#name = v; }
    set contact(v) { this.#contact = v; }
    set address(v) { this.#address = v; }
}

// ---------- Generate Customer ID ----------
const generateCustomerId = () => {
    let num = customer_db.length + 1;
    return 'CUS' + String(num).padStart(3, '0');
};

// ---------- Add ----------
const addCustomer = (name, contact, address) => {
    let id  = generateCustomerId();
    customer_db.push(new Customer(id, name, contact, address));
    return id;
};

// ---------- Update ----------
const updateCustomer = (id, name, contact, address) => {
    let obj = customer_db.find(c => c.id === id);
    if (obj) { obj.name = name; obj.contact = contact; obj.address = address; }
};

// ---------- Delete ----------
const deleteCustomer = (id) => {
    let idx = customer_db.findIndex(c => c.id === id);
    if (idx !== -1) customer_db.splice(idx, 1);
};

// ---------- Read All ----------
const getAllCustomers = () => customer_db;

// ---------- Read by ID ----------
const getCustomerById = (id) => customer_db.find(c => c.id === id);

// ---------- Read by Index ----------
const getCustomerByIndex = (index) => customer_db[index];

export { addCustomer, updateCustomer, deleteCustomer, getAllCustomers, getCustomerById, getCustomerByIndex, generateCustomerId };
