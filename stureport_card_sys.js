// let students = [
// {
//     id: 45,
//     name: "Basheerun",
//     age: 20,
//     course: "Python",

//     marks: [90, 85, 88, 95, 80],

//     address: {
//         city: "Hyderabad",
//         state: "Telangana"
//     }
// }
// ];
// const addstudent = (id = 45,name = "komali",age = 20,course = "html",marks = 95)=>{   
//     student.push({id,name,age,course,marks})
// };
// addstudent()
// console.log(students)
// let total = 0
// const CalculateAverage = ()=>{
//     students.forEach(student => {
//         total += student.marks
//     });
//      return total/students.length
// };
// console.log("avg marks:",CalculateAverage())
// const findTopper=()=>{
//     let Topper = students[0]
//     students.forEach(students =>{
//         if (student.marks>Topper)
//             Topper = student
//     });
//     return Topper
// };
// console.log(findTopper())

// const displaystudent=()=>{
//     console.log(students)

// };

// Student Report Card System

// Students Array
let students = [
    {
        id: 1,
        name: "Basheerun",
        age: 20,
        course: "Python",
        marks: [90, 85, 88, 95, 92],
        address: {
            city: "Hyderabad",
            state: "Telangana"
        }
    }
];

// Add Student (Arrow Function + Default Parameters + Spread Operator)
const addStudent = (
    id = 2,
    name = "Komali",
    age = 20,
    course = "HTML",
    marks = [80, 85, 78, 90, 88],
    address = {
        city: "Vijayawada",
        state: "Andhra Pradesh"
    }
) => {

    const newStudent = {
        id,
        name,
        age,
        course,
        marks,
        address
    };

    // Spread Operator
    students = [...students, newStudent];
};

// Add New Student
addStudent();

// Display Students (forEach + Object Destructuring + Template Literals)
const displayStudents = () => {

    console.log("\n===== Student Details =====");

    students.forEach(student => {

        const {
            id,
            name,
            age,
            course,
            marks,
            address: { city, state }
        } = student;

        console.log(`
ID      : ${id}
Name    : ${name}
Age     : ${age}
Course  : ${course}
Marks   : ${marks.join(", ")}
City    : ${city}
State   : ${state}
-----------------------------`);
    });
};

// Calculate Average Marks of Every Student
const calculateAverage = () => {

    console.log("\n===== Average Marks =====");

    students.forEach(student => {

        let total = 0;

        for (const mark of student.marks) {
            total += mark;
        }

        let average = total / student.marks.length;

        console.log(`${student.name} Average = ${average.toFixed(2)}`);
    });
};

// Find Topper
const findTopper = () => {

    let topper = students[0];
    let highestAverage = 0;

    for (const student of students) {

        let total = 0;

        for (const mark of student.marks) {
            total += mark;
        }

        let average = total / student.marks.length;

        if (average > highestAverage) {
            highestAverage = average;
            topper = student;
        }
    }

    console.log("\n===== Topper =====");
    console.log(`Topper Name : ${topper.name}`);
    console.log(`Average Marks : ${highestAverage.toFixed(2)}`);
};

// Traverse using for...of
const traverseStudents = () => {

    console.log("\n===== Traversing using for...of =====");

    for (const student of students) {
        console.log(`${student.name} - ${student.course}`);
    }
};

// Function Calls
displayStudents();
calculateAverage();
findTopper();
traverseStudents();
