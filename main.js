
const loginForm = document.getElementById('login-form');
const loginCard = document.getElementById('login-card');
const homePage = document.getElementById('home-page');
const submitBtn = document.getElementById('submit-btn');
const logoutBtn = document.getElementById('logout-btn');

const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');

window.addEventListener('load', () => {
    if (localStorage.getItem('isLoggedIn') === 'true') {
        showHomePage();
    }
});

const validateInputs = () => {
    if (usernameInput.value.trim() !== '' && passwordInput.value.trim() !== '') {
        submitBtn.disabled = false;
        submitBtn.classList.remove('bg-orange-200', 'cursor-not-allowed');
        submitBtn.classList.add('bg-orange-500', 'hover:bg-orange-600', 'active:scale-95');
    } else {
        submitBtn.disabled = true;
        submitBtn.classList.add('bg-orange-200', 'cursor-not-allowed');
        submitBtn.classList.remove('bg-orange-500', 'hover:bg-orange-600', 'active:scale-95');
    }
};

usernameInput.addEventListener('input', validateInputs);
passwordInput.addEventListener('input', validateInputs);

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    localStorage.setItem('isLoggedIn', 'true');
    showHomePage();
});

logoutBtn.addEventListener('click', () => {
    localStorage.removeItem('isLoggedIn');
    location.reload(); 
});

function showHomePage() {
    loginCard.classList.add('hidden');
    homePage.classList.remove('hidden');
}