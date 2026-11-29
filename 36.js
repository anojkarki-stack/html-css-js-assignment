document.getElementById("toggleBtn").onclick = function () {
    let password = document.getElementById("password");
    let button = document.getElementById("toggleBtn");
    if (password.type === "password") {
        password.type = "text";
        button.textContent = "Hide Password";
    } else {
        password.type = "password";
        button.textContent = "Show Password";
    }
};
