// =======================
// REGISTER STUDENT
// =======================

function registerStudent() {

    let name = document.getElementById("name")?.value;
    let roll = document.getElementById("roll")?.value;
    let email = document.getElementById("email")?.value;
    let password = document.getElementById("password")?.value;

    if (!name || !roll || !email || !password) {
        alert("Please fill all fields");
        return;
    }

    let students =
        JSON.parse(localStorage.getItem("students")) || [];

    let exists =
        students.find(student => student.email === email);

    if (exists) {
        alert("Email already registered");
        return;
    }

    students.push({
        name,
        roll,
        email,
        password,

        branch: "CSE",
        year: "3rd Year",
        phone: "Not Updated",
        attendance: Math.floor(Math.random() * 21) + 80, // 80-100

cgpa: (Math.random() * 3 + 7).toFixed(2), // 7.00-10.00

marks:{
java: Math.floor(Math.random() * 31) + 70,
dbms: Math.floor(Math.random() * 31) + 70,
os: Math.floor(Math.random() * 31) + 70,
ml: Math.floor(Math.random() * 31) + 70
},


     
        assignments: [
            {
                subject: "Java",
                status: "Pending"
            }
        ]
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    alert("Registration Successful");
    window.location.href = "login.html";
}

// =======================
// LOGIN
// =======================

function studentLogin() {

    let email =
        document.getElementById("loginEmail")?.value;

    let password =
        document.getElementById("loginPassword")?.value;

    let students =
        JSON.parse(localStorage.getItem("students")) || [];

    let user =
        students.find(student =>
            student.email === email &&
            student.password === password
        );

    if (user) {

        localStorage.setItem(
            "currentUser",
            JSON.stringify(user)
        );

        window.location.href = "dashboard.html";

    } else {
        alert("Invalid Email or Password");
    }
}

// =======================
// DASHBOARD
// =======================

function loadDashboard(){

    let user =
    JSON.parse(localStorage.getItem("currentUser"));

    if(!user){
        return;
    }

    // Welcome Message
    let welcomeText =
    document.getElementById("welcomeText");

    if(welcomeText){
        welcomeText.innerHTML =
        "Welcome " + (user.name || "Student") + " 👋";
    }

    // Attendance
    let attendanceValue =
    document.getElementById("attendanceValue");

    if(attendanceValue){
        attendanceValue.innerHTML =
        (user.attendance || 0) + "%";
    }

    // CGPA
    let cgpaValue =
    document.getElementById("cgpaValue");

    if(cgpaValue){
        cgpaValue.innerHTML =
        user.cgpa || 0;
    }

    // Assignments
    let assignmentValue =
    document.getElementById("assignmentValue");

    if(assignmentValue){
        assignmentValue.innerHTML =
        user.assignments ?
        user.assignments.length : 0;
    }

    // Roll Number
    let studentRoll =
    document.getElementById("studentRoll");

    if(studentRoll){
        studentRoll.innerHTML =
        user.roll || "Not Available";
    }

    // Student Information Card
    let studentNameDisplay =
    document.getElementById("studentNameDisplay");

    if(studentNameDisplay){
        studentNameDisplay.innerHTML =
        user.name || "Not Available";
    }

    let studentEmailDisplay =
    document.getElementById("studentEmailDisplay");

    if(studentEmailDisplay){
        studentEmailDisplay.innerHTML =
        user.email || "Not Available";
    }

    let studentBranchDisplay =
    document.getElementById("studentBranchDisplay");

    if(studentBranchDisplay){
        studentBranchDisplay.innerHTML =
        user.branch || "Not Available";
    }

}


// =======================
// PROFILE
// =======================

function loadProfile() {

    let user =
        JSON.parse(localStorage.getItem("currentUser"));

    if (!user) return;

    let studentName =
        document.getElementById("studentName");

    if (studentName)
        studentName.innerHTML =
            user.name;

    let profileRoll =
        document.getElementById("profileRoll");

    if (profileRoll)
        profileRoll.innerHTML =
            user.roll;

    let studentEmail =
        document.getElementById("studentEmail");

    if (studentEmail)
        studentEmail.innerHTML =
            user.email;

    let studentBranch =
        document.getElementById("studentBranch");

    if (studentBranch)
        studentBranch.innerHTML =
            user.branch;

    let studentYear =
        document.getElementById("studentYear");

    if (studentYear)
        studentYear.innerHTML =
            user.year;

    let studentPhone =
        document.getElementById("studentPhone");

    if (studentPhone)
        studentPhone.innerHTML =
            user.phone;
}

// =======================
// UPDATE PROFILE
// =======================

function updateProfile() {

    let phone =
        document.getElementById("newPhone")?.value;

    let branch =
        document.getElementById("newBranch")?.value;

    let currentUser =
        JSON.parse(localStorage.getItem("currentUser"));

    let students =
        JSON.parse(localStorage.getItem("students")) || [];

    students.forEach(student => {

        if (student.email === currentUser.email) {

            if (phone)
                student.phone = phone;

            if (branch)
                student.branch = branch;

            currentUser = student;
        }
    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
    );

    alert("Profile Updated");

    loadProfile();
}

// =======================
// SIDEBAR
// =======================

function loadSidebar() {

    let user =
        JSON.parse(localStorage.getItem("currentUser"));

    let sidebarStudent =
        document.getElementById("sidebarStudent");

    if (user && sidebarStudent) {
        sidebarStudent.innerHTML =
            user.name;
    }
}

// =======================
// MARKS
// =======================

function loadMarks() {

    let user =
        JSON.parse(localStorage.getItem("currentUser"));

    let body =
        document.getElementById("marksBody");

    if (!user || !body) return;

    body.innerHTML = `
    <tr>
        <td>Java</td>
        <td>${user.marks.java}</td>
    </tr>
    <tr>
        <td>DBMS</td>
        <td>${user.marks.dbms}</td>
    </tr>
    <tr>
        <td>OS</td>
        <td>${user.marks.os}</td>
    </tr>
    <tr>
        <td>ML</td>
        <td>${user.marks.ml}</td>
    </tr>
    `;

    let chartCanvas =
        document.getElementById("marksChart");

    if (chartCanvas) {

        new Chart(chartCanvas, {
            type: "bar",
            data: {
                labels: ["Java", "DBMS", "OS", "ML"],
                datasets: [{
                    label: "Marks",
                    data: [
                        user.marks.java,
                        user.marks.dbms,
                        user.marks.os,
                        user.marks.ml
                    ]
                }]
            }
        });

    }
}

// =======================
// ATTENDANCE
// =======================

function loadAttendance() {

    let user =
        JSON.parse(localStorage.getItem("currentUser"));

    let attendance =
        document.getElementById("attendancePercent");

    if (user && attendance) {
        attendance.innerHTML =
            user.attendance + "%";
    }
}

// =======================
// HALL TICKET
// =======================

function loadHallTicket() {

    let user =
        JSON.parse(localStorage.getItem("currentUser"));

    if (!user) return;

    let hallName =
        document.getElementById("hallName");

    if (!hallName) return;

    document.getElementById("hallName").innerHTML =
        "Name : " + user.name;

    document.getElementById("hallRoll").innerHTML =
        "Roll No : " + user.roll;

    document.getElementById("hallBranch").innerHTML =
        "Branch : " + user.branch;

    let hallEmail =
        document.getElementById("hallEmail");

    if (hallEmail)
        hallEmail.innerHTML =
            "Email : " + user.email;
}

// =======================
// CGPA CALCULATOR
// =======================

function calculateCGPA() {

    let s1 =
        Number(document.getElementById("s1")?.value || 0);

    let s2 =
        Number(document.getElementById("s2")?.value || 0);

    let s3 =
        Number(document.getElementById("s3")?.value || 0);

    let s4 =
        Number(document.getElementById("s4")?.value || 0);

    let cgpa =
        (s1 + s2 + s3 + s4) / 4;

    let result =
        document.getElementById("cgpa");

    if (result)
        result.innerHTML =
            "CGPA : " + cgpa.toFixed(2);
}

// =======================
// LOGOUT
// =======================

function logout() {

    localStorage.removeItem("currentUser");

    window.location.href =
        "login.html";
}

// =======================
// PAGE LOAD
// =======================

window.addEventListener("load", function () {

    loadDashboard();
    loadProfile();
    loadSidebar();
    loadMarks();
    loadAttendance();
    loadHallTicket();

});
function updateAttendance(){

    let newAttendance =
    document.getElementById("newAttendance").value;

    let currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    students.forEach(student => {

        if(student.email === currentUser.email){

            student.attendance = Number(newAttendance);

            currentUser = student;
        }

    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
    );

    alert("Attendance Updated");

    loadDashboard();
}

function updateCGPA(){

    let newCGPA =
    document.getElementById("newCGPA").value;

    let currentUser =
    JSON.parse(localStorage.getItem("currentUser"));

    let students =
    JSON.parse(localStorage.getItem("students")) || [];

    students.forEach(student => {

        if(student.email === currentUser.email){

            student.cgpa = Number(newCGPA);

            currentUser = student;
        }

    });

    localStorage.setItem(
        "students",
        JSON.stringify(students)
    );

    localStorage.setItem(
        "currentUser",
        JSON.stringify(currentUser)
    );

    alert("CGPA Updated");

    loadDashboard();
}
function updateAttendance(){

let attendance =
document.getElementById("newAttendance").value;

let user =
JSON.parse(localStorage.getItem("currentUser"));

let students =
JSON.parse(localStorage.getItem("students")) || [];

students.forEach(student=>{

if(student.email===user.email){

student.attendance =
Number(attendance);

user = student;

}

});

localStorage.setItem(
"students",
JSON.stringify(students)
);

localStorage.setItem(
"currentUser",
JSON.stringify(user)
);

alert("Attendance Updated");

loadDashboard();

}

function updateCGPA(){

let cgpa =
document.getElementById("newCGPA").value;

let user =
JSON.parse(localStorage.getItem("currentUser"));

let students =
JSON.parse(localStorage.getItem("students")) || [];

students.forEach(student=>{

if(student.email===user.email){

student.cgpa =
Number(cgpa);

user = student;

}

});

localStorage.setItem(
"students",
JSON.stringify(students)
);

localStorage.setItem(
"currentUser",
JSON.stringify(user)
);

alert("CGPA Updated");

loadDashboard();

}
function updateAttendance(){

let attendance =
document.getElementById("newAttendance").value;

if(attendance==""){
alert("Enter Attendance");
return;
}

let user =
JSON.parse(localStorage.getItem("currentUser"));

let students =
JSON.parse(localStorage.getItem("students")) || [];

students.forEach(student=>{

if(student.email===user.email){

student.attendance = Number(attendance);

user = student;

}

});

localStorage.setItem("students",JSON.stringify(students));
localStorage.setItem("currentUser",JSON.stringify(user));

alert("Attendance Updated");

location.reload();

}

function updateCGPA(){

let cgpa =
document.getElementById("newCGPA").value;

if(cgpa==""){
alert("Enter CGPA");
return;
}

let user =
JSON.parse(localStorage.getItem("currentUser"));

let students =
JSON.parse(localStorage.getItem("students")) || [];

students.forEach(student=>{

if(student.email===user.email){

student.cgpa = Number(cgpa);

user = student;

}

});

localStorage.setItem("students",JSON.stringify(students));
localStorage.setItem("currentUser",JSON.stringify(user));

alert("CGPA Updated");

location.reload();

}

function updateProfile(){

let phone =
document.getElementById("newPhone").value;

let branch =
document.getElementById("newBranch").value;

let user =
JSON.parse(localStorage.getItem("currentUser"));

let students =
JSON.parse(localStorage.getItem("students")) || [];

students.forEach(student=>{

if(student.email===user.email){

if(phone!=""){
student.phone = phone;
}

if(branch!=""){
student.branch = branch;
}

user = student;

}

});

localStorage.setItem("students",JSON.stringify(students));
localStorage.setItem("currentUser",JSON.stringify(user));

alert("Profile Updated");

location.reload();

}
const quizData = {

java: [

{
question:"Java is a ?",
options:["Language","Browser","OS","Database"],
answer:"Language"
},

{
question:"JVM stands for ?",
options:[
"Java Virtual Machine",
"Java Variable Method",
"Joint Virtual Machine",
"None"
],
answer:"Java Virtual Machine"
}

],

dbms: [

{
question:"DBMS stands for?",
options:[
"Database Management System",
"Data Machine System",
"Digital Base Management",
"None"
],
answer:"Database Management System"
}

]

};

function startQuiz(){

let subject =
document.getElementById("subject").value;

let questions =
quizData[subject];

let html="";

questions.forEach((q,index)=>{

html += `
<h3>${index+1}. ${q.question}</h3>
`;

q.options.forEach(option=>{

html += `
<input type="radio"
name="q${index}"
value="${option}">
${option}<br>
`;

});

html += "<hr>";

});

html += `
<button onclick="submitQuiz('${subject}')">
Submit Quiz
</button>
`;

document.getElementById("quizContainer").innerHTML =
html;

}
function submitQuiz(subject){

let questions =
quizData[subject];

let score = 0;

questions.forEach((q,index)=>{

let selected =
document.querySelector(
`input[name="q${index}"]:checked`
);

if(selected &&
selected.value===q.answer){

score++;

}

});

let percentage =
(score/questions.length)*100;
document.getElementById("result").innerHTML = `
<h2>Score : ${score}/${questions.length}</h2>

<h2>Percentage : ${percentage}%</h2>

<h2>${percentage >= 40 ? "PASS ✅" : "FAIL ❌"}</h2>

${percentage >= 40 ?
'<button onclick="generateCertificate()">Download Certificate</button>'
: ''
}
`;

saveQuizHistory(subject,score);

}
function saveQuizHistory(subject,score){

let history =
JSON.parse(
localStorage.getItem("quizHistory")
) || [];

history.push({

subject:subject,
score:score,
date:new Date().toLocaleDateString()

});

localStorage.setItem(
"quizHistory",
JSON.stringify(history)
);

}
function loadQuizHistory(){

let history =
JSON.parse(
localStorage.getItem("quizHistory")
) || [];

let html="";

history.forEach(item=>{

html += `
<tr>
<td>${item.date}</td>
<td>${item.subject}</td>
<td>${item.score}</td>
</tr>
`;

});

let table =
document.getElementById("historyTable");

if(table){
table.innerHTML = html;
}

}
function generateCertificate(){

let user =
JSON.parse(localStorage.getItem("currentUser"));

let studentName =
user ? user.name : "Student";

let date =
new Date().toLocaleDateString();

let certificate = `
========================================

        CERTIFICATE OF ACHIEVEMENT

This is to certify that

${studentName}

has successfully completed the LMS Quiz
and demonstrated satisfactory performance.

Date: ${date}

College LMS Portal

========================================
`;

let newWindow = window.open("", "_blank");

newWindow.document.write(`
<html>
<head>
<title>Certificate</title>

<style>
body{
font-family:Arial;
text-align:center;
padding:50px;
border:10px solid black;
margin:30px;
}
h1{
font-size:40px;
}
h2{
font-size:30px;
}
</style>

</head>

<body>

<h1>CERTIFICATE OF ACHIEVEMENT</h1>

<p>This is to certify that</p>

<h2>${studentName}</h2>

<p>
has successfully completed the LMS Quiz
and achieved a passing score.
</p>

<br>

<p>Date: ${date}</p>

<br><br>

<h3>College LMS Portal</h3>

</body>
</html>
`);

newWindow.document.close();

newWindow.print();

}