let student = {
    name: "Ram",
    rollNumber: 101,
    section: "A",
    age: 20,
    marks: 75,
    address: "Kathmandu"
};
console.log("Student details:", student);

student.phoneNumber = prompt("Enter phone number:");
student.address = prompt("Enter new address:");
student.marks = Number(prompt("Enter updated marks:"));

if (student.marks >= 40) {
    console.log("Student Passed");
} else {
    console.log("Student Failed");
}

student.college = "PCPS";
delete student.age;

if ("rollNumber" in student) {
    console.log("Roll number property exists");
} else {
    console.log("Roll number property does not exist");
}

for (let key in student) {
    console.log(key + ": " + student[key]);
}
console.log("Final student object:", student);
