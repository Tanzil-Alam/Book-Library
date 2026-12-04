const questions = [
    {
        question: "What is Law 1 of 'The 48 Laws of Power'?",
        answers: [
            {
                text: "Never outshine the master",
                correct: true,
            },
            {
                text: "Conceal your intentions",
                correct: false,
            },
            {
                text: "Win through your actions, never through argument",
                correct: false,
            },
            {
                text: "Keep others in suspended terror",
                correct: false,
            },
        ],
    },
    {
        question: "Why does Law 2 advise: 'Never put too much trust in friends, learn how to use enemies'?",
        answers: [
            {
                text: "Friends are often envious and resentful, whereas a former enemy has more to prove",
                correct: true,
            },
            {
                text: "Enemies always tell the truth while friends lie to protect you",
                correct: false,
            },
            {
                text: "Friends never share useful information",
                correct: false,
            },
            {
                text: "You should avoid all alliances completely",
                correct: false,
            },
        ],
    },
    {
        question: "What does Law 3 ('Conceal your intentions') recommend you do to keep people off-balance?",
        answers: [
            {
                text: "Use smoke screens, red herrings, and false sincerity",
                correct: true,
            },
            {
                text: "Announce every plan in advance so others respect your honesty",
                correct: false,
            },
            {
                text: "Speak loudly and explain your motives at every meeting",
                correct: false,
            },
            {
                text: "Write down your strategy and share it with allies",
                correct: false,
            },
        ],
    },
    {
        question: "According to Law 4 ('Always say less than necessary'), what happens when you talk too much?",
        answers: [
            {
                text: "You appear ordinary and risk slipping out foolish remarks",
                correct: true,
            },
            {
                text: "You gain total control over every conversation",
                correct: false,
            },
            {
                text: "People automatically treat you as an authority",
                correct: false,
            },
            {
                text: "Your secrets become harder to guess",
                correct: false,
            },
        ],
    },
    {
        question: "Law 5 states: 'So much depends on reputation—guard it with your life.' How can reputation be lost?",
        answers: [
            {
                text: "Carelessness or attacks from rivals can destroy it quickly, requiring vigilance to defend",
                correct: true,
            },
            {
                text: "Reputation cannot be damaged once established",
                correct: false,
            },
            {
                text: "Only legal defeats affect a person's reputation",
                correct: false,
            },
            {
                text: "Silence always ruins a reputation",
                correct: false,
            },
        ],
    },
    {
        question: "What does Law 6 ('Court attention at all costs') emphasize?",
        answers: [
            {
                text: "Being noticed is critical; stand out through mystery, boldness, or contrast rather than blending in",
                correct: true,
            },
            {
                text: "Stay completely invisible in every social setting",
                correct: false,
            },
            {
                text: "Copy the exact behavior of everyone around you",
                correct: false,
            },
            {
                text: "Avoid public appearances at all times",
                correct: false,
            },
        ],
    },
    {
        question: "What is the core principle of Law 7 ('Get others to do the work for you, but always take the credit')?",
        answers: [
            {
                text: "Use others' skill and effort while keeping your own name tied to the final achievement",
                correct: true,
            },
            {
                text: "Do every task yourself so nobody knows your methods",
                correct: false,
            },
            {
                text: "Give all credit to subordinates to build loyalty",
                correct: false,
            },
            {
                text: "Refuse help from anyone with specialized skills",
                correct: false,
            },
        ],
    },
    {
        question: "Law 8 advises: 'Make other people come to you—use bait if necessary.' Why is this effective?",
        answers: [
            {
                text: "When you force others to act first, you control the timing and keep them on the defensive",
                correct: true,
            },
            {
                text: "Chasing others shows high energy and generosity",
                correct: false,
            },
            {
                text: "Waiting passively guarantees others will surrender",
                correct: false,
            },
            {
                text: "Baiting people eliminates all competition permanently",
                correct: false,
            },
        ],
    },
    {
        question: "What does Law 9 ('Win through your actions, never through argument') warn against?",
        answers: [
            {
                text: "Arguments rarely change minds and breed resentment; demonstration proves your point cleanly",
                correct: true,
            },
            {
                text: "Debating publicly is the fastest way to win loyalty",
                correct: false,
            },
            {
                text: "Explaining logic in detail always convinces stubborn rivals",
                correct: false,
            },
            {
                text: "Actions matter less than winning a verbal debate",
                correct: false,
            },
        ],
    },
    {
        question: "What does Law 10 ('Infection: avoid the unhappy and unlucky') caution about?",
        answers: [
            {
                text: "Emotional states and bad fortune can rub off on you through close association",
                correct: true,
            },
            {
                text: "Helping unhappy people always increases your social standing",
                correct: false,
            },
            {
                text: "Luck has no relationship to the people you keep around you",
                correct: false,
            },
            {
                text: "You should surround yourself with people in crisis to look strong",
                correct: false,
            },
        ],
    },
];
const questionElement = document.getElementById("question");
const answerButton = document.getElementById("answer-button");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;


let timerElement = document.getElementById("timer");
let timeLeft = 10; // Set the time limit for each question
let timerInterval; // To store the interval ID

function startTimer() {
    timeLeft = 10; // Reset the time for each question
    timerElement.innerHTML = `Time Left: ${timeLeft}s`;
    timerInterval = setInterval(() => {
        timeLeft--;
        timerElement.innerHTML = `Time Left: ${timeLeft}s`;
        if (timeLeft <= 0) {
            clearInterval(timerInterval); // Stop the timer
            handleTimeout(); // Handle when time runs out
        }
    }, 1000); // Update every second
}

function stopTimer() {
    clearInterval(timerInterval); // Stop the timer
}

function handleTimeout() {
    // Disable all buttons and show the correct answer
    Array.from(answerButton.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block"; // Show the Next button
}


function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    timerElement.style.display = "block"; // Show the timer
    nextButton.innerHTML = "Next";
    showQuestion();
}


function showQuestion() {
    resetSate();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach((answer) => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButton.appendChild(button);
        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", (e) => {
            stopTimer(); // Stop the timer when an answer is selected
            selectAnswer(e);
        });
    });

    startTimer(); // Start the timer for the current question
}
function resetSate() {
    nextButton.style.display = "none";
    while (answerButton.firstChild) {
        answerButton.removeChild(answerButton.firstChild);
    }
}
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButton.children).forEach((button) => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore() {
    resetSate();
    timerElement.style.display = "none"; // Hide the timer when the quiz ends
    questionElement.innerHTML = `Your scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton() {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length) {
        handleNextButton();
    } else {
        startQuiz();
    }
});

startQuiz();