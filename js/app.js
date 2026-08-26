const addStudentButton = document.getElementById("addStudentButton");
if (addStudentButton) {
    addStudentButton.addEventListener("click", addStudent);
}

function addStudent() {
    const fields = ["idNumber", "firstName", "middleName", "lastName"];
    const values = fields.map((fieldId) => document.getElementById(fieldId).value.trim());

    if (values.some((value) => value === "")) {
        alert("Please complete all student fields.");
        return;
    }

    const row = document.getElementById("table-content").insertRow();

    values.forEach((value) => {
        row.insertCell().textContent = value;
    });

    document.getElementById("studentForm").reset();
}

const addSubjectButton = document.getElementById("addSubject");
if (addSubjectButton) {
    addSubjectButton.addEventListener("click", addSubject);
}

function addSubject() {
    const subjectCode = document.getElementById("subjectCode").value.trim();
    const subjectName = document.getElementById("subjectName").value.trim();
    const units = document.getElementById("units").value.trim();

    if (subjectCode === "" || subjectName === "" || units === "") {
        alert("Please complete all subject fields.");
        return;
    }

    const row = document.getElementById("table-content").insertRow();
    row.insertCell(0).textContent = subjectCode;
    row.insertCell(1).textContent = subjectName;
    row.insertCell(2).textContent = units;

    document.getElementById("subjectForm").reset();
}