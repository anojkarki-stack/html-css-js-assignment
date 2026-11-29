document.getElementById("removeBtn").onclick = function () {
    let list = document.getElementById("studentList");
    if (list.lastElementChild) {
        list.lastElementChild.remove();
        document.getElementById("message").textContent = "Last student removed.";
    } else {
        document.getElementById("message").textContent = "The list is empty.";
    }
};
