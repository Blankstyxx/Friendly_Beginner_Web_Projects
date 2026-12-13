const questionElement = document.querySelector(".question");
const optionButtons = document.querySelectorAll(".option");
const messageElement = document.querySelector(".message");
const nextButton = document.querySelector(".next-btn");
const restartButton = document.querySelector(".restart-btn");
const scoreElement = document.querySelector(".score-value");
const questionNumber = document.querySelector(".question-number");
const questionProgress = document.querySelector(".question-progress");

const questions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "High Tech Modern Language",
            "Hyperlink Text Management Language",
            "Home Tool Markup Language"
        ],
        answer: "Hyper Text Markup Language"
    },

    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },

    {
        question: "Which language is used to make a webpage interactive?",
        options: [
            "HTML",
            "CSS",
            "JavaScript",
            "SQL"
        ],
        answer: "JavaScript"
    },
    {
        question: "What tag creates a heading in HTML?",
        options: ["<h1>", "<head>", "<header>", "<title>"],
        answer: "<h1>"
    },
    {
        question: "Which property changes text color in CSS?",
        options: ["font", "text", "color", "foreground"],
        answer: "color"
    },
    {
        question: "Which method writes content to the browser console?",
        options: ["console.write()", "console.log()", "print()", "log.write()"],
        answer: "console.log()"
    },
    {
        question: "Which HTML element contains JavaScript code?",
        options: ["<script>", "<js>", "<code>", "<program>"],
        answer: "<script>"
    },
    {
        question: "Which CSS unit is relative to the root font size?",
        options: ["px", "em", "rem", "%"],
        answer: "rem"
    },
    {
        question: "Which JavaScript keyword declares a block-scoped variable?",
        options: ["var", "let", "static", "define"],
        answer: "let"
    },
    {
        question: "What does DOM stand for?",
        options: ["Document Object Model", "Data Output Method", "Digital Object Map", "Document Order Mode"],
        answer: "Document Object Model"
    }
];

let currentQuestion = 0;
let score = 0;
let answered = false;
const QUIZ_KEY = "quiz-state";


// Display question
function showQuestion() {
    const question = questions[currentQuestion];

    questionElement.textContent = question.question;
    questionNumber.textContent =
        `Question ${currentQuestion + 1} of ${questions.length}`;
    questionProgress.max = questions.length;
    questionProgress.value = currentQuestion + 1;
    questionProgress.textContent =
        `${currentQuestion + 1} of ${questions.length}`;

    optionButtons.forEach((button, index) => {
        button.textContent = question.options[index];

        button.disabled = false;

        button.classList.remove("correct", "wrong");
    });

    messageElement.textContent = "";
    answered = false;

    nextButton.style.display = "none";
    restartButton.style.display = "none";
}


// Check answer
function checkAnswer(selectedButton) {
    if (answered) return;

    answered = true;

    const selectedAnswer = selectedButton.textContent;
    const correctAnswer = questions[currentQuestion].answer;

    optionButtons.forEach((button) => {
        button.disabled = true;

        if (button.textContent === correctAnswer) {
            button.classList.add("correct");
        }
    });

    if (selectedAnswer === correctAnswer) {
        score++;

        scoreElement.textContent = score;
        messageElement.textContent = "Correct! ";
        selectedButton.classList.add("correct");
    } else {
        messageElement.textContent = "Wrong answer!";
        selectedButton.classList.add("wrong");
    }

    nextButton.style.display = "block";
}


// Next question
function nextQuestion() {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        questionElement.textContent = "Quiz completed";
        questionNumber.textContent = "Quiz complete";
        questionProgress.value = questions.length;
        questionProgress.textContent = `${questions.length} of ${questions.length}`;

        messageElement.textContent =
            `You scored ${score} out of ${questions.length}.`;

        optionButtons.forEach((button) => {
            button.style.display = "none";
        });

        nextButton.style.display = "none";
        restartButton.style.display = "block";
        localStorage.setItem(QUIZ_KEY, JSON.stringify({
            completed: true,
            score: score,
            total: questions.length
        }));
    }
}

function restartQuiz() {
    localStorage.removeItem(QUIZ_KEY);
    currentQuestion = 0;
    score = 0;
    scoreElement.textContent = "0";
    optionButtons.forEach((button) => {
        button.style.display = "block";
    });
    showQuestion();
}


// Option button events
optionButtons.forEach((button) => {
    button.addEventListener("click", () => {
        checkAnswer(button);
    });
});


// Next button event
nextButton.addEventListener("click", nextQuestion);
restartButton.addEventListener("click", restartQuiz);


// Start quiz
showQuestion();
