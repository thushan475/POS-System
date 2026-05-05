// ========================= ITEM CONTROLLER =========================
import { addItem, updateItem, deleteItem, getAllItems, getItemById } from '../model/ItemModel.js';
import { validateItemCode, validateNotEmpty, validatePrice, validateQty } from '../utils/validate.js';

// ---------- Auto-Generate Item ID ----------
const generateItemId = () => {
    const items = getAllItems();
    let maxNum = 0;
    items.forEach(item => {
        const match = item.id.match(/^ITM(\d+)$/i);
        if (match) {
            const num = parseInt(match[1]);
            if (num > maxNum) maxNum = num;
        }
    });
    return 'ITM' + String(maxNum + 1).padStart(3, '0');
};

$('#item_id_auto_btn').on('click', () => {
    const newId = generateItemId();
    $('#item_id').val(newId).removeClass('is-invalid').addClass('is-valid');
});

// ---------- Load Table ----------
const loadItemTable = () => {
    const $tbody = $('#item_tbody');
    $tbody.empty();
    getAllItems().forEach((item, i) => {
        const stockBadge = item.qty > 20
            ? `<span class="pill pill-g">${item.qty}</span>`
            : item.qty > 0
            ? `<span class="pill pill-a">${item.qty}</span>`
            : `<span class="pill pill-r">Out</span>`;

        $tbody.append(`
            <tr data-index="${i}">
                <td>${item.id}</td>
                <td>${item.name}</td>
                <td>${item.category}</td>
                <td>Rs. ${item.price.toFixed(2)}</td>
                <td>${stockBadge}</td>
                <td>
                    <button class="btn-icon item-edit-btn" data-id="${item.id}"><i class="bi bi-pencil"></i></button>
                    <button class="btn-icon del item-del-btn" data-id="${item.id}"><i class="bi bi-trash"></i></button>
                </td>
            </tr>`);
    });
};

// ---------- Clear Form ----------
const clearItemForm = () => {
    ['#item_name', '#item_price', '#item_qty', '#item_category'].forEach(sel => {
        $(sel).val('').removeClass('is-invalid is-valid');
    });
    $('#item_id').val('').removeClass('is-invalid is-valid');
    // Auto-generate a new ID just like customer ID does
    const newId = generateItemId();
    $('#item_id').val(newId).addClass('is-valid');
};

// ---------- Validate ----------
const validateItemForm = () => {
    let valid = true;

    const checks = [
        { sel: '#item_id',       fn: validateItemCode,  val: $('#item_id').val() },
        { sel: '#item_name',     fn: validateNotEmpty,  val: $('#item_name').val() },
        { sel: '#item_price',    fn: validatePrice,     val: $('#item_price').val() },
        { sel: '#item_qty',      fn: validateQty,       val: $('#item_qty').val() },
        { sel: '#item_category', fn: validateNotEmpty,  val: $('#item_category').val() },
    ];

    checks.forEach(({ sel, fn, val }) => {
        if (fn(val)) { $(sel).removeClass('is-invalid').addClass('is-valid'); }
        else         { $(sel).removeClass('is-valid').addClass('is-invalid'); valid = false; }
    });

    return valid;
};

// ---------- Save ----------
$('#item_save_btn').on('click', () => {
    if (!validateItemForm()) {
        Swal.fire({ icon: 'warning', title: 'Invalid Input', text: 'Check all fields are correct.', confirmButtonColor: '#2e7d32' });
        return;
    }
    const id = $('#item_id').val().trim().toUpperCase();
    if (getItemById(id)) {
        Swal.fire({ icon: 'error', title: 'Item Code already exists!', confirmButtonColor: '#2e7d32' });
        return;
    }
    addItem(id, $('#item_name').val().trim(), $('#item_price').val(), $('#item_qty').val(), $('#item_category').val().trim());
    loadItemTable();
    clearItemForm();
    Swal.fire({ icon: 'success', title: 'Item Added!', confirmButtonColor: '#2e7d32', timer: 2000, showConfirmButton: false });
    updateDashboard();
});

// ---------- Update ----------
$('#item_update_btn').on('click', () => {
    const id = $('#item_id').val().trim().toUpperCase();
    if (!id || !getItemById(id)) {
        Swal.fire({ icon: 'info', title: 'Select an item from the table first.', confirmButtonColor: '#2e7d32' });
        return;
    }
    if (!validateItemForm()) { Swal.fire({ icon: 'warning', title: 'Invalid Input', confirmButtonColor: '#2e7d32' }); return; }

    updateItem(id, $('#item_name').val().trim(), $('#item_price').val(), $('#item_qty').val(), $('#item_category').val().trim());
    loadItemTable();
    clearItemForm();
    Swal.fire({ icon: 'success', title: 'Item Updated!', confirmButtonColor: '#2e7d32', timer: 2000, showConfirmButton: false });
});

// ---------- Delete ----------
$(document).on('click', '.item-del-btn', function () {
    const id = $(this).data('id');
    Swal.fire({
        title: 'Delete Item?', text: `${id} will be removed from inventory.`, icon: 'warning',
        showCancelButton: true, confirmButtonColor: '#d33', cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, delete!'
    }).then(result => {
        if (result.isConfirmed) {
            deleteItem(id);
            loadItemTable();
            clearItemForm();
            Swal.fire({ icon: 'success', title: 'Deleted!', confirmButtonColor: '#2e7d32', timer: 1500, showConfirmButton: false });
            updateDashboard();
        }
    });
});

// ---------- Edit ----------
$(document).on('click', '.item-edit-btn', function () {
    const item = getItemById($(this).data('id'));
    if (item) {
        $('#item_id').val(item.id);
        $('#item_name').val(item.name);
        $('#item_price').val(item.price.toFixed(2));
        $('#item_qty').val(item.qty);
        $('#item_category').val(item.category);
        $('html, body').animate({ scrollTop: 0 }, 400);
    }
});

// ---------- Reset ----------
$('#item_reset_btn').on('click', clearItemForm);

// ---------- Search ----------
$('#item_search').on('input', function () {
    const q = $(this).val().toLowerCase();
    $('#item_tbody tr').each(function () {
        $(this).toggle($(this).text().toLowerCase().includes(q));
    });
});

loadItemTable();

// Auto-generate Item ID on page load
$(() => {
    const initId = generateItemId();
    $('#item_id').val(initId).addClass('is-valid');
});

export { loadItemTable };
