const board = document.querySelector(".board")

const blockSize = 30;
const boardPadding = 10;
const gap = 5;
const availableWidth = board.clientWidth - boardPadding;
const availableHeight = board.clientHeight - boardPadding;

const cols = Math.floor((availableWidth + gap) / (blockSize + gap));
const rows = Math.floor((availableHeight + gap) / (blockSize + gap));

const blocks = [];
const snake = [
    {
        x: 1,
        y: 3
    }
]

let direction = 'down';

for (let i = 0; i < rows; i++) {
    for (let j = 0; j < cols; j++) {
        const block = document.createElement("div");
        block.classList.add("block");
        board.appendChild(block);
        blocks[`${i}-${j}`] = block;
    }
}

function renderSnake() {
    snake.forEach(snakePosition => {
        blocks[`${snakePosition.x}-${snakePosition.y}`].classList.add("fill");
    })
}

setInterval(() => {
    let head = null;
    if (direction === "left") {
        head = { x: snake[0].x, y: snake[0].y - 1 }
    }
    else if (direction === "right") {
        head = { x: snake[0].x, y: snake[0].y + 1 }
    }
    else if (direction === "down") {
        head = { x: snake[0].x + 1, y: snake[0].y }
    }
    else if (direction === "up") {
        head = { x: snake[0].x - 1, y: snake[0].y }
    }


    snake.unshift(head);
    snake.forEach(snakePosition => {
        blocks[`${snakePosition.x}-${snakePosition.y}`].classList.remove("fill");
    })
    snake.pop();

    renderSnake();
}, 300);


document.body.addEventListener("keydown", (evt) => {
    if (evt.key === "ArrowRight") {
        direction = "right"
    }
    else if (evt.key === "ArrowLeft") {
        direction = "left"
    }
    else if (evt.key === "ArrowUp") {
        direction = "up"
    }
    else if (evt.key === "ArrowDown") {
        direction = "down"
    }
})
