let studentForm = document.getElementById("studentForm");
studentForm.onsubmit = function (event) {
    event.preventDefault();

    let name = document.getElementById("studentName").value.trim();
    let roll = document.getElementById("rollNumber").value.trim();
    let section = document.getElementById("section").value.trim();
    let age = Number(document.getElementById("age").value);
    let address = document.getElementById("address").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message");

    if (!name || !roll || !section || !document.getElementById("age").value || !address || !phone) {
        message.textContent = "Please fill in all fields.";
        return;
    }
    if (age <= 0) {
        message.textContent = "Age must be greater than 0.";
        return;
    }

    let row = document.createElement("tr");
    let values = [roll, name, section, age, address, phone];
    for (let i = 0; i < values.length; i++) {
        let cell = document.createElement("td");
        cell.textContent = values[i];
        row.appendChild(cell);
    }

    let actionCell = document.createElement("td");
    let deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.onclick = function () { row.remove(); };
    actionCell.appendChild(deleteButton);
    row.appendChild(actionCell);

    document.getElementById("studentTable").appendChild(row);
    message.textContent = "Student added successfully!";
    studentForm.reset();
};

document.getElementById("clearBtn").onclick = function () {
    studentForm.reset();
    document.getElementById("message").textContent = "Form cleared.";
};
