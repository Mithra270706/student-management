
// Get elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");

const nameInput = document.getElementById("name");
const regInput = document.getElementById("regNo");
const departmentInput = document.getElementById("department");
const courseInput = document.getElementById("course");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");

const searchInput = document.getElementById("search");
const filterDepartment = document.getElementById("filterDepartment");

const totalStudents = document.getElementById("totalStudents");
const totalDepartments = document.getElementById("totalDepartments");
const totalCourses = document.getElementById("totalCourses");

const editIndex = document.getElementById("editIndex");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
const emptyMessage = document.getElementById("emptyMessage");

// Load saved data
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// Save data
function saveData() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Update dashboard
function updateDashboard() {
    totalStudents.textContent = students.length;

    const departments = new Set(
        students.map(student => student.department)
    );

    const courses = new Set(
        students.map(student => student.course)
    );

    totalDepartments.textContent = departments.size;
    totalCourses.textContent = courses.size;
}

// Display students
function displayStudents() {

    studentList.innerHTML = "";

    const searchValue = searchInput.value.toLowerCase();
    const departmentValue = filterDepartment.value;

    let filteredStudents = students
        .map((student, index) => ({ student, index }))
        .filter(item => {
            const student = item.student;

            const matchesSearch =
                student.name.toLowerCase().includes(searchValue) ||
                student.regNo.toLowerCase().includes(searchValue);

            const matchesDepartment =
                departmentValue === "" ||
                student.department === departmentValue;

            return matchesSearch && matchesDepartment;
        });

    emptyMessage.hidden = filteredStudents.length !== 0;

    filteredStudents.forEach(item => {

        const student = item.student;
        const index = item.index;

        const row = document.createElement("tr");

        [
            student.name,
            student.regNo,
            student.department,
            student.course,
            student.email,
            student.phone
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";
        editButton.addEventListener("click", () => editStudent(index));

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";
        deleteButton.addEventListener("click", () => deleteStudent(index));

        actionCell.append(editButton, deleteButton);
        row.appendChild(actionCell);

        studentList.appendChild(row);
    });

    updateDashboard();
}

// Add or Update Student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const student = {
        name: nameInput.value.trim(),
        regNo: regInput.value.trim(),
        department: departmentInput.value,
        course: courseInput.value,
        email: emailInput.value.trim(),
        phone: phoneInput.value.trim()
    };

    const index = editIndex.value;

    const duplicate = students.some((item, i) =>
        item.regNo.toLowerCase() === student.regNo.toLowerCase() &&
        String(i) !== index
    );

    if (duplicate) {
        alert("Register number already exists!");
        return;
    }

    if (index !== "") {
        students[Number(index)] = student;
        alert("Student updated successfully!");
    } else {
        students.push(student);
        alert("Student added successfully!");
    }

    saveData();
    displayStudents();
    resetForm();
});

// Edit Student
function editStudent(index) {

    const student = students[index];

    nameInput.value = student.name;
    regInput.value = student.regNo;
    departmentInput.value = student.department;
    courseInput.value = student.course;
    emailInput.value = student.email;
    phoneInput.value = student.phone;

    editIndex.value = index;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    document.getElementById("addStudent").scrollIntoView({
        behavior: "smooth"
    });
}

// Delete Student
function deleteStudent(index) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (confirmDelete) {
        students.splice(index, 1);

        saveData();
        displayStudents();

        alert("Student deleted successfully!");
    }
}

// Reset Form
function resetForm() {

    studentForm.reset();

    editIndex.value = "";

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// Cancel edit
cancelBtn.addEventListener("click", resetForm);

// Search
searchInput.addEventListener("input", displayStudents);

// Department filter
filterDepartment.addEventListener("change", displayStudents);

// Initial display
displayStudents();
