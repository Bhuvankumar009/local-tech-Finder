// src/js/auth.js

const API_URL = 'http://localhost:5000/api/auth';

// This function runs as soon as the page is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Auth script loaded!');
    setupEventListeners();
    checkAuthStatus();
});

function setupEventListeners() {
    console.log('Setting up event listeners...');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        console.log('Login form found. Attaching submit listener.');
        loginForm.addEventListener('submit', handleLogin);
    } else {
        console.log('Login form NOT found on this page.');
    }

    if (registerForm) {
        console.log('Register form found. Attaching submit listener.');
        registerForm.addEventListener('submit', handleRegister);
    } else {
        console.log('Register form NOT found on this page.');
    }
}

function checkAuthStatus() {
    const token = localStorage.getItem('token');
    if (token) {
        console.log('User is already logged in.');
        if (window.location.pathname.includes('login.html') ||
            window.location.pathname.includes('register.html')) {
            window.location.href = 'index.html';
        }
    } else {
        console.log('User is not logged in.');
    }
}

async function handleLogin(event) {
    event.preventDefault(); // Prevent the form from reloading the page
    console.log('Login form submitted!');

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    console.log('Attempting to log in with:', { email });

    try {
        const response = await fetch(`${API_URL}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
            console.log('Login successful!', data);
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            alert('Login successful!');
            window.location.href = 'index.html';
        } else {
            console.error('Login failed:', data.msg);
            alert(`Login failed: ${data.msg}`);
        }
    } catch (error) {
        console.error('An error occurred during login:', error);
        alert('An error occurred. Please check the console and try again.');
    }
}

async function handleRegister(event) {
    event.preventDefault(); // Prevent the form from reloading the page
    console.log('Register form submitted!');

    const fullName = document.getElementById('fullName').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match');
        return;
    }

    console.log('Attempting to register with:', { fullName, email, phone });

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ fullName, email, phone, password }),
        });

        const data = await response.json();

        if (response.ok) {
            console.log('Registration successful!', data);
            alert('Registration successful! Please log in.');
            window.location.href = 'login.html';
        } else {
            console.error('Registration failed:', data.msg);
            alert(`Registration failed: ${data.msg}`);
        }
    } catch (error) {
        console.error('An error occurred during registration:', error);
        alert('An error occurred. Please check the console and try again.');
    }
}

window.logout = function() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    window.location.href = 'login.html';
};