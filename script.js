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
        question: "Which one is a strong password?",
        answers: [
            "12345678",
            "password",
            "Nora123",
            "T9#kL2!qP7"
        ],
        correct: 3
    },

    {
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
        question: "Which protocol is commonly used to securely browse websites?",
        answers: [
            "HTTP",
            "HTTPS",
            "FTP",
            "Telnet"
        ],
        correct: 1
    }
];

let currentQuestion = 0;
let score = 0;

const questionElement = document.getElementById("question");
const answersElement = document.getElementById("answers");
const scoreElement = document.getElementById("score");
const nextButton = document.getElementById("nextBtn");

function showQuestion() {
    const question = questions[currentQuestion];

    questionElement.textContent = question.question;
    answersElement.innerHTML = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");

        button.textContent = answer;
        button.classList.add("answer");

        button.addEventListener("click", () => {
            if (index === question.correct) {
                score++;
                scoreElement.textContent = `Score: ${score}`;
                alert("✅ Correct!");
            } else {
                alert("❌ Wrong answer!");
            }
        });

        answersElement.appendChild(button);
    });
}

nextButton.addEventListener("click", () => {
    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        questionElement.textContent = `🎉 Quiz Finished! Your score is ${score}/${questions.length}`;
        answersElement.innerHTML = "";
        nextButton.style.display = "none";
    }
});

showQuestion();
  
