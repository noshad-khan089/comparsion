function checkStudents() {

    for (var i = 1; i <= 3; i++) {

        var marks = Number(prompt("Enter marks of student " + i));

        if (marks >= 50 && marks <= 100) {
            alert("Student " + i + " Pass");
        } 
        else if (marks < 50 && marks >= 0) {
            alert("Student " + i + " Fail");
        } 
        else {
            alert("Invalid marks");
        }
    }
}

checkStudents();