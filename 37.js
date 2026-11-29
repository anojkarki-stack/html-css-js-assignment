document.getElementById("submitBtn").onclick = function () {
    let name = document.getElementById("studentName").value.trim();
    document.getElementById("result").textContent = name
        ? "Hello, " + name + "! Welcome to the class."
        : "Please enter your name.";
};
