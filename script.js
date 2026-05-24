// Array to store students
let students = JSON.parse(localStorage.getItem("students")) || [];

// DOM elements
const form = document.getElementById("gradeForm");
const studentName = document.getElementById("studentName");
const studentGrade = document.getElementById("studentGrade");
const studentList = document.getElementById("studentList");
const averageGrade = document.getElementById("averageGrade");

// Display students when page loads
displayStudents();

// Form submit event
form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = studentName.value.trim();
  const grade = Number(studentGrade.value);

  // Validate input
  if (name === "") {
    alert("Student name cannot be empty.");
    return;
  }

  if (isNaN(grade) || grade < 0 || grade > 100) {
    alert("Grade must be a number between 0 and 100.");
    return;
  }

  // Student object
  const student = {
    id: Date.now(),
    name: name,
    grade: grade,
  };

  // Add student to array
  students.push(student);

  // Save to local storage
  saveToLocalStorage();

  // Display updated student list
  displayStudents();

  // Reset form
  form.reset();
});

// Function to display students
function displayStudents() {
  studentList.innerHTML = "";

  const avg = calculateAverage();

  students.forEach((student) => {
    const row = document.createElement("tr");

    // Highlight students with grade above average
    if (student.grade > avg) {
      row.classList.add("above-average");
    }

    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.grade}</td>
      <td>
        <button class="delete-btn" onclick="deleteStudent(${student.id})">
          Delete
        </button>
      </td>
    `;

    studentList.appendChild(row);
  });

  averageGrade.textContent = `Average Grade: ${avg.toFixed(2)}`;
}

// Function to calculate average grade
function calculateAverage() {
  if (students.length === 0) return 0;

  let total = 0;

  students.forEach((student) => {
    total += student.grade;
  });

  return total / students.length;
}

// Function to delete student
function deleteStudent(id) {
  students = students.filter((student) => student.id !== id);

  saveToLocalStorage();
  displayStudents();
}

// Save to local storage
function saveToLocalStorage() {
  localStorage.setItem("students", JSON.stringify(students));
}