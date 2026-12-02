
const accountStorageKey = "chapterOneAccounts";
let loginButton = document.getElementById("login-button");
let loginForm = document.getElementById("login-form");
let loginEmail = document.getElementById("login-email");
let loginPassword = document.getElementById("login-password");
let loginMessage = document.getElementById("login-message");
let loginTab = document.getElementById("login-tab");
let signupButton = document.getElementById("signup-button");
let signupName = document.getElementById("signup-name");
let signupEmail = document.getElementById("signup-email");
let signupPassword = document.getElementById("signup-password");
let confirmPassword = document.getElementById("confirm-password");
let signupMessage = document.getElementById("signup-message");
let signupTab = document.getElementById("signup-tab");
let loginSection = document.getElementById("login-section");
let signupSection = document.getElementById("signup-section");
let showSignup = document.getElementById("show-signup");
let showLogin = document.getElementById("show-login");

loginTab.addEventListener("click", showLoginForm);
signupTab.addEventListener("click", showSignupForm);
showSignup.addEventListener("click", showSignupForm);
showLogin.addEventListener("click", showLoginForm);
loginButton.addEventListener("click", validateLogin);
signupButton.addEventListener("click", validateSignup);


function isValidEmail(email) {
    let atPosition = email.indexOf("@");

    if (atPosition <= 0) {
        return false;
    }

    if (email[email.length - 1] === ".") {
        return false;
    }

    let dotPosition = -1;

    for (let i = 0; i < email.length; i++) {

        if (email[i] === " ") {
            return false;
        }

        if (email[i] === "@") {
            if (i !== atPosition) {
                return false;
            }
        }

        if (email[i] === "." &&
            i > atPosition + 1 &&
            i < email.length - 1) {

            dotPosition = i;
        }
    }

    if (dotPosition === -1) {
        return false;
    }

    return true;
}


// Display the login form
function showLoginForm() {
    loginSection.style.display = "block";
    signupSection.style.display = "none";

    loginTab.style.backgroundColor = "#00aeb5";
    loginTab.style.color = "#ffffff";

    signupTab.style.backgroundColor = "#fff7e8";
    signupTab.style.color = "#17123b";
}


// Display the sign-up form
function showSignupForm() {
    loginSection.style.display = "none";
    signupSection.style.display = "block";

    signupTab.style.backgroundColor = "#00aeb5";
    signupTab.style.color = "#ffffff";

    loginTab.style.backgroundColor = "#fff7e8";
    loginTab.style.color = "#17123b";
}


function validateLogin() {
    let email = loginEmail.value.trim().toLowerCase();
    let password = loginPassword.value;

    if (email == "" && password == "") {
        loginMessage.textContent = "Please enter your email and password.";
    }
    else if (email == "") {
        loginMessage.textContent = "Please enter your email.";
    }
    else if (password == "") {
        loginMessage.textContent = "Please enter your password.";
    }
    else if (!isValidEmail(email)) {
        loginMessage.textContent = "Please enter a valid email.";
    }
    else if (password.length < 6) {
        loginMessage.textContent = "Password must be at least 6 characters.";
    }
    else {
        let savedAccounts = localStorage.getItem(accountStorageKey);
        let accounts = [];

        if (savedAccounts !== null) {
            accounts = JSON.parse(savedAccounts);
        }

        let loggedInAccount = null;

        for (let i = 0; i < accounts.length; i++) {
            if (accounts[i].email === email) {
                loggedInAccount = accounts[i];
                break;
            }
        }

        if (loggedInAccount === null) {
            loginMessage.textContent =
                "No account found with this email. Please sign up.";
        }
        else {
            loginMessage.textContent =
                "Demo login complete. Welcome back, " +
                loggedInAccount.name + "!";
        }
    }
}


function validateSignup() {
    let name = signupName.value.trim();
    let email = signupEmail.value.trim().toLowerCase();
    let password = signupPassword.value;
    let confirm = confirmPassword.value;

    if (name == "") {
        signupMessage.textContent = "Please enter your full name.";
    }
    else if (email == "") {
        signupMessage.textContent = "Please enter your email.";
    }
    else if (!isValidEmail(email)) {
        signupMessage.textContent = "Please enter a valid email.";
    }
    else if (password == "") {
        signupMessage.textContent = "Please enter a password.";
    }
    else if (password.length < 6) {
        signupMessage.textContent =
            "Password must be at least 6 characters.";
    }
    else if (confirm == "") {
        signupMessage.textContent = "Please confirm your password.";
    }
    else if (password != confirm) {
        signupMessage.textContent = "Passwords do not match.";
    }
    else {
        let savedAccounts = localStorage.getItem(accountStorageKey);
        let accounts = [];

        if (savedAccounts !== null) {
            accounts = JSON.parse(savedAccounts);
        }

        let accountExists = false;

        for (let i = 0; i < accounts.length; i++) {
            if (accounts[i].email === email) {
                accountExists = true;
                break;
            }
        }

        if (accountExists) {
            signupMessage.textContent =
                "An account with this email already exists.";
        }
        else {
            let newAccount = {
                name: name,
                email: email
            };

            accounts.push(newAccount);

            localStorage.setItem(
                accountStorageKey,
                JSON.stringify(accounts)
            );

            signupMessage.textContent =
                "Demo account created. You can now try the demo login.";

            signupName.value = "";
            signupEmail.value = "";
            signupPassword.value = "";
            confirmPassword.value = "";
        }
    }
}
