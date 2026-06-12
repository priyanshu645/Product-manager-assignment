const express = require("express");
const app = express();

app.use(express.json());

let students = [
    { id: 1, name: "Rahul", course: "MERN", city: "Ranchi", fees: 25000 },
    { id: 2, name: "Mohit", course: "Java", city: "Patna", fees: 30000 },
    { id: 3, name: "Amit", course: "Python", city: "Delhi", fees: 20000 },
    { id: 4, name: "Yash", course: "MERN", city: "Ranchi", fees: 35000 },
    { id: 5, name: "Aman", course: "DevOps", city: "Kolkata", fees: 32000 }
];

// 1. Welcome Message
app.get("/", (req, res) => {
    res.send("Hey, Welcome!👋👋");
});

// 2. Fetch All Students
app.get("/students", (req, res) => {
    res.json(students);
});

// 3. Fetch Single Student By ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = students.find(x => x.id === id);
    res.json(student);
});

// 4. Add New Student
app.post("/students", (req, res) => {
    students.push(req.body);
    res.json(students);
});

// 5. Delete Student By ID
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    students = students.filter(
        x => x.id !== id
    );

    res.json(students);
});

// 6. Update Student Information
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    students = students.map(student =>
        student.id === id
            ? { ...student, ...req.body }
            : student
    );

    res.json(students);
});

// 7. Search Student By Name
app.get("/search/name/:name", (req, res) => {
    const name = req.params.name;

    const result = students.filter(
        x => x.name.toLowerCase().includes(name.toLowerCase())
    );

    res.json(result);
});

// 8. Search Student By Course
app.get("/search/course/:course", (req, res) => {
    const course = req.params.course;

    const result = students.filter(
        x => x.course.toLowerCase() === course.toLowerCase()
    );

    res.json(result);
});

// 9. Filter Student By City
app.get("/search/city/:city", (req, res) => {
    const city = req.params.city;

    const result = students.filter(
        x => x.city.toLowerCase() === city.toLowerCase()
    );

    res.json(result);
});

// 10. Count Total Students
app.get("/count", (req, res) => {
    res.json({
        totalStudents: students.length
    });
});

// 11. Fees Greater Than Amount
app.get("/fees/greater/:amount", (req, res) => {
    const amount = Number(req.params.amount);

    const result = students.filter(
        x => x.fees > amount
    );

    res.json(result);
});

// 12. Fees Less Than Amount
app.get("/fees/less/:amount", (req, res) => {
    const amount = Number(req.params.amount);

    const result = students.filter(
        x => x.fees < amount
    );

    res.json(result);
});

// 13. Sort Students By Name
app.get("/sort/name", (req, res) => {

    const result = [...students].sort(
        (a, b) => a.name.localeCompare(b.name)
    );

    res.json(result);
});

// 14. Sort Fees Low To High
app.get("/sort/fees/asc", (req, res) => {

    const result = [...students].sort(
        (a, b) => a.fees - b.fees
    );

    res.json(result);
});

// 15. Sort Fees High To Low
app.get("/sort/fees/desc", (req, res) => {

    const result = [...students].sort(
        (a, b) => b.fees - a.fees
    );

    res.json(result);
});

// 16. Check Student Exists
app.get("/exists/:id", (req, res) => {

    const id = Number(req.params.id);

    const exists = students.some(
        x => x.id === id
    );

    res.json({
        exists: exists
    });
});

// 17. Total Fees Collected
app.get("/fees/total", (req, res) => {

    const total = students.reduce(
        (sum, student) => sum + student.fees,
        0
    );

    res.json({
        totalFees: total
    });
});

// 18. Course Wise Student List
app.get("/coursewise", (req, res) => {

    let data = {};

    students.forEach(student => {

        if (!data[student.course]) {
            data[student.course] = [];
        }

        data[student.course].push(student);
    });

    res.json(data);
});

// 19. Add Multiple Students
app.post("/students/many", (req, res) => {

    students.push(...req.body);

    res.json(students);
});

// 20. Student Report Dashboard
app.get("/dashboard", (req, res) => {

    const totalStudents = students.length;

    const totalFees = students.reduce(
        (sum, student) => sum + student.fees,
        0
    );

    const courses = [
        ...new Set(
            students.map(student => student.course)
        )
    ];

    res.json({
        totalStudents,
        totalFees,
        totalCourses: courses.length,
        courses
    });
});

const port = 5600;

app.listen(port, () => {
    console.log("Server Running On Port:", port);
});