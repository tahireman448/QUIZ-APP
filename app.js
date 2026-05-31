var quizData = [
{
    question: "What does HTML stand for?",
    a: "Hyper Text Markup Language",
    b: "Home Tool Markup Language",
    c: "Hyper Transfer Machine Language",
    d: "Hyper Text Machine Language",
    correct: "a"
},
{
    question: "Which language is used for styling web pages?",
    a: "HTML",
    b: "CSS",
    c: "Java",
    d: "Python",
    correct: "b"
},
{
    question: "Which language is used for web interactivity?",
    a: "CSS",
    b: "HTML",
    c: "JavaScript",
    d: "SQL",
    correct: "c"
},
{
    question: "Which company developed JavaScript?",
    a: "Microsoft",
    b: "Google",
    c: "Netscape",
    d: "Apple",
    correct: "c"
},
{
    question: "What does API stand for?",
    a: "Application Programming Interface",
    b: "Advanced Program Interface",
    c: "Application Process Integration",
    d: "Applied Program Internet",
    correct: "a"
}
];

var question = document.getElementById("question");
var opt1 = document.getElementById("opt1");
var opt2 = document.getElementById("opt2");
var opt3 = document.getElementById("opt3");
var opt4 = document.getElementById("opt4");

var answers = document.querySelectorAll("input[name='answer']");
var nextBtn = document.getElementById("nextBtn");

var currentQuestion = 0;
var score = 0;

function loadQuestion() {

    deselectAnswers();

    var q = quizData[currentQuestion];

    question.innerText =
    (currentQuestion + 1) + ". " + q.question;

    opt1.innerText = q.a;
    opt2.innerText = q.b;
    opt3.innerText = q.c;
    opt4.innerText = q.d;
}

function deselectAnswers() {

    answers.forEach(function(answer){
        answer.checked = false;
    });

}

function getSelected() {

    var answer = null;

    answers.forEach(function(radio,index){

        if(radio.checked){

            if(index === 0){
                answer = "a";
            }
            else if(index === 1){
                answer = "b";
            }
            else if(index === 2){
                answer = "c";
            }
            else{
                answer = "d";
            }

        }

    });

    return answer;
}

nextBtn.addEventListener("click", function(){

    var selected = getSelected();

    if(selected === null){
        alert("Select an answer");
        return;
    }

    if(selected === quizData[currentQuestion].correct){
        score++;
    }

    currentQuestion++;

    if(currentQuestion < quizData.length){

        loadQuestion();

    }else{

        document.getElementById("quiz-box").innerHTML = `
            <h2>Quiz Finished</h2>
            <p>Your Score: ${score} / ${quizData.length}</p>
            <br>
            <button onclick="location.reload()">Restart Quiz</button>
        `;
    }

});

loadQuestion();