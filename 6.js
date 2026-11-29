let students = ["Ram", "Hari", "Sita", "Gita", "John", "Rita", "Aarav", "Anita"];
let searchName = prompt("Enter a student name to search:");
if (students.includes(searchName)) {
    console.log("Student Found");
} else {
    console.log("Student Not Found");
}
