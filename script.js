const questions = [
    {
        level: "Easy",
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
        level: "Easy",
        question: "What is phishing?",
        answers: [
            "A type of cyber attack",
            "A programming language",
            "An antivirus",
            "A network cable"
        ],
        correct: 0
    },

    {
        level: "Easy",
        question: "Which is a strong password?",
        answers: [
            "123456",
            "password",
            "hello123",
            "T!9#kL2@pQ7"
        ],
        correct: 3
    },

    {
        level: "Medium",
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
        level: "Medium",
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
        level: "Medium",
        question: "What does a firewall help protect?",
        answers: [
            "A computer or network",
            "A keyboard only",
            "A monitor only",
            "A printer only"
        ],
        correct: 0
    },

    {
        level: "Hard",
        question: "What does XSS stand for?",
        answers: [
            "Cross-Site Scripting",
            "Extra Secure System",
            "Cross Security Server",
            "XML Secure Script"
        ],
        correct: 0
    },

    {
        level: "Hard",
        question: "What is SQL Injection?",
        answers: [
            "A database-related attack",
            "A type of firewall",
            "An encryption algorithm",
            "A password manager"
        ],
        correct: 0
    },

    {
        level: "Hard",
        question: "What does the CIA Triad represent?",
        answers: [
            "Confidentiality, Integrity, Availability",
            "Control, Internet, Access",
            "Cybersecurity, Identity, Authentication",
            "Confidentiality, Internet, Authorization"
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

    questionElement.textContent =
        "[" + question.level + "] " + question.question;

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

    questionElement.textContent = "🎉 Quiz Finished!";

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
