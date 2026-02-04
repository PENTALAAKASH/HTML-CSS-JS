const form = document.getElementById('loginForm');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const errorMessage = document.getElementById('errorMessage');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    errorMessage.textContent = '';

    if (!emailInput.value.includes('@')) {
        errorMessage.textContent = 'Email must include @.';
    } else if (passwordInput.value.length < 6) {
        errorMessage.textContent = 'Password must be at least 6 characters.';
    } else {
        alert('Form Submitted Successfully!');
    }
});
