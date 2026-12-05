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
        question: "What does Stratagem 6 ('Make a sound in the east, then strike in the west') emphasize?",
        answers: [
            {
                text: "Creating a clear feint or distraction to misdirect the opponent before attacking where they least expect",
                correct: true,
            },
            {
                text: "Announcing your exact attack route in advance to show strength",
                correct: false,
            },
            {
                text: "Splitting your entire force equally across every front at once",
                correct: false,
            },
            {
                text: "Avoiding surprise entirely and relying only on brute force",
                correct: false,
            },
        ],
    },
    {
        question: "What is the core principle of Stratagem 7 ('Create something from nothing')?",
        answers: [
            {
                text: "Using illusion, repeated feints, or fabricated impressions to make an opponent react to what is not real",
                correct: true,
            },
            {
                text: "Building every resource from scratch without using deception",
                correct: false,
            },
            {
                text: "Ignoring false signals and assuming every threat is genuine",
                correct: false,
            },
            {
                text: "Retreating immediately whenever you lack material supplies",
                correct: false,
            },
        ],
    },
    {
        question: "Stratagem 8 advises: 'Openly repair the gallery roads, but sneak through the passage of Chencang.' Why is this effective?",
        answers: [
            {
                text: "An obvious, visible maneuver occupies the enemy's attention while a concealed route delivers the real surprise",
                correct: true,
            },
            {
                text: "Publicly repairing roads forces the enemy to negotiate a truce",
                correct: false,
            },
            {
                text: "Secret paths only work after you abandon all visible movement",
                correct: false,
            },
            {
                text: "It guarantees your supplies arrive faster along the main road",
                correct: false,
            },
        ],
    },
    {
        question: "What does Stratagem 9 ('Watch the fires burning across the river') advise?",
        answers: [
            {
                text: "Hold back while rivals exhaust or weaken each other, then act decisively when they are depleted",
                correct: true,
            },
            {
                text: "Rush immediately into any conflict to prove bravery",
                correct: false,
            },
            {
                text: "Rescue every rival immediately so they owe you a favor",
                correct: false,
            },
            {
                text: "Never enter a dispute even after all opponents are spent",
                correct: false,
            },
        ],
    },
    {
        question: "What does Stratagem 10 ('Hide a knife behind a smile') warn about?",
        answers: [
            {
                text: "An opponent may mask hostile intent behind warmth, charm, or friendliness until they gain your trust",
                correct: true,
            },
            {
                text: "Smiling openly makes it impossible to conceal any plan",
                correct: false,
            },
            {
                text: "Friendly behavior always signals genuine goodwill and safety",
                correct: false,
            },
            {
                text: "You should act hostile upfront so others never trust you",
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