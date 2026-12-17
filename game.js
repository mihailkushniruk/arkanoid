let canvas = document.querySelector(".canvas")
let ctx = canvas.getContext("2d")
let score = 0
let r_key = false
let l_key = false

let platform = {
    width: 300,
    height: 40,
    x: (canvas.width - this.width) / 2,
    speed: 28,
}

let ball = {
    radius: 28,
    x: canvas.width / 2,
    y: canvas.height - 100,
    speed_y: -10,
    speed_x: 10,
}

let blocks = {
    columns: 7,
    rows: 4,
    width: 225,
    height: 80,
    margin_top: 70,
    margin_left: 50,
}

let list_blocks = []

for (let c = 0; c < blocks.columns; c++) {
    list_blocks[c] = []
    for (let r = 0; r < blocks.rows; r++) {
        list_blocks[c][r] = {
            x: 0,
            y: 0,
            alive: true,
        }
    }
}

document.addEventListener("keydown", function (e) {
    if (e.key == "ArrowRight") {
        r_key = true
    }
    if (e.key == "ArrowLeft") {
        l_key = true
    }
})

document.addEventListener("keyup", function (e) {
    if (e.key == "ArrowRight") {
        r_key = false
    }
    if (e.key == "ArrowLeft") {
        l_key = false
    }
})

function drawBall() {
    ctx.beginPath()
    ctx.arc(ball.x, ball.y, ball.radius, 0, 90)
    ctx.fillStyle = "#FF8A34"
    ctx.fill()
    ctx.closePath()
}

function drawPlatform() {
    ctx.beginPath()
    ctx.rect(platform.x, canvas.height - platform.height - 20, platform.width, platform.height)
    ctx.fillStyle = "#1E293B"
    ctx.fill()
    ctx.closePath()
}

function drawBlocks() {
    let colors = ["#475569", "#00D2D3", "#E2E8F0", "#F5F7FA"]
    for (let c = 0; c < blocks.columns; c++) {
        for (let r = 0; r < blocks.rows; r++) {
            let b = list_blocks[c][r]
            if (!b.alive) {
                continue
            }
            let x = c * (blocks.width + blocks.gap) + blocks.margin_left
            let y = r * (blocks.height + blocks.gap) + blocks.margin_top
            b.x = x
            b.y = y
            ctx.beginPath()
            ctx.rect(x, y, blocks.width, blocks.height)
            ctx.fillStyle = colors[r]
            ctx.fill()
            ctx.closePath()
        }
    }
}

function textDraw() {
    ctx.font = "bold 14px Arial"
    ctx.fillStyle = "#475569"
    ctx.fillText("Счёт: " + score, 20, 20)
}

function moveBall() {
    for (let c = 0; c < blocks.columns; c++) {
        for (let r = 0; r < blocks.rows; r++) {
            let b = list_blocks[c][r]
            if (!b.alive) {
                continue
            }
            if (ball.x + ball.radius > b.x &&
                ball.x - ball.radius < b.x + blocks.width &&
                ball.y + ball.radius > b.y &&
                ball.y - ball.radius < b.y + blocks.height
            ) {
                ball.speed_y = -ball.speed_y
                b.alive = false
                score++
                if (score === blocks.columns * blocks.rows) {
                    alert("Вы победили!")
                    document.location.reload()
                }
            }
        }
    }
}

function startMethods() {
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    drawBall()
    drawPlatform()
    drawBlocks()
    textDraw()
    moveBall()
    if (ball.x + ball.speed_x > canvas.width - ball.radius || ball.x + ball.speed_x < ball.radius) {
        ball.speed_x = -ball.speed_x
    }
    if (ball.y + ball.speed_y < ball.radius) {
        ball.speed_y = -ball.speed_y
    } else if (ball.y + ball.speed_y > canvas.height - ball.radius) {
        if (ball.x > platform.x && ball.x < platform.x + platform.width) {
            let angle = (ball.x - (platform.x + platform.width / 2)) / (platform / 2)
            ball.speed_x = angle * 4
        } else if (ball.y > canvas.height - ball.radius) {
            alert("Вы проиграли! Счет: " + score)
            document.location.reload()
            return
        }
    }
    if (r_key && platform.x < canvas.width - platform.width) {
        platform.x += platform.speed
    } else if (l_key && platform.x > 0) {
        platform.x -= platform.speed
    }
    ball.x += ball.speed_x
    ball.y += ball.speed_y
    requestAnimationFrame(startMethods)
}

startMethods()