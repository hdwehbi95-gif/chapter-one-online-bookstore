
let loginTab = document.getElementById("login-tab");
let signupTab = document.getElementById("signup-tab");

let loginSection = document.getElementById("login-section");
let signupSection = document.getElementById("signup-section");

let showSignup = document.getElementById("show-signup");
let showLogin = document.getElementById("show-login");


loginTab.addEventListener("click", showLoginForm);
signupTab.addEventListener("click", showSignupForm);

showSignup.addEventListener("click", showSignupForm);
showLogin.addEventListener("click", showLoginForm);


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
