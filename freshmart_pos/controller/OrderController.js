// ========================= ORDER CONTROLLER =========================
import { addOrder, getAllOrders, cancelOrder } from '../model/OrderModel.js';
import { getAllCustomers, getCustomerById } from '../model/CustomerModel.js';
import { getAllItems, getItemById, reduceItemStock, restoreItemStock } from '../model/ItemModel.js';
import { loadItemTable } from './ItemController.js';

// In-memory cart for current order
let cart = [];

// ===================== INIT ORDER SECTION =====================
const initOrderSection = () => {
    cart = [];
    renderCart();

    // Populate customer dropdown
    const $cSelect = $('#order_customer_select');
    $cSelect.empty().append('<option value="">-- Select Customer --</option>');
    getAllCustomers().forEach(c => {
        $cSelect.append(`<option value="${c.id}">${c.id} — ${c.name}</option>`);
    });

    // Populate item dropdown
    const $iSelect = $('#order_item_select');
    $iSelect.empty().append('<option value="">-- Select Item --</option>');
    getAllItems().filter(i => i.qty > 0).forEach(i => {
        $iSelect.append(`<option value="${i.id}">${i.id} — ${i.name} (Rs. ${i.price.toFixed(2)}) [Stock: ${i.qty}]</option>`);
    });

    $('#order_qty_input').val(1);
    $('#order_grand_total').text('Rs. 0.00');
};

// ===================== RENDER CART TABLE =====================
const renderCart = () => {
    const $tbody = $('#cart_tbody');
    $tbody.empty();

    if (cart.length === 0) {
        $tbody.append('<tr><td colspan="5" class="text-center text-muted fst-italic">No items added yet</td></tr>');
        $('#order_grand_total').text('Rs. 0.00');
        return;
    }

    let grand = 0;
    cart.forEach((row, i) => {
        grand += row.subtotal;
        $tbody.append(`
            <tr>
                <td>${row.itemId}</td>
                <td>${row.itemName}</td>
                <td>${row.qty}</td>
                <td>Rs. ${row.unitPrice.toFixed(2)}</td>
                <td>Rs. ${row.subtotal.toFixed(2)}</td>
                <td><button class="btn btn-sm btn-outline-danger cart-remove-btn" data-index="${i}"><i class="bi bi-x-circle"></i></button></td>
            </tr>`);
    });

    $('#order_grand_total').text(`Rs. ${grand.toFixed(2)}`);
};

// ===================== ADD TO CART =====================
$('#add_to_cart_btn').on('click', () => {
    const itemId = $('#order_item_select').val();
    const qty    = parseInt($('#order_qty_input').val());

    if (!itemId) { Swal.fire({ icon: 'warning', title: 'Select an item first!', confirmButtonColor: '#2e7d32' }); return; }
    if (isNaN(qty) || qty < 1) { Swal.fire({ icon: 'warning', title: 'Enter a valid quantity (min 1)', confirmButtonColor: '#2e7d32' }); return; }

    const item = getItemById(itemId);

    // Check if already in cart
    const existing = cart.find(r => r.itemId === itemId);
    const cartQty  = existing ? existing.qty : 0;

    if (cartQty + qty > item.qty) {
        Swal.fire({ icon: 'error', title: 'Not enough stock!', text: `Available: ${item.qty - cartQty}`, confirmButtonColor: '#2e7d32' });
        return;
    }

    if (existing) {
        existing.qty      += qty;
        existing.subtotal  = existing.qty * existing.unitPrice;
    } else {
        cart.push({ itemId: item.id, itemName: item.name, qty, unitPrice: item.price, subtotal: qty * item.price });
    }

    renderCart();
});

// ===================== REMOVE FROM CART =====================
$(document).on('click', '.cart-remove-btn', function () {
    cart.splice($(this).data('index'), 1);
    renderCart();
});

// ===================== PLACE ORDER =====================
$('#place_order_btn').on('click', () => {
    const customerId = $('#order_customer_select').val();
    if (!customerId) { Swal.fire({ icon: 'warning', title: 'Select a customer!', confirmButtonColor: '#2e7d32' }); return; }
    if (cart.length === 0) { Swal.fire({ icon: 'warning', title: 'Cart is empty!', confirmButtonColor: '#2e7d32' }); return; }

    const customer  = getCustomerById(customerId);
    const grandTotal = cart.reduce((sum, r) => sum + r.subtotal, 0);

    Swal.fire({
        title: 'Confirm Order?',
        html: `Customer: <strong>${customer.name}</strong><br>Total: <strong>Rs. ${grandTotal.toFixed(2)}</strong>`,
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#2e7d32',
        confirmButtonText: 'Place Order'
    }).then(result => {
        if (result.isConfirmed) {
            // Reduce stock
            cart.forEach(row => reduceItemStock(row.itemId, row.qty));

            // Save order
            const orderId = addOrder(customerId, customer.name, [...cart], grandTotal);

            // Show receipt
            let itemRows = cart.map(r => `<tr><td>${r.itemName}</td><td>${r.qty}</td><td>Rs.${r.subtotal.toFixed(2)}</td></tr>`).join('');
            Swal.fire({
                title: `✅ Order Placed — ${orderId}`,
                html: `
                    <div class="text-start">
                        <p><strong>Customer:</strong> ${customer.name} (${customer.id})</p>
                        <table class="table table-sm">
                            <thead><tr><th>Item</th><th>Qty</th><th>Subtotal</th></tr></thead>
                            <tbody>${itemRows}</tbody>
                        </table>
                        <h5 class="text-end text-success fw-bold">Grand Total: Rs. ${grandTotal.toFixed(2)}</h5>
                    </div>`,
                confirmButtonColor: '#2e7d32',
                confirmButtonText: 'OK'
            });

            // Reset
            cart = [];
            renderCart();
            $('#order_customer_select').val('');
            initOrderSection();
            loadItemTable();   // ← item table stock refresh
            updateDashboard();
        }
    });
});

// ===================== ORDER HISTORY =====================
const loadOrderHistory = () => {
    const $tbody = $('#order_history_tbody');
    $tbody.empty();
    const orders = getAllOrders();

    if (orders.length === 0) {
        $tbody.append('<tr><td colspan="7" class="text-center text-muted fst-italic">No orders placed yet</td></tr>');
        return;
    }

    orders.slice().reverse().forEach(o => {
        const itemSummary = o.items.map(r => `${r.itemName} ×${r.qty}`).join(', ');
        $tbody.append(`
            <tr>
                <td><span class="pill pill-g">${o.orderId}</span></td>
                <td>${o.customerId}</td>
                <td>${o.customerName}</td>
                <td class="text-truncate" style="max-width:200px" title="${itemSummary}">${itemSummary}</td>
                <td class="fw-bold text-success">Rs. ${o.grandTotal.toFixed(2)}</td>
                <td><small>${o.date}</small></td>
                <td><button class="btn btn-sm btn-outline-danger order-rollback-btn" data-id="${o.orderId}" title="Rollback Order"><i class="bi bi-arrow-counterclockwise"></i> Rollback</button></td>
            </tr>`);
    });
};

// ===================== ROLLBACK ORDER =====================
$(document).on('click', '.order-rollback-btn', function () {
    const orderId = $(this).data('id');

    Swal.fire({
        title: 'Rollback Order?',
        html: `Order <strong>${orderId}</strong> cancel this order <br> Stock items restore .`,
        icon: 'warning',    
        showCancelButton: true,
        confirmButtonColor: '#d33',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, Rollback!',
        cancelButtonText: 'Cancel'
    }).then(result => {
        if (result.isConfirmed) {
            const cancelled = cancelOrder(orderId);
            if (cancelled) {
                // Restore stock for each item in the cancelled order
                cancelled.items.forEach(row => restoreItemStock(row.itemId, row.qty));

                loadOrderHistory();
                loadItemTable();
                updateDashboard();

                Swal.fire({
                    icon: 'success',
                    title: `Order ${orderId} Rolled Back!`,
                    text: 'Stock successfully restored.',
                    confirmButtonColor: '#2e7d32',
                    timer: 2500,
                    showConfirmButton: false
                });
            }
        }
    });
});

export { initOrderSection, loadOrderHistory };
