// Questions

const questions = [

    {
        question: "What is a good idea for a first date?",

        options: [
            "Going for coffee",
            "Ignoring the person",
            "Arguing all evening",
            "Canceling at the last minute"
        ],

        answer: 0
    },


    {
        question: "What is important during a date?",

        options: [
            "Listening to each other",
            "Using your phone constantly",
            "Talking only about yourself",
            "Being rude"
        ],

        answer: 0
    },


    {
        question: "Which place is usually good for a casual date?",

        options: [
            "Coffee shop",
            "Busy office meeting",
            "Exam hall",
            "Airport security"
        ],

        answer: 0
    },


    {
        question: "What should you do if you are running late?",

        options: [
            "Inform your date",
            "Disappear",
            "Turn off your phone",
            "Pretend nothing happened"
        ],

        answer: 0
    },


    {
        question: "What makes a date enjoyable?",

        options: [
            "Good conversation",
            "Constant arguments",
            "Being disrespectful",
            "Ignoring each other"
        ],

        answer: 0
    }

];


// Variables

let currentQuestion = 0;

let score = 0;

let selectedAnswer = null;


// HTML Elements

const questionElement =
    document.getElementById("question");

const optionsElement =
    document.getElementById("options");

const questionNumber =
    document.getElementById("questionNumber");

const nextBtn =
    document.getElementById("nextBtn");

const progress =
    document.getElementById("progress");

const quiz =
    document.getElementById("quiz");

const result =
    document.getElementById("result");

const scoreElement =
    document.getElementById("score");

const resultMessage =
    document.getElementById("resultMessage");

const restartBtn =
    document.getElementById("restartBtn");


// Load Question

function loadQuestion() {

    selectedAnswer = null;

    nextBtn.disabled = true;

    const current =
        questions[currentQuestion];


    questionNumber.innerText =
        `Question ${currentQuestion + 1} of ${questions.length}`;


    questionElement.innerText =
        current.question;


    optionsElement.innerHTML = "";


    // Create options

    current.options.forEach(
        (option, index) => {

            const button =
                document.createElement("button");

            button.classList.add("option");

            button.innerText = option;


            button.onclick = function () {

                selectAnswer(
                    button,
                    index
                );

            };


            optionsElement.appendChild(button);

        }
    );


    // Progress

    const progressWidth =
        (currentQuestion /
            questions.length) * 100;


    progress.style.width =
        progressWidth + "%";
}


// Select Answer

function selectAnswer(button, index) {

    const allOptions =
        document.querySelectorAll(".option");


    allOptions.forEach(
        option => {

            option.classList.remove(
                "selected"
            );

        }
    );


    button.classList.add("selected");


    selectedAnswer = index;


    nextBtn.disabled = false;
}


// Next Question

nextBtn.addEventListener(
    "click",
    function () {

        if (selectedAnswer === null) {
            return;
        }


        // Check Answer

        if (
            selectedAnswer ===
            questions[currentQuestion].answer
        ) {

            score++;

        }


        currentQuestion++;


        // More Questions

        if (
            currentQuestion <
            questions.length
        ) {

            loadQuestion();

        }

        // Quiz Completed

        else {

            showResult();

        }

    }
);


// Show Result

function showResult() {

    quiz.style.display = "none";

    result.style.display = "block";


    scoreElement.innerText =
        `${score}/${questions.length}`;


    progress.style.width = "100%";


    if (
        score === questions.length
    ) {

        resultMessage.innerText =
            "Perfect! 💕 You are ready for the date!";

    }

    else if (score >= 3) {

        resultMessage.innerText =
            "Great job! 😍 You know how to make a date fun.";

    }

    else {

        resultMessage.innerText =
            "Nice try! 😊 Play again and improve your score.";

    }

}


// Restart Quiz

restartBtn.addEventListener(
    "click",
    function () {

        currentQuestion = 0;

        score = 0;

        quiz.style.display = "block";

        result.style.display = "none";

        loadQuestion();

    }
);


// Start Quiz

loadQuestion();