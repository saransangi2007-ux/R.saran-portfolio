const ADMIN_EMAIL = "admin@saran.dev";
const ADMIN_PASS = "SecurePass2025!";

function login(email, password) {
    if (email === ADMIN_EMAIL && password === ADMIN_PASS) {
        sessionStorage.setItem('isAdmin', 'true');
        return true;
    }
    return false;
}

function logout() {
    sessionStorage.removeItem('isAdmin');
    window.location.href = 'index.html';
}

function isAuthenticated() {
    return sessionStorage.getItem('isAdmin') === 'true';
}

// Handle Login Form
if (document.getElementById('login-form')) {
    document.getElementById('login-form').addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const pass = document.getElementById('password').value;

        if (login(email, pass)) {
            window.location.href = 'dashboard.html';
        } else {
            alert('Invalid credentials!');
        }
    });
}
