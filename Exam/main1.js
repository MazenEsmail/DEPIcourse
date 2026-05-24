var model = ["Var", "if", "for", "marg", "css"];

var questions = [
    ["To Declare Variable using?", "Dim", "Var", "int", "Declare"],
    ["To using conditions using?", "loop", "for", "if", "while"],
    ["To using loop using?", "loop", "for", "if", "until"],
    ["To put spaces between div using?", "marg", "font", "if", "size"],
    ["To make style using?", "java", "php", "bootstrab", "css"]
];
var useranswer = [];
var q = 0;
var correct = 0;
var wrong = 0;
function loudQuestion() {
    var result = "<div><input type='text' name='question' class='form-control w-50 mt-3 'style='font-size: x-large'; value='" + questions[q][0] + "'> </div>";
    for (var i = 1; i <= 4; i++) {
        var isselected = useranswer[q] === questions[q][i] ? "checked" : "";
        result += "<div><input type='radio' name='answer' value='" + questions[q][i] + "'" + isselected + "> " + questions[q][i] + "</div>";
    }
    if (q === 0) {
        result += "<button type='button' onclick='Next()' class='btn btn-outline-success w-25 ms-5' >Next</button>";
    }
    else if (q != 0 && q != 4) {
        result += "<button type='button' onclick='Previous()' class='btn btn-outline-success w-15 ms-5 '>Previous</button>";
        result += "<button type='button' onclick='Next()' class='btn btn-outline-success w-15 ms-5' >Next</button>";
    }
    else {
        result += "<button type='button' onclick='Previous()' class='btn btn-outline-success w-15 ms-5 '>Previous</button>";
        result += "<button type='button' onclick='Finish()' class='btn btn-outline-success w-15 ms-5 '>Finish</button>";

    }
    document.getElementById("result").innerHTML = result;
}
function Previous() {
    q--;
    if (correct === 0&&wrong!=0) {
        wrong--;
    }
    else if(correct!=0&&wrong!=0){
        correct--;
        wrong--;
    }
    else{
        correct--;
    }
    loudQuestion();

}
function Next() {
    var selectanswer = document.querySelector("input[name='answer']:checked");
    if (!selectanswer) {
        alert("PLZ Select Your Answer First");
        return;
    }
    useranswer[q] = selectanswer.value;
    if (useranswer[q] === model[q]) {
        correct++;
    }
    else {
        wrong++;
    }
    q++;
    loudQuestion()
}
function Finish() {
    var selectanswer = document.querySelector("input[name='answer']:checked");
    if (!selectanswer) {
        alert("PLZ Select Your Answer First");
        return;
    }
    useranswer[q] = selectanswer.value;
    if (useranswer[q] === model[q]) {
        correct++;
    }
    else {
        wrong++;
    }
    alert("Quiz finished! Correct answers: " + correct + ", Wrong answers: " + wrong);
}
loudQuestion();

