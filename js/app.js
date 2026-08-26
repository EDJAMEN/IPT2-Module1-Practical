document.getElementById("addStudentButton").addEventListener("click", addStudent);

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