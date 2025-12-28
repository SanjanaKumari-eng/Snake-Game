const board = document.querySelector(".board")
let direction = { x: 0, y: 0 }
let lastDirection = { x: 0, y: 0 }
let snakeBody = [
    { x: 1, y: 1}
]
let foodData = {x:0,y:0,element:undefined}
setInterval(() => {
    DrawSnake()
    CheckCollisions()
    Update()
}, 100);
function DrawSnake() {
    Array.from(board.children).forEach((tile) => {
        if (tile.classList.contains("snake")){
            tile.remove()
        }
    })
    snakeBody.forEach((segment, i) => {
        let part = document.createElement("div")
        part.classList.add("snake")
        part.style.background = `hsl(${i*20 + 50},60%,50%)`
        part.style.gridColumnStart = segment.x
        part.style.gridRowStart = segment.y
        board.appendChild(part)
    })
}
window.addEventListener("keydown",ChangeDirection)
function CheckCollisions(){
    if(snakeBody[0].x == foodData.x && snakeBody[0].y == foodData.y){
        board.removeChild(foodData.element);
        DrawFood()  
        ExtendSnake()  
    } 
    if(snakeBody[0].x < 0 || snakeBody[0].x > 30){
        alert("game over")
        RestartGame()
    } else if(snakeBody[0].y < 0 || snakeBody[0].y > 30){
        alert("game over")
        RestartGame()
    }   
    
    snakeBody.forEach((segment, i) => {
        if(segment.x == snakeBody[0].x && segment.y == snakeBody[0].y && i > 1) {
            alert("game over");
            RestartGame();
        }
    })
}


function Update(){
    let dir = GetDirection()
    for(let i = snakeBody.length - 2; i>= 0; i--){
        snakeBody[i+1] = {...snakeBody[i]}
    }
    snakeBody[0].x += dir.x
    snakeBody[0].y += dir.y
}
function RestartGame(){
    snakeBody = [{ x: 1, y: 1 }]
    direction = { x: 0, y: 0 }
}
function DrawFood(){
    let randX = Math.floor(Math.random() * 30)
    let randY = Math.floor(Math.random() * 30);
    let food = document.createElement("div");
    food.classList.add("food");
    food.style.gridColumnStart = randX == 0 ? 1 : randX
    food.style.gridRowStart = randY == 0 ? 1 : randY
    foodData = {x:randX, y:randY, element:food}
    board.appendChild(food);
}
function ExtendSnake(){
    let coords = {
      x: snakeBody[snakeBody.length - 1].x + Math.abs(direction.x),
      y: snakeBody[snakeBody.length - 1].y + Math.abs(direction.y)}
      snakeBody.push(coords)   

    return ExtendSnake
}

function ChangeDirection(event){
    let key = event.key
    switch (key) {
      case "ArrowUp":
        if (lastDirection.y != 0) break
        direction = { x: 0, y: -1 };
        break;
      case "ArrowDown":
        if (lastDirection.y != 0) break
        direction = { x: 0, y: 1 };
        break;
      case "ArrowRight":
        if (lastDirection.x != 0) break
        direction = { x: 1, y: 0 };
        break;
      case "ArrowLeft":
        if (lastDirection.x != 0) break
        direction = { x: -1, y: 0 };
        break;
      default:
        break;  
    }
}
function GetDirection(){
    lastDirection = direction
    return direction
}

DrawFood()