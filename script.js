
// STEP 1: Create game variables

let gameSequence = [];
let userSequence = [];

let level = 0;
let started = false;
let acceptingInput = false;


// STEP 2: Store available colors

const colors = ["red", "green", "blue", "yellow"];


// STEP 3: Select HTML elements

const buttons = document.querySelectorAll(".btn");

const levelDisplay = document.querySelector("#level");

const message = document.querySelector("#message");

const startButton = document.querySelector("#start-btn");


// STEP 4: Start the game

function startGame() {

    gameSequence = [];
    userSequence = [];

    level = 0;

    started = true;
    acceptingInput = false;

    levelDisplay.innerText = level;

    message.innerText = "Watch the pattern carefully!";

    startButton.innerText = "Restart Game";

    nextLevel();
}


// STEP 5: Generate the next level

function nextLevel() {

    userSequence = [];

    level++;

    levelDisplay.innerText = level;

    acceptingInput = false;

    let randomColor = colors[
        Math.floor(Math.random() * colors.length)
    ];

    gameSequence.push(randomColor);

    setTimeout(() => {
        showSequence();
    }, 500);
}


// STEP 6: Display the color sequence

function showSequence() {

    let index = 0;

    function playNext() {

        if (index < gameSequence.length) {

            flashButton(gameSequence[index]);

            index++;

            setTimeout(playNext, 700);

        } else {

            acceptingInput = true;

            message.innerText = "Your turn! Repeat the pattern.";

        }
    }

    playNext();
}


// STEP 7: Create button animation

function flashButton(color) {

    const button = document.getElementById(color);

    button.classList.add("flash");

    setTimeout(() => {

        button.classList.remove("flash");

    }, 300);
}


// STEP 8: Check player's answer

function checkAnswer(index) {

    if (!started || !acceptingInput) return;

    const selectedColor = colors[index];

    flashButton(selectedColor);

    userSequence.push(selectedColor);

    let currentIndex = userSequence.length - 1;

    if (userSequence[currentIndex] !== gameSequence[currentIndex]) {

        gameOver();

        return;
    }

    if (userSequence.length === gameSequence.length) {

        message.innerText = "Correct! Next level...";

        acceptingInput = false;

        setTimeout(nextLevel, 1000);

    }
}


// STEP 9: Game over function

function gameOver() {

    started = false;

    acceptingInput = false;

    message.innerText =
        "Game Over! Your score: " + (level - 1);

    startButton.innerText = "Play Again";
}


// STEP 10: Add click events to buttons

buttons.forEach((button, index) => {

    button.addEventListener("click", () => {

        checkAnswer(index);

    });

});


// STEP 11: Start game using the Start button

startButton.addEventListener("click", startGame);


// STEP 12: Allow keyboard start

document.addEventListener("keydown", () => {

    if (!started) {

        startGame();

    }

});
