document.getElementById("addBtn").onclick = function () {
    let input = document.getElementById("itemInput");
    let itemName = input.value.trim();
    if (itemName !== "") {
        let li = document.createElement("li");
        li.textContent = itemName;
        document.getElementById("itemList").appendChild(li);
        input.value = "";
    } else {
        alert("Please enter an item.");
    }
};
