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

// hayde bt3ml display lal login form

function showLoginForm() {

    loginSection.style.display = "block";
    signupSection.style.display = "none";

    loginTab.style.backgroundColor = "#00aeb5";
    loginTab.style.color = "#ffffff";

    signupTab.style.backgroundColor = "#fff7e8";
    signupTab.style.color = "#17123b";
}


// hayde bt3ml display lal sign up form
function showSignupForm() {

    loginSection.style.display = "none";
    signupSection.style.display = "block";

    signupTab.style.backgroundColor = "#00aeb5";
    signupTab.style.color = "#ffffff";

    loginTab.style.backgroundColor = "#fff7e8";
    loginTab.style.color = "#17123b";
}

function validateLogin() {
    let email = loginEmail.value;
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
    else if (!email.includes("@") || !email.includes(".")) {
        loginMessage.textContent = "Please enter a valid email.";
    }
    else {
        loginMessage.textContent = "Login form completed successfully!";
    }
}

function validateSignup() {

    let name = signupName.value;
    let email = signupEmail.value;
    let password = signupPassword.value;
    let confirm = confirmPassword.value;

    if (name == "") {
        signupMessage.textContent = "Please enter your full name.";
    }

    else if (email == "") {
        signupMessage.textContent = "Please enter your email.";
    }
    else if (!email.includes("@") || !email.includes(".")) {
        signupMessage.textContent = "Please enter a valid email.";
    }

    else if (password == "") {
        signupMessage.textContent = "Please enter a password.";
    }
    else if (password.length < 6) {
        loginMessage.textContent = "Password must be at least 6 characters.";
    }

    else if (confirm == "") {
        signupMessage.textContent = "Please confirm your password.";
    }

    else if (password != confirm) {
        signupMessage.textContent = "Passwords do not match.";
    }

    else {
        signupMessage.textContent = "Sign-up form completed successfully!";
    }

}

