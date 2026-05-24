
function calculateGrade() {
    var studentName, phase, totalDegree, countOfSubjects;
    studentName = document.getElementById("studentName").value;
    phase = document.getElementById("phase").value;
    totalDegree = document.getElementById("totalDegree").value;
    countOfSubjects = document.getElementById("countOfSubjects").value;
    
    var flag = true;
    if (!studentName || !phase || !totalDegree || !countOfSubjects) {
        document.getElementById("result").innerHTML = '<div class="alert alert-danger">Please fill out all fields.</div>';
        return;
    }
    if (totalDegree >(countOfSubjects*100)) {
        alert("you can't have more than "+(countOfSubjects*100)+" degree");
        flag=false;
    }
    if (countOfSubjects > 10) {
        alert("you can't have more than 10");
        flag=false;
    }
    var percentage = (totalDegree / (countOfSubjects * 100)) * 100,grade, gradeSign;
        
    

    if(flag==true)
    {
        
        switch (true) {
            case (percentage < 50):
                grade = "Fail";
                gradeSign = "F";
                break;
            case (percentage < 65):
                grade = "Pass";
                gradeSign = "D";
                break;
            case (percentage < 75):
                grade = "Good";
                gradeSign = "C";
                break;
            case (percentage < 85):
                grade = "Very Good";
                gradeSign = "B";
                break;
            default:
                grade = "Excellent";
                gradeSign = "A";
        }

        
        let result = '<table class="table table-bordered table-striped table-hover">';
    result += '<tr><td class="table-warning">Student:</td> <td>' + studentName + '</td></tr>';
    result += '<tr><td>Phase:</td> <td>' + phase + '</td></tr>';
    result += '<tr><td class="table-warning">Percentage:</td> <td>' + percentage.toFixed(2) + '%</td></tr>';
    result += '<tr><td>Grade:</td> <td>' + grade + '</td></tr>';
    result += '<tr><td class="table-warning">Grade Sign:</td> <td>' + gradeSign + '</td></tr>';
    result += '</table>';

    document.getElementById("result").innerHTML = result;
    }
    else{
        
    }

    


}



