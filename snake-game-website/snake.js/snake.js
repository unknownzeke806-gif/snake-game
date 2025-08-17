let canvas = document.getElementById("gameCanvas");
let ctx = canvas.getContext("2d");

let snake = [{ x: 150, y: 150 }];
let direction = "RIGHT";
let food = { x: 100, y: 100 };
let score = 0;

function drawSnake() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < snake.length; i++) {
        ctx.fillStyle = i === 0 ? "green" : "lightgreen";
        ctx.fillRect(snake[i].x, snake[i].y, 10, 10);
    }
}

function drawFood() {
    ctx.fillStyle = "red";
    ctx.fillRect(food.x, food.y, 10, 10);
}

function moveSnake() {
    let head = { ...snake[0] };

    if (direction === "RIGHT") head.x += 10;
    if (direction === "LEFT") head.x -= 10;
    if (direction === "UP") head.y -= 10;
    if (direction === "DOWN") head.y += 10;

    snake.unshift(head);

    if (head.x === food.x && head.y === food.y) {
        score++;
        spawnFood();
    } else {
        snake.pop();
    }
}

function spawnFood() {
    food.x = Math.floor(Math.random() * 30) * 10;
    food.y = Math.floor(Math.random() * 30) * 10;
}

function changeDirection(event) {
    if (event.key === "ArrowUp" && direction !== "DOWN") direction = "UP";
    if (event.key === "ArrowDown" && direction !== "UP") direction = "DOWN";
    if (event.key === "ArrowLeft" && direction !== "RIGHT") direction = "LEFT";
    if (event.key === "ArrowRight" && direction !== "LEFT") direction = "RIGHT";
}

function update() {
    moveSnake();
    drawSnake();
    drawFood();
}

function startGame() {
    document.querySelector(".container").style.display = "none";
    document.querySelector(".game-container").style.display = "block";
    window.addEventListener("keydown", changeDirection);
    setInterval(update, 100);
}
