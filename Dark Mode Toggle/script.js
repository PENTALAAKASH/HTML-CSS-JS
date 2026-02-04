const toggleBtn = document.getElementById('darkModeToggle');
let isDarkMode = false;

toggleBtn.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    document.body.classList.toggle('dark-mode', isDarkMode);
    toggleBtn.textContent = isDarkMode ? 'Disable Dark Mode' : 'Enable Dark Mode';
});
