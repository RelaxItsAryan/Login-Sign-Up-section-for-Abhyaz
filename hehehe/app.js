// Load Firebase configuration from .env
async function loadFirebaseConfig() {
    const response = await fetch('./.env');
    if (!response.ok) {
        throw new Error('Unable to load .env file.');
    }

    const text = await response.text();
    const config = {};

    text.split(/\r?\n/).forEach(line => {
        const trimmed = line.trim();
        if (!trimmed || trimmed.startsWith('#')) return;
        const [key, ...rest] = trimmed.split('=');
        config[key.trim()] = rest.join('=').trim();
    });

    return {
        apiKey: config.API_KEY,
        authDomain: config.AUTH_DOMAIN,
        projectId: config.PROJECT_ID,
        storageBucket: config.STORAGE_BUCKET,
        messagingSenderId: config.MESSAGING_SENDER_ID,
        appId: config.APP_ID
    };
}

let auth;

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

    if (!auth) {
        showMessage('Firebase is still loading. Please wait and try again.', 'error');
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

    if (!auth) {
        showMessage('Firebase is still loading. Please wait and try again.', 'error');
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

    if (!auth) {
        showMessage('Firebase is still loading. Please wait and try again.', 'error');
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

async function initFirebase() {
    try {
        const firebaseConfig = await loadFirebaseConfig();
        firebase.initializeApp(firebaseConfig);
        auth = firebase.auth();
        toggleAuthView('login');
    } catch (error) {
        showMessage('Firebase config load failed. Ensure .env exists and is served.', 'error');
        console.error(error);
    }
}

initFirebase();
