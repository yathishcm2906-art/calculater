
document.getElementById("resultForm").addEventListener("submit", function(event) {

    event.preventDefault();

    // Get student details
    let name = document.getElementById("name").value;
    let regno = document.getElementById("regno").value;
    let department = document.getElementById("department").value;

    // Get subject marks
    let s1 = Number(document.getElementById("sub1").value);
    let s2 = Number(document.getElementById("sub2").value);
    let s3 = Number(document.getElementById("sub3").value);

    // Calculate total and percentage
    let total = s1 + s2 + s3;
    let percentage = total / 3;

    // Calculate grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 50) {
        grade = "D";
    }
    else {
        grade = "F";
    }

    // Calculate result
    let status;

    if (s1 >= 35 && s2 >= 35 && s3 >= 35) {
        status = "PASS";
    }
    else {
        status = "FAIL";
    }

    // Display result
    let table = document.getElementById("resultTable");

    let row = table.insertRow();

    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = regno;
    row.insertCell(2).innerText = total + "/300";
    row.insertCell(3).innerText = percentage.toFixed(2) + "%";
    row.insertCell(4).innerText = grade;
    row.insertCell(5).innerText = status;

    // Clear form
    document.getElementById("resultForm").reset();

});

