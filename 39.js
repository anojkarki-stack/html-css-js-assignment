let isCat = true;

document.getElementById("changeImageBtn").onclick = function () {

    let image = document.getElementById("animalImage");

    if (isCat) {
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRHXlMk6I2aWUmXQB-ylIb_uQGUrrFyKfFwUyakftZh7w&s=10";
        image.alt = "Dog image";
        this.textContent = "Show Cat";
    } else {
        image.src = "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQIxe9mQdxfJWw1RDXb8wquk4OQdG008PypBJYicEcYfA&s=10";
        image.alt = "Cat image";
        this.textContent = "Show Dog";
    }

    isCat = !isCat;
};