const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyperlinks Text Mark Language",
            "Home Tool Markup Language"
        ],
        correct: 0
    },

    {
        question: "What does CSS stand for?",
        answers: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        correct: 1
    },

    {
        question: "What does JS stand for?",
        answers: [
            "JavaScript",
            "JavaStyle",
            "JustScript",
            "JavaSystem"
        ],
        correct: 0
    },

    {
        question: "Which language is used to style a webpage?",
        answers: [
            "HTML",
            "Python",
            "CSS",
            "JavaScript"
        ],
        correct: 2
    },

    {
        question: "Which language is used to add interactivity?",
        answers: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        correct: 2
    },

    {
        question: "Which symbol is used for an ID in CSS?",
        answers: [
            ".",
            "#",
            "@",
            "*"
        ],
        correct: 1
    },

    {
        question: "Which symbol is used for a class in CSS?",
        answers: [
            "#",
            "@",
            ".",
            "$"
        ],
        correct: 2
    },

    {
        question: "Which method selects an element by ID?",
        answers: [
            "getElementById()",
            "getElement()",
            "selectById()",
            "findElement()"
        ],
        correct: 0
    },

    {
        question: "Which keyword creates a variable in JavaScript?",
        answers: [
            "variable",
            "let",
            "create",
            "newVariable"
        ],
        correct: 1
    },

    {
        question: "Which method is used to listen for a click?",
        answers: [
            "click()",
            "addEventListener()",
            "listenClick()",
            "onClickEvent()"
        ],
        correct: 1
    }
];


// DOM elementlarni olish

const questionNumber = document.getElementById("questionNumber");
const question = document.getElementById("question");
const answers = document.getElementById("answers");
const nextBtn = document.getElementById("nextBtn");
const scoreElement = document.getElementById("score");


// Boshlang'ich qiymatlar

let currentQuestion = 0;
let score = 0;


// Savolni ekranga chiqarish

function showQuestion() {

    const current = questions[currentQuestion];

    questionNumber.textContent = currentQuestion + 1;

    question.textContent = current.question;

    answers.innerHTML = "";

    for (let i = 0; i < current.answers.length; i++) {

        const button = document.createElement("button");

        button.classList.add("answer");

        button.textContent = current.answers[i];

        button.addEventListener("click", function () {

            if (i === current.correct) {

                button.style.background = "lightgreen";

                score++;

                scoreElement.textContent = score;

            } else {

                button.style.background = "salmon";

            }

        });

        answers.appendChild(button);
    }
}


// Next button

nextBtn.addEventListener("click", function () {

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    } else {

        question.textContent = "🎉 Quiz Finished!";

        answers.innerHTML = `
            <h2>Your Score</h2>
            <h2>${score} / ${questions.length}</h2>
        `;

        nextBtn.textContent = "Restart Quiz";

        nextBtn.onclick = function () {
            location.reload();
        };
    }

});


// Birinchi savolni chiqarish

showQuestion();