var question = [
    {
        question: "Hyper text Markup Language",
        choices: ["Jquery", "HTML", "CSS", "XML"],
        answer: "HTML"
    },
    {
        question: "cascading style sheet",
        choices: ["Jquery", "HTML", "CSS", "XML"],
        answer: "CSS"
    },
    {
        question: "which javascript framework is used for making responsive web pages",
        choices: ["react", "HTML", "Django", "Saas"],
        answer: "react"
    },
    {
        question: "which is backend language",
        choices: ["php", "HTML", "react", "all"],
        answer: "php"
    },
    {
        question: "which is best for AI",
        choices: ["python", "HTML", "CSS", "XML"],
        answer: "python"
    }
];

var currentquestionIndex = 0;
var score = 0;

// Display Questions
function displayquestion() {

    if (currentquestionIndex < question.length) {

        var currentquestion = question[currentquestionIndex];

        document.getElementById("question").innerText =
            currentquestion.question;

        for (let i = 0; i < currentquestion.choices.length; i++) {

            let button = document.getElementById("btn" + i);

            button.innerText = currentquestion.choices[i];

            button.onclick = function () {
                checkanswer(currentquestion.choices[i]);
            };
        }

        document.getElementById("progress").innerText =
            "Question " + (currentquestionIndex + 1) +
            " of " + question.length;

    } else {

        showscores();

    }
}

// Show Score
function showscores() {

    document.getElementById("quiz").innerHTML =
        "<h2>Quiz Completed!</h2><h2>Your Score: " +
        score +
        "</h2><a href='index.html'>Take Quiz Again</a>";

}

// Check Answer
function checkanswer(answer) {

    var currentanswer = question[currentquestionIndex].answer;

    if (answer === currentanswer) {
        score++;
    }

    currentquestionIndex++;
    displayquestion();
}

// Countdown Timer
var timeLeft = 60;

var countdownelement = document.getElementById("count-down");

function startCountdown() {

    var timer = setInterval(function () {

        if (timeLeft <= 0) {
            clearInterval(timer);
            showscores();
        } else {

            countdownelement.innerText =
                "Time Left: " + timeLeft + " Seconds";

            timeLeft--;
        }

    }, 1000);
}

// Start Quiz
displayquestion();
startCountdown();