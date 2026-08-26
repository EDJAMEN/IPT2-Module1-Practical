function addStudent() {
    const studentId = document.getElementById("studentId").value;
    const studentName = document.getElementById("studentName").value;

    if (studentId === "" || studentName === "") {
        alert("Please enter Student ID and Student Name.");
        return;
    }

    const table = document.getElementById("studentTable");
    const row = table.insertRow();

    row.insertCell(0).textContent = studentId;
    row.insertCell(1).textContent = studentName;

    document.getElementById("studentId").value = "";
    document.getElementById("studentName").value = "";
}