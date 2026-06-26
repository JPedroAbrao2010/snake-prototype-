const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");
const scoreText = document.getElementById("score");

const grid = 20;
const canvasSize = 400;

let snake;
let food;
let dx;
let dy;
let score;

let gameLoop = null;
let gameStarted = false;

function initializeGame() {

    snake = [
        { x: 200, y: 200 }
    ];

    food = {
        x: 100,
        y: 100
    };

    dx = grid;
    dy = 0;

    score = 0;
    scoreText.textContent = score;

    generateFood();

}

initializeGame();

function drawSnake() {

    snake.forEach((part, index) => {

        ctx.fillStyle = index === 0 ? "#00ff00" : "#32CD32";

        ctx.fillRect(part.x, part.y, grid, grid);

    });

}

function drawFood() {

    ctx.fillStyle = "red";

    ctx.fillRect(food.x, food.y, grid, grid);

}

function moveSnake() {

    const head = {

        x: snake[0].x + dx,
        y: snake[0].y + dy

    };

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {

        score++;
        scoreText.textContent = score;

        generateFood();

    } else {

        snake.pop();

    }

}

function generateFood() {

    let validPosition = false;

    while (!validPosition) {

        food.x = Math.floor(Math.random() * (canvasSize / grid)) * grid;
        food.y = Math.floor(Math.random() * (canvasSize / grid)) * grid;

        validPosition = true;

        for (const part of snake) {

            if (part.x === food.x && part.y === food.y) {

                validPosition = false;
                break;

            }

        }

    }

}

function checkCollision() {

    const head = snake[0];

    if (
        head.x < 0 ||
        head.x >= canvasSize ||
        head.y < 0 ||
        head.y >= canvasSize
    ) {

        gameOver();

    }

}

function game() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    moveSnake();

    checkCollision();

    drawFood();

    drawSnake();

}

function drawStartScreen() {

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = "white";
    ctx.textAlign = "center";

    ctx.font = "38px Arial";
    ctx.fillText("🐍 Snake", canvas.width / 2, 140);

    ctx.font = "20px Arial";
    ctx.fillText("Clique para começar", canvas.width / 2, 210);

    ctx.font = "16px Arial";
    ctx.fillText("Use ↑ ↓ ← → para jogar", canvas.width / 2, 250);

}

function startGame() {

    if (gameStarted) return;

    gameStarted = true;

    gameLoop = setInterval(game, 120);

}

function gameOver() {

    clearInterval(gameLoop);

    gameStarted = false;

    setTimeout(() => {

        alert(`Game Over!\nPontuação: ${score}`);

        initializeGame();

        drawStartScreen();

    }, 50);

}

canvas.addEventListener("click", startGame);

document.addEventListener("keydown", (event) => {

    if (!gameStarted) return;

    switch (event.key) {

        case "ArrowUp":

            if (dy === 0) {

                dx = 0;
                dy = -grid;

            }

            break;

        case "ArrowDown":

            if (dy === 0) {

                dx = 0;
                dy = grid;

            }

            break;

        case "ArrowLeft":

            if (dx === 0) {

                dx = -grid;
                dy = 0;

            }

            break;

        case "ArrowRight":

            if (dx === 0) {

                dx = grid;
                dy = 0;

            }

            break;

    }

});

drawStartScreen();