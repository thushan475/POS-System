// ========================= AUTH CONTROLLER =========================
// Credentials (in a real app these would be server-side)
const AUTH_USER = 'thushan';
const AUTH_PASS = 'thushan123';

// Track login state in memory
let isLoggedIn = false;

// ---------- Show / Hide sections ----------
const showApp = () => {
    $('#login_section').hide();
    $('#app_wrapper').show();
    $('#navbar_username').text(AUTH_USER);
    $('#nav_avatar').text(AUTH_USER.charAt(0).toUpperCase());
};

const showLogin = () => {
    $('#login_section').show();
    $('#app_wrapper').hide();
    $('#login_error').css('display','none');
    $('#login_username').val('');
    $('#login_password').val('');
};

// ---------- Login ----------
$('#login_btn').on('click', function () {
    const user = $('#login_username').val().trim();
    const pass = $('#login_password').val().trim();

    if (user === AUTH_USER && pass === AUTH_PASS) {
        isLoggedIn = true;
        showApp();
        // Navigate to dashboard by default
        $('.sidebar-tab').removeClass('active-tab');
        $('#tab_dashboard').addClass('active-tab');
        $('.content-section').hide();
        $('#dashboard_section').show();
        updateDashboard();
    } else {
        $('#login_error').fadeIn();
        setTimeout(() => $('#login_error').fadeOut(), 3000);
    }
});

// Allow Enter key on login form
$('#login_username, #login_password').on('keypress', function (e) {
    if (e.which === 13) $('#login_btn').click();
});

// ---------- Logout ----------
$('#logout_btn').on('click', function () {
    Swal.fire({
        title: 'Logout?',
        text: 'Are you sure you want to log out?',
        icon: 'question',
        showCancelButton: true,
        confirmButtonColor: '#2e7d32',
        cancelButtonColor: '#d33',
        confirmButtonText: 'Yes, logout'
    }).then((result) => {
        if (result.isConfirmed) {
            isLoggedIn = false;
            showLogin();
        }
    });
});

// Start with login screen
showLogin();
