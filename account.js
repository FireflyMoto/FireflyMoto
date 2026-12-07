document.addEventListener("DOMContentLoaded", async function () {

    const loginTab = document.getElementById("login-tab");
    const registerTab = document.getElementById("register-tab");
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const accountContainer = document.querySelector(".account-container");

    function showLogin() {
        loginForm.hidden = false;
        registerForm.hidden = true;
        loginTab.classList.add("active");
        registerTab.classList.remove("active");
    }

    function showRegister() {
        loginForm.hidden = true;
        registerForm.hidden = false;
        loginTab.classList.remove("active");
        registerTab.classList.add("active");
    }

    loginTab.addEventListener("click", showLogin);
    registerTab.addEventListener("click", showRegister);

    // DISPLAY CUSTOMER ACCOUNT
    function showDashboard(user) {

        const name = user.user_metadata?.display_name || "Customer";

        accountContainer.innerHTML = "";

        const heading = document.createElement("h1");
        heading.textContent = "WELCOME, " + name.toUpperCase();

        const message = document.createElement("p");
        message.textContent = "Welcome to your FireflyMoto account.";

        const email = document.createElement("p");
        email.textContent = user.email;

        const changeNameButton = document.createElement("button");
        changeNameButton.className = "button";
        changeNameButton.textContent = "Change display name";

        const logoutButton = document.createElement("button");
        logoutButton.className = "button";
        logoutButton.textContent = "Log out";

        accountContainer.append(
            heading,
            message,
            email,
            changeNameButton,
            logoutButton
        );

        changeNameButton.addEventListener("click", async function () {

            const newName = prompt("Enter your new display name:", name);

            if (newName === null) return;

            if (!newName.trim()) {
                alert("Please enter a name.");
                return;
            }

            const { data, error } = await supabaseClient.auth.updateUser({
                data: {
                    display_name: newName.trim()
                }
            });

            if (error) {
                alert(error.message);
                return;
            }

            showDashboard(data.user);
            alert("Your display name has been updated!");
        });

        logoutButton.addEventListener("click", async function () {

            const { error } = await supabaseClient.auth.signOut();

            if (error) {
                alert(error.message);
                return;
            }

            window.location.reload();
        });
    }

    // CUSTOMER REGISTRATION
    registerForm.addEventListener("submit", async function (event) {

        event.preventDefault();

        const name = document.getElementById("register-name").value.trim();
        const email = document.getElementById("register-email").value;
        const password = document.getElementById("register-password").value;
        const confirmation = document.getElementById("confirm-password").value;

        if (!name) {
            alert("Please enter your name.");
            return;
        }

        if (password !== confirmation) {
            alert("Your passwords do not match!");
            return;
        }

        const { data, error } = await supabaseClient.auth.signUp({
            email: email,
            password: password,
            options: {
                data: {
                    display_name: name
                },
                emailRedirectTo: window.location.origin + "/FireflyMoto/account.html"
            }
        });

        if (error) {
            alert(error.message);
            return;
        }

        if (data.session && data.user) {
            showDashboard(data.user);
            return;
        }

        alert("Registration successful! Please check your email to verify your account before logging in.");
        registerForm.reset();
        showLogin();
    });

    // CUSTOMER LOGIN
    loginForm.addEventListener("submit", async function (event) {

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

        showDashboard(data.user);
    });

    // RESTORE EXISTING LOGIN SESSION
    const { data, error } = await supabaseClient.auth.getSession();

    if (error) {
        alert(error.message);
        return;
    }

    if (data.session) {
        showDashboard(data.session.user);
    }

});
