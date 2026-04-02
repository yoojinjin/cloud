const game = document.getElementById("game");
const player = document.getElementById("player");
const scoreDisplay = document.getElementById("score");

let playerX = 180;
let playerY = 0;

let velocityY = 0;
let gravity = 0.18;
let jumpPower = -5.5;

// 🔥 구름 속도 증가
let cloudSpeed = 2;

let clouds = [];
let score = 0;
let gameRunning = true;

// 시작 구름
function createStartCloud() {
    let cloud = document.createElement("div");
    cloud.classList.add("cloud");

    let x = playerX - 20;
    let y = 120;

    cloud.style.left = x + "px";
    cloud.style.top = y + "px";

    game.appendChild(cloud);

    clouds.push({
        element: cloud,
        x: x,
        y: y,
        bounceCount: 0
    });
}

// 일반 구름
function createCloud() {
    let cloud = document.createElement("div");
    cloud.classList.add("cloud");

    let x = Math.random() * 320;
    let y = 620;

    cloud.style.left = x + "px";
    cloud.style.top = y + "px";

    game.appendChild(cloud);

    clouds.push({
        element: cloud,
        x: x,
        y: y,
        bounceCount: 0
    });
}

// 좌우 이동
document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") playerX -= 20;
    if (e.key === "ArrowRight") playerX += 20;
});

// 게임 루프
function gameLoop() {
    if (!gameRunning) return;

    velocityY += gravity;
    playerY += velocityY;

    clouds.forEach((cloud, index) => {
        // 🔥 구름 위로 이동
        cloud.y -= cloudSpeed;
        cloud.element.style.top = cloud.y + "px";

        // 충돌
        if (
            velocityY > 0 &&
            playerY + 40 > cloud.y &&
            playerY + 40 < cloud.y + 20 &&
            playerX + 40 > cloud.x &&
            playerX < cloud.x + 80
        ) {
            if (cloud.bounceCount < 2) {
                velocityY = jumpPower;
                cloud.bounceCount++;

                if (cloud.bounceCount === 1) {
                    score++;
                    scoreDisplay.innerText = "점수: " + score;
                }
            }
        }

        // 화면 위 제거
        if (cloud.y < -20) {
            cloud.element.remove();
            clouds.splice(index, 1);
        }
    });

    // 점수 30 이후 속도 증가
    if (score > 30) {
        cloudSpeed += 0.001;
    }

    player.style.left = playerX + "px";
    player.style.top = playerY + "px";

    if (playerY > 600) {
        alert("게임 오버! 점수: " + score);
        gameRunning = false;
    }

    requestAnimationFrame(gameLoop);
}

// 시작 구름
createStartCloud();

// 구름 계속 생성
setInterval(createCloud, 1400);

// 시작
gameLoop();