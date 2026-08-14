const questions = [
    {
        question: "What does VPN stand for?",
        answers: [
            "Virtual Private Network",
            "Very Private Number",
            "Virtual Public Network",
            "Verified Private Network"
        ],
        correct: 0
    },
    {
        question: "What does HTTPS provide?",
        answers: [
            "Encrypted communication",
            "Faster internet",
            "More storage",
            "Free Wi-Fi"
        ],
        correct: 0
    },
    {
        question: "What is phishing?",
        answers: [
            "A type of cyber attack",
            "A programming language",
            "A computer game",
            "An antivirus"
        ],
        correct: 0
    },
    {
        question: "What does malware mean?",
        answers: [
            "Malicious software",
            "Network hardware",
            "A secure password",
            "Cloud storage"
        ],
        correct: 0
    },
    {
        question: "Which one is a strong password?",
        answers: [
            "123456",
            "password",
            "Nora2008",
            "T!9#kL2@pQ7"
        ],
        correct: 3
    },
    {
        question: "What does firewall help protect?",
        answers: [
            "A computer or network",
            "A keyboard only",
            "A monitor only",
            "A printer only"
        ],
        correct: 0
    },
    {
        question: "What is encryption?",
        answers: [
            "Protecting data by converting it into a coded form",
            "Deleting files",
            "Increasing internet speed",
            "Installing games"
        ],
        correct: 0
    },
    {
        question: "What does 2FA mean?",
        answers: [
            "Two-Factor Authentication",
            "Two File Access",
            "Two Firewall Applications",
            "Fast Authentication"
        ],
        correct: 0
    },
    {
        question: "Which is an example of sensitive information?",
        answers: [
            "A public website",
            "A password",
            "A weather forecast",
            "A game title"
        ],
        correct: 1
    },
    {
        question: "What is cybersecurity?",
        answers: [
            "Protecting systems, networks and data",
            "Creating video games",
            "Designing websites only",
            "Repairing keyboards"
        ],
        correct: 0
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const scoreElement = document.getElementById("score");
const nextButton = document.getElementById("nextBtn");
const restartButton = document.getElementById("restartBtn");

function showQuestion() {

    const question = questions[currentQuestion];

    questionElement.textContent = question.question;

    answersElement.innerHTML = "";

    question.answers.forEach((answer, index) => {

        const button = document.createElement("button");

        button.textContent = answer;

        button.addEventListener("click", () => {
            checkAnswer(index);
        });

        answersElement.appendChild(button);
    });

    nextButton.style.display = "none";
}

function checkAnswer(selectedAnswer) {

    const correctAnswer = questions[currentQuestion].correct;

    const buttons = answersElement.querySelectorAll("button");

    buttons.forEach(button => {
        button.disabled = true;
    });

    if (selectedAnswer === correctAnswer) {
        score++;
        scoreElement.textContent = "Score: " + score;
        buttons[selectedAnswer].style.backgroundColor = "#4CAF50";
    } else {
        buttons[selectedAnswer].style.backgroundColor = "#f44336";
        buttons[correctAnswer].style.backgroundColor = "#4CAF50";
    }

    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showFinalScore();
    }
});

function showFinalScore() {

    questionElement.textContent =
        "🎉 Quiz Finished!";

    answersElement.innerHTML =
        "<h2>Your final score is " +
        score +
        " / " +
        questions.length +
        "</h2>";

    nextButton.style.display = "none";
    restartButton.style.display = "block";
}

restartButton.addEventListener("click", () => {

    currentQuestion = 0;
    score = 0;

    scoreElement.textContent = "Score: 0";

    restartButton.style.display = "none";

    showQuestion();
});

restartButton.style.display = "none";

showQuestion(); 
