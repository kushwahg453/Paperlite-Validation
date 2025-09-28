// JavaScript for form validation

// Login Form Validation
function validateLoginForm() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    // Basic email and password validation
    if (email === "" || password === "") {
        alert("Both fields are required.");
        return false;
    }

    // Email validation (basic pattern)
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    // Password validation (check length)
    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }

    return true; // Form is valid
}

// Sign Up Form Validation
function validateSignupForm() {
    const email = document.getElementById('email').value;
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Basic email, username, and password validation
    if (email === "" || username === "" || password === "") {
        alert("All fields are required.");
        return false;
    }

    // Email validation (basic pattern)
    const emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
        return false;
    }

    // Password validation (check length)
    if (password.length < 6) {
        alert("Password must be at least 6 characters long.");
        return false;
    }

    return true; // Form is valid
}
