// Firebase configuration
// Your Firebase project settings.
const firebaseConfig = {
    apiKey: "AIzaSyCawHQWzjDfCfAUtGgTm1ezSXHqdUweaCk",
    authDomain: "login-section-bb607.firebaseapp.com",
    projectId: "login-section-bb607",
    storageBucket: "login-section-bb607.firebasestorage.app",
    messagingSenderId: "467537916792",
    appId: "1:467537916792:web:53ce6a48aa54965dbcce8d"
};

firebase.initializeApp(firebaseConfig);
const auth = firebase.auth();

const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const authMessage = document.getElementById('auth-message');
const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');
const signupPrompt = document.getElementById('signup-prompt');
const forgotPasswordLink = document.getElementById('forgot-password');

function showMessage(message, type = 'error') {
    authMessage.textContent = message;
    authMessage.className = 'auth-message ' + type;
}

function clearMessage() {
    authMessage.textContent = '';
    authMessage.className = 'auth-message';
}

function toggleAuthView(view) {
    if (view === 'signup') {
        loginForm.classList.add('hidden');
        signupForm.classList.remove('hidden');
        signupPrompt.classList.add('hidden');
        clearMessage();
    } else {
        signupForm.classList.add('hidden');
        loginForm.classList.remove('hidden');
        signupPrompt.classList.remove('hidden');
        clearMessage();
    }
}

showSignupLink.addEventListener('click', function(event) {
    event.preventDefault();
    toggleAuthView('signup');
});

showLoginLink.addEventListener('click', function(event) {
    event.preventDefault();
    toggleAuthView('login');
});

loginForm.addEventListener('submit', function(event) {
    event.preventDefault();
    clearMessage();

    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    if (!email || !password) {
        showMessage('Please enter both email and password.', 'error');
        return;
    }

    auth.signInWithEmailAndPassword(email, password)
        .then(() => {
            showMessage('Login successful! Redirecting...', 'success');
            window.location.href = 'https://aryan-verse.netlify.app';
        })
        .catch(error => {
            showMessage(error.message || 'Login failed. Please try again.', 'error');
        });
});

signupForm.addEventListener('submit', function(event) {
    event.preventDefault();
    clearMessage();

    const email = document.getElementById('signup-email').value.trim();
    const password = document.getElementById('signup-password').value;
    const confirmPassword = document.getElementById('signup-confirm-password').value;

    if (!email || !password || !confirmPassword) {
        showMessage('All fields are required for signup.', 'error');
        return;
    }

    if (password !== confirmPassword) {
        showMessage('Passwords do not match.', 'error');
        return;
    }

    auth.createUserWithEmailAndPassword(email, password)
        .then(() => {
            showMessage('Account created successfully! You can now log in.', 'success');
            signupForm.reset();
            toggleAuthView('login');
        })
        .catch(error => {
            showMessage(error.message || 'Signup failed. Please try again.', 'error');
        });
});

forgotPasswordLink.addEventListener('click', function(event) {
    event.preventDefault();
    clearMessage();

    const email = document.getElementById('login-email').value.trim();

    if (!email) {
        showMessage('Please enter your email address in the login field first.', 'error');
        return;
    }

    auth.sendPasswordResetEmail(email)
        .then(() => {
            showMessage('Password reset email sent. Check your inbox.', 'success');
        })
        .catch(error => {
            showMessage(error.message || 'Unable to send reset email.', 'error');
        });
});

// Keep UI in login mode initially.
toggleAuthView('login');
