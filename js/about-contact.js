
let contactName = document.getElementById("contact-name");
let contactEmail = document.getElementById("contact-email");
let contactSubject = document.getElementById("contact-subject");
let contactText = document.getElementById("contact-text");
let contactButton = document.getElementById("contact-submit");
let contactMessage = document.getElementById("contact-message");

contactButton.addEventListener("click", validateContactForm);


// is the email valid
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


// Validate lal contact info
function validateContactForm() {
    let name = contactName.value.trim();
    let email = contactEmail.value.trim().toLowerCase();
    let subject = contactSubject.value.trim();
    let message = contactText.value.trim();

    if (name == "") {
        contactMessage.textContent = "Please enter your full name.";
    }
    else if (email == "") {
        contactMessage.textContent = "Please enter your email address.";
    }
    else if (!isValidEmail(email)) {
        contactMessage.textContent = "Please enter a valid email address.";
    }
    else if (subject == "") {
        contactMessage.textContent = "Please enter a subject.";
    }
    else if (message == "") {
        contactMessage.textContent = "Please enter your message.";
    }
    else {
        contactMessage.textContent =
            "Your message has been completed successfully!";

        contactName.value = "";
        contactEmail.value = "";
        contactSubject.value = "";
        contactText.value = "";
    }
}
