const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");

function showLogin() {
    loginForm.hidden = false;
    registerForm.hidden = true;

    loginTab.classList.add("active");
    registerTab.classList.remove("active");
}

function showRegister() {
    loginForm.hidden = true;
    registerForm.hidden = false;

    registerTab.classList.add("active");
    loginTab.classList.remove("active");
}

loginTab.addEventListener("click", showLogin);
registerTab.addEventListener("click", showRegister);

// Prevent forms from submitting passwords anywhere
loginForm.addEventListener("submit", function(event) {
    event.preventDefault();
    alert("Account login is coming soon!");
});

registerForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const password = document.getElementById("register-password").value;
    const confirmation = document.getElementById("confirm-password").value;

    if (password !== confirmation) {
        alert("Your passwords do not match!");
        return;
    }

    alert("Email verification will be available soon!");
});
