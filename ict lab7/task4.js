const student = {
  name: "Ali",
  rollNo: "25K-1234",
  marks: [80, 75, 90]
};

console.log(student.name);
console.log(student["rollNo"]);

const key = "rollNo";
console.log(student[key]);

student.marks[1] = 85;
student.grade = "A";
console.log(student);

student = { name: "Ahmed", rollNo: "25K-5678", marks: [60, 70, 80] };

