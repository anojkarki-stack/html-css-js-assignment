let marks = [75, 45, 90, 32, 60];
console.log("Student marks:");
for (let i = 0; i < marks.length; i++) {
    console.log(marks[i]);
}
let newMark = Number(prompt("Enter a new student's mark:"));
marks.push(newMark);
marks.pop(); // Remove the last mark, as requested in the question.

let total = 0;
let highest = marks[0];
let lowest = marks[0];
let passedCount = 0;

for (let i = 0; i < marks.length; i++) {
    total += marks[i];
    if (marks[i] > highest) highest = marks[i];
    if (marks[i] < lowest) lowest = marks[i];
    if (marks[i] >= 40) passedCount++;
}
let average = total / marks.length;

console.log("Total Marks:", total);
console.log("Average Marks:", average);
console.log("Highest Mark:", highest);
console.log("Lowest Mark:", lowest);
console.log("Students Passed:", passedCount);
console.log("Passed marks:");
for (let i = 0; i < marks.length; i++) {
    if (marks[i] >= 40) console.log(marks[i]);
}
console.log("Updated marks array:", marks);
