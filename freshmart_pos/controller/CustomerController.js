// ========================= CUSTOMER CONTROLLER =========================
import { addCustomer, updateCustomer, deleteCustomer, getAllCustomers, getCustomerById, getCustomerByIndex } from '../model/CustomerModel.js';
import { validateName, validateContact, validateNotEmpty } from '../utils/validate.js';

// ---------- Load Table ----------
const loadCustomerTable = () => {
    const $tbody = $('#customer_tbody');
    $tbody.empty();
    getAllCustomers().forEach((c, i) => {
        $tbody.append(`
            <tr data-index="${i}" class="table-row-hover">
                <td>${c.id}</td>
                <td>${c.name}</td>
                <td>${c.contact}</td>
                <td>${c.address}</td>
                <td>
                    <button class="btn-icon cus-edit-btn" data-id="${c.id}"><i class="bi bi-pencil"></i></button>
                    <button class="btn-icon del cus-del-btn" data-id="${c.id}"><i class="bi bi-trash"></i></button>
                </td>
            </tr>`);
    });
};

// ---------- Clear Form ----------
const clearCustomerForm = () => {
    $('#cus_id_display').val('');
    $('#cus_name').val('').removeClass('is-invalid is-valid');
    $('#cus_contact').val('').removeClass('is-invalid is-valid');
    $('#cus_address').val('').removeClass('is-invalid is-valid');
    $('#cus_search').val('');
};

// ---------- Validate & Highlight ----------
const validateCustomerForm = () => {
    let valid = true;

    const name    = $('#cus_name').val();
    const contact = $('#cus_contact').val();
    const address = $('#cus_address').val();

    if (validateName(name)) { $('#cus_name').removeClass('is-invalid').addClass('is-valid'); }
    else { $('#cus_name').removeClass('is-valid').addClass('is-invalid'); valid = false; }

    if (validateContact(contact)) { $('#cus_contact').removeClass('is-invalid').addClass('is-valid'); }
    else { $('#cus_contact').removeClass('is-valid').addClass('is-invalid'); valid = false; }

    if (validateNotEmpty(address)) { $('#cus_address').removeClass('is-invalid').addClass('is-valid'); }
    else { $('#cus_address').removeClass('is-valid').addClass('is-invalid'); valid = false; }

    return valid;
};

// ---------- Save ----------
$('#cus_save_btn').on('click', () => {
    if (!validateCustomerForm()) {
        Swal.fire({ icon: 'warning', title: 'Invalid Input', text: 'Please fill all fields correctly.', confirmButtonColor: '#2e7d32' });
        return;
    }
    const name    = $('#cus_name').val().trim();
    const contact = $('#cus_contact').val().trim();
    const address = $('#cus_address').val().trim();

    const newId = addCustomer(name, contact, address);
    loadCustomerTable();
    clearCustomerForm();
    Swal.fire({ icon: 'success', title: 'Customer Added!', text: `Customer ID: ${newId}`, confirmButtonColor: '#2e7d32', timer: 2000, showConfirmButton: false });
    updateDashboard();
});

// ---------- Update ----------
$('#cus_update_btn').on('click', () => {
    const id = $('#cus_id_display').val();
    if (!id) { Swal.fire({ icon: 'info', title: 'Select a customer from the table first.', confirmButtonColor: '#2e7d32' }); return; }
    if (!validateCustomerForm()) { Swal.fire({ icon: 'warning', title: 'Invalid Input', confirmButtonColor: '#2e7d32' }); return; }

    updateCustomer(id, $('#cus_name').val().trim(), $('#cus_contact').val().trim(), $('#cus_address').val().trim());
    loadCustomerTable();
    clearCustomerForm();
    Swal.fire({ icon: 'success', title: 'Customer Updated!', confirmButtonColor: '#2e7d32', timer: 2000, showConfirmButton: false });
});

// ---------- Delete (via table button) ----------
$(document).on('click', '.cus-del-btn', function () {
    const id = $(this).data('id');
    Swal.fire({
        title: 'Delete Customer?', text: `Customer ${id} will be removed.`, icon: 'warning',
        showCancelButton: true, confirmButtonColor: '#d33', cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, delete!'
    }).then(result => {
        if (result.isConfirmed) {
            deleteCustomer(id);
            loadCustomerTable();
            clearCustomerForm();
            Swal.fire({ icon: 'success', title: 'Deleted!', confirmButtonColor: '#2e7d32', timer: 1500, showConfirmButton: false });
            updateDashboard();
        }
    });
});

// ---------- Edit (table button) ----------
$(document).on('click', '.cus-edit-btn', function () {
    const id  = $(this).data('id');
    const cus = getCustomerById(id);
    if (cus) {
        $('#cus_id_display').val(cus.id);
        $('#cus_name').val(cus.name);
        $('#cus_contact').val(cus.contact);
        $('#cus_address').val(cus.address);
        $('html, body').animate({ scrollTop: 0 }, 400);
    }
});

// ---------- Reset ----------
$('#cus_reset_btn').on('click', clearCustomerForm);

// ---------- Search ----------
$('#cus_search').on('input', function () {
    const q = $(this).val().toLowerCase();
    $('#customer_tbody tr').each(function () {
        const text = $(this).text().toLowerCase();
        $(this).toggle(text.includes(q));
    });
});


loadCustomerTable();
