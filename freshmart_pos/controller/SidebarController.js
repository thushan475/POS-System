// ========================= SIDEBAR CONTROLLER =========================


const tabMap = {
    'tab_dashboard':      'dashboard_section',
    'tab_customer':       'customer_section',
    'tab_item':           'item_section',
    'tab_order':          'order_section',
    'tab_order_history':  'order_history_section',
};

$('.sidebar-tab').on('click', function () {
    const tabId = $(this).attr('id');
    if (tabId === 'tab_logout') return; // handled by AuthController

    // Highlight active tab
    $('.sidebar-tab').removeClass('active-tab');
    $(this).addClass('active-tab');

    // Show corresponding section
    $('.content-section').hide();
    $(`#${tabMap[tabId]}`).show();

    // Trigger section-specific init
    if (tabId === 'tab_dashboard') updateDashboard();
    if (tabId === 'tab_order')     initOrderSection();
    if (tabId === 'tab_order_history') loadOrderHistory();

    // Close sidebar on mobile
    if ($(window).width() < 768) $('#sidebar').removeClass('sidebar-open');
});

// Mobile hamburger toggle
$('#hamburger_btn').on('click', function () {
    $('#sidebar').toggleClass('sidebar-open');
});
