document.addEventListener("DOMContentLoaded", function () {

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

    // CUSTOMER REGISTRATION
    registerForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;
        const confirmation = document.getElementById("confirm-password").value;

        if (password !== confirmation) {
            alert("Your passwords do not match!");
            return;
        }

        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password,
            options: {
                emailRedirectTo: window.location.origin + "/FireflyMoto/account.html"
            }
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Registration successful! Please check your email for your verification link.");
        registerForm.reset();
        showLogin();
    });

    // CUSTOMER LOGIN
    loginForm.addEventListener("submit", async function(event) {
        event.preventDefault();

        const email = document.getElementById("login-email").value;
        const password = document.getElementById("login-password").value;

        const { data, error } = await supabaseClient.auth.signInWithPassword({
            email: email,
            password: password
        });

        if (error) {
            alert(error.message);
            return;
        }

        alert("Welcome back to FireflyMoto!");
    });

});
