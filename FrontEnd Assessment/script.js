function calculateAttendance(event) {


    var empId = document.getElementById("employeeId").value;
    var empName = document.getElementById("employeeName").value;
    var workingDays = document.getElementById("workingDays").value;
    var presentDays = document.getElementById("presentDays").value;
    var leaveDays = document.getElementById("leaveDays").value;

    var totalDays = Number(workingDays);
    var attendedDays = Number(presentDays);
    var missedDays = Number(leaveDays);

    if (attendedDays > totalDays) {
        alert("Present Days cannot be greater than Working Days!");
        return; 
    }

    if (missedDays > totalDays) {
        alert("Leave Days cannot be greater than Working Days!");
        return;
    }

    var percentage = (attendedDays / totalDays) * 100;
    var finalPercentage = Math.round(percentage);

    var statusText = "";

    if (finalPercentage >= 90) {
        statusText = "Excellent";
    } else if (finalPercentage >= 75) {
        statusText = "Good";
    } else if (finalPercentage >= 50) {
        statusText = "Average";
    } else {
        statusText = "Poor";
    }

    var tableBody = document.getElementById("attendanceRecords");
    var newRow = document.createElement("tr");

    var idColumn = document.createElement("td");
    idColumn.textContent = empId;

    var nameColumn = document.createElement("td");
    nameColumn.textContent = empName;

    var percentColumn = document.createElement("td");
    percentColumn.textContent = finalPercentage + "%";

    var statusColumn = document.createElement("td");
    statusColumn.textContent = statusText;

    newRow.appendChild(idColumn);
    newRow.appendChild(nameColumn);
    newRow.appendChild(percentColumn);
    newRow.appendChild(statusColumn);

    tableBody.appendChild(newRow);

    document.getElementById("attendanceForm").reset();
}