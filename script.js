// ===============================
// STUDENT DATA
// ===============================

let students = JSON.parse(localStorage.getItem("students")) || [
    {
        id: 1,
        name: "Arun",
        department: "AI & DS",
        maths: 85,
        dsa: 90,
        dbms: 78,
        ai: 92
    },
    {
        id: 2,
        name: "Priya",
        department: "CSE",
        maths: 76,
        dsa: 82,
        dbms: 74,
        ai: 80
    },
    {
        id: 3,
        name: "Rahul",
        department: "ECE",
        maths: 65,
        dsa: 70,
        dbms: 68,
        ai: 72
    },
    {
        id: 4,
        name: "Manju",
        department: "AI & DS",
        maths: 92,
        dsa: 88,
        dbms: 95,
        ai: 91
    }
];


// ===============================
// ELEMENTS
// ===============================

const studentForm = document.getElementById("studentForm");
const studentName = document.getElementById("studentName");
const department = document.getElementById("department");
const maths = document.getElementById("maths");
const dsa = document.getElementById("dsa");
const dbms = document.getElementById("dbms");
const ai = document.getElementById("ai");

const studentId = document.getElementById("studentId");

const studentTable = document.getElementById("studentTable");
const emptyMessage = document.getElementById("emptyMessage");

const searchInput = document.getElementById("searchInput");
const departmentFilter = document.getElementById("departmentFilter");
const sortMarks = document.getElementById("sortMarks");

const cancelEdit = document.getElementById("cancelEdit");

const themeToggle = document.getElementById("themeToggle");
const exportBtn = document.getElementById("exportBtn");


// ===============================
// SAVE DATA
// ===============================

function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}


// ===============================
// CALCULATE AVERAGE
// ===============================

function getAverage(student) {

    return (
        Number(student.maths) +
        Number(student.dsa) +
        Number(student.dbms) +
        Number(student.ai)
    ) / 4;
}


// ===============================
// CALCULATE GRADE
// ===============================

function getGrade(average) {

    if (average >= 90) {
        return "A+";
    }

    if (average >= 80) {
        return "A";
    }

    if (average >= 70) {
        return "B";
    }

    if (average >= 60) {
        return "C";
    }

    if (average >= 50) {
        return "D";
    }

    return "F";
}


// ===============================
// PASS / FAIL
// ===============================

function isPassed(student) {

    return (
        student.maths >= 40 &&
        student.dsa >= 40 &&
        student.dbms >= 40 &&
        student.ai >= 40
    );
}


// ===============================
// DISPLAY STUDENTS
// ===============================

function displayStudents() {

    let filteredStudents = [...students];

    // Search
    const searchText = searchInput.value.toLowerCase();

    if (searchText !== "") {

        filteredStudents = filteredStudents.filter(student =>
            student.name.toLowerCase().includes(searchText)
        );
    }


    // Department filter
    const selectedDepartment = departmentFilter.value;

    if (selectedDepartment !== "All") {

        filteredStudents = filteredStudents.filter(student =>
            student.department === selectedDepartment
        );
    }


    // Sorting
    if (sortMarks.value === "high") {

        filteredStudents.sort(
            (a, b) => getAverage(b) - getAverage(a)
        );
    }

    if (sortMarks.value === "low") {

        filteredStudents.sort(
            (a, b) => getAverage(a) - getAverage(b)
        );
    }


    studentTable.innerHTML = "";


    if (filteredStudents.length === 0) {

        emptyMessage.style.display = "block";
        return;

    } else {

        emptyMessage.style.display = "none";
    }


    filteredStudents.forEach(student => {

        const average = getAverage(student);
        const grade = getGrade(average);
        const passed = isPassed(student);

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>
                <strong>${student.name}</strong>
            </td>

            <td>
                ${student.department}
            </td>

            <td>
                ${average.toFixed(1)}
            </td>

            <td>
                <span class="grade">
                    ${grade}
                </span>
            </td>

            <td>
                <span class="${passed ? "status-pass" : "status-fail"}">
                    ${passed ? "Pass" : "Fail"}
                </span>
            </td>

            <td>

                <button
                    class="action-btn edit-btn"
                    onclick="editStudent(${student.id})"
                >
                    ✏️ Edit
                </button>

                <button
                    class="action-btn delete-btn"
                    onclick="deleteStudent(${student.id})"
                >
                    🗑️ Delete
                </button>

            </td>
        `;

        studentTable.appendChild(row);

    });
}


// ===============================
// UPDATE DASHBOARD
// ===============================

function updateDashboard() {

    const total = students.length;

    document.getElementById("totalStudents").innerText = total;


    if (total === 0) {

        document.getElementById("averageMark").innerText = "0";
        document.getElementById("passPercentage").innerText = "0%";
        document.getElementById("topPerformer").innerText = "-";

        updateAnalytics();

        return;
    }


    // Average
    const totalAverage = students.reduce(
        (sum, student) => sum + getAverage(student),
        0
    );

    const average = totalAverage / total;

    document.getElementById("averageMark").innerText =
        average.toFixed(1);


    // Pass percentage
    const passedStudents = students.filter(student =>
        isPassed(student)
    ).length;

    const passPercentage =
        (passedStudents / total) * 100;

    document.getElementById("passPercentage").innerText =
        passPercentage.toFixed(1) + "%";


    // Top performer
    const topStudent = [...students].sort(
        (a, b) => getAverage(b) - getAverage(a)
    )[0];

    document.getElementById("topPerformer").innerText =
        topStudent.name;


    updateAnalytics();
}


// ===============================
// SUBJECT ANALYTICS
// ===============================

function updateAnalytics() {

    if (students.length === 0) {

        setSubjectAverage("maths", 0);
        setSubjectAverage("dsa", 0);
        setSubjectAverage("dbms", 0);
        setSubjectAverage("ai", 0);

        return;
    }


    const mathsAvg =
        students.reduce((sum, s) => sum + Number(s.maths), 0)
        / students.length;

    const dsaAvg =
        students.reduce((sum, s) => sum + Number(s.dsa), 0)
        / students.length;

    const dbmsAvg =
        students.reduce((sum, s) => sum + Number(s.dbms), 0)
        / students.length;

    const aiAvg =
        students.reduce((sum, s) => sum + Number(s.ai), 0)
        / students.length;


    setSubjectAverage("maths", mathsAvg);
    setSubjectAverage("dsa", dsaAvg);
    setSubjectAverage("dbms", dbmsAvg);
    setSubjectAverage("ai", aiAvg);
}


function setSubjectAverage(subject, value) {

    document.getElementById(subject + "Average").innerText =
        value.toFixed(1);


    document.getElementById(subject + "Bar").style.width =
        value + "%";
}


// ===============================
// ADD / UPDATE STUDENT
// ===============================

studentForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name = studentName.value.trim();
    const dept = department.value;

    const mathsMark = Number(maths.value);
    const dsaMark = Number(dsa.value);
    const dbmsMark = Number(dbms.value);
    const aiMark = Number(ai.value);


    // Validation
    if (
        !name ||
        !dept ||
        mathsMark < 0 ||
        mathsMark > 100 ||
        dsaMark < 0 ||
        dsaMark > 100 ||
        dbmsMark < 0 ||
        dbmsMark > 100 ||
        aiMark < 0 ||
        aiMark > 100
    ) {

        alert("Please enter valid student details.");
        return;
    }


    // EDIT
    if (studentId.value !== "") {

        const id = Number(studentId.value);

        const student = students.find(
            student => student.id === id
        );


        if (student) {

            student.name = name;
            student.department = dept;
            student.maths = mathsMark;
            student.dsa = dsaMark;
            student.dbms = dbmsMark;
            student.ai = aiMark;

        }

        alert("Student updated successfully!");


    } else {

        // ADD NEW STUDENT

        const newStudent = {

            id: Date.now(),

            name: name,

            department: dept,

            maths: mathsMark,

            dsa: dsaMark,

            dbms: dbmsMark,

            ai: aiMark

        };


        students.push(newStudent);

        alert("Student added successfully!");
    }


    saveData();

    studentForm.reset();

    studentId.value = "";

    cancelEdit.hidden = true;

    displayStudents();

    updateDashboard();

});


// ===============================
// EDIT STUDENT
// ===============================

function editStudent(id) {

    const student = students.find(
        student => student.id === id
    );


    if (!student) {
        return;
    }


    studentId.value = student.id;

    studentName.value = student.name;

    department.value = student.department;

    maths.value = student.maths;

    dsa.value = student.dsa;

    dbms.value = student.dbms;

    ai.value = student.ai;


    cancelEdit.hidden = false;


    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// ===============================
// CANCEL EDIT
// ===============================

cancelEdit.addEventListener("click", function() {

    studentForm.reset();

    studentId.value = "";

    cancelEdit.hidden = true;

});


// ===============================
// DELETE STUDENT
// ===============================

function deleteStudent(id) {

    const student = students.find(
        student => student.id === id
    );


    if (!student) {
        return;
    }


    const confirmDelete = confirm(
        `Delete ${student.name}?`
    );


    if (!confirmDelete) {
        return;
    }


    students = students.filter(
        student => student.id !== id
    );


    saveData();

    displayStudents();

    updateDashboard();
}


// ===============================
// SEARCH
// ===============================

searchInput.addEventListener(
    "input",
    displayStudents
);


// ===============================
// DEPARTMENT FILTER
// ===============================

departmentFilter.addEventListener(
    "change",
    displayStudents
);


// ===============================
// SORT
// ===============================

sortMarks.addEventListener(
    "change",
    displayStudents
);


// ===============================
// DARK / LIGHT MODE
// ===============================

themeToggle.addEventListener("click", function() {

    document.body.classList.toggle("dark");


    const darkMode =
        document.body.classList.contains("dark");


    if (darkMode) {

        themeToggle.innerText = "☀️ Light Mode";

        localStorage.setItem(
            "theme",
            "dark"
        );

    } else {

        themeToggle.innerText = "🌙 Dark Mode";

        localStorage.setItem(
            "theme",
            "light"
        );
    }

});


// ===============================
// LOAD SAVED THEME
// ===============================

const savedTheme =
    localStorage.getItem("theme");


if (savedTheme === "dark") {

    document.body.classList.add("dark");

    themeToggle.innerText = "☀️ Light Mode";
}


// ===============================
// EXPORT DATA
// ===============================

exportBtn.addEventListener("click", function() {

    if (students.length === 0) {

        alert("No student data available.");
        return;
    }


    let csv =
        "Name,Department,Maths,DSA,DBMS,AI,Average,Grade,Status\n";


    students.forEach(student => {

        const average =
            getAverage(student).toFixed(1);

        const grade =
            getGrade(getAverage(student));

        const status =
            isPassed(student)
                ? "Pass"
                : "Fail";


        csv +=
            `"${student.name}",` +
            `"${student.department}",` +
            `${student.maths},` +
            `${student.dsa},` +
            `${student.dbms},` +
            `${student.ai},` +
            `${average},` +
            `${grade},` +
            `${status}\n`;

    });


    const blob = new Blob(
        [csv],
        { type: "text/csv" }
    );


    const url =
        URL.createObjectURL(blob);


    const link =
        document.createElement("a");


    link.href = url;

    link.download =
        "student-performance.csv";


    link.click();


    URL.revokeObjectURL(url);

});


// ===============================
// INITIAL LOAD
// ===============================

displayStudents();

updateDashboard();