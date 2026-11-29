document.getElementById("registrationForm").onsubmit = function (event) {
    event.preventDefault();
    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value;
    let message = document.getElementById("message");

    if (!name || !email || !password) {
        message.textContent = "All fields must be filled.";
    } else if (name.length < 3) {
        message.textContent = "Name must contain at least 3 characters.";
    } else if (!email.includes("@")) {
        message.textContent = "Email must contain @.";
    } else if (password.length < 6) {
        message.textContent = "Password must contain at least 6 characters.";
    } else {
        message.textContent = "Registration Successful!";
    }
};
