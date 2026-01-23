import { Player } from "./player.js";
import { Obstacle } from "./obstacle.js";
import { Input } from "./input.js";
import { PowerUp } from "./powerup.js";

export class Game {
    constructor() {
        this.canvas = document.getElementById("gameCanvas");
        this.ctx = this.canvas.getContext("2d");
        this.canvas.width = 500;
        this.canvas.height = 600;
        this.input = new Input();
        const playerImage = new Image();
        playerImage.src = "assets/img/snowboarder.png";
        this.player = new Player(this.canvas.width, this.canvas.height, playerImage);
        this.obstacles = [];
        this.score = 0;
        this.gameSpeed = 2;
        this.lastTime = 0;
        this.gameOver = false;
        this.restartBtn = document.getElementById("restartBtn");
        this.restartBtn.addEventListener("click", () => location.reload());
        this.images = {
            tree: new Image(),
            snow: new Image(),
            stone: new Image(),
            snowman: new Image(),
            shield: new Image(),
            cookie: new Image(),
            slowness: new Image()
        };
        this.images.tree.src = "assets/img/tree.png";
        this.images.snow.src = "assets/img/snowpile.png";
        this.images.stone.src = "assets/img/stone.png";
        this.images.snowman.src = "assets/img/snowman.png";
        this.images.shield.src = "assets/img/shield.png";
        this.images.cookie.src = "assets/img/cookie.png";
        this.images.slowness.src = "assets/img/slowness.png";
        this.powerups = [];
        this.shieldActive = false;
        this.shieldTime = 0;
        this.highScores = this.loadHighScores();
        this.updateScoreboard();
    }

    loadHighScores() {
        return JSON.parse(localStorage.getItem("highScores")) || [];
    }

    saveHighScores(scores) {
        localStorage.setItem("highScores", JSON.stringify(scores));
    }

    updateScoreboard() {
        const list = document.getElementById("scores-list");
        list.innerHTML = "";
        this.highScores.sort((a, b) => b.score - a.score).slice(0, 5).forEach(s => {
            const li = document.createElement("li");
            li.textContent = `$\{s.name}: $\{Math.floor(s.score)}`;
            list.appendChild(li);
        });
    }

    update(deltaTime) {
        if (this.gameOver) return;
        this.player.update(this.input, this.canvas.width);
        this.obstacles.forEach(ob => ob.update());
        this.obstacles = this.obstacles.filter(ob => ob.y < this.canvas.height + 20);
        this.powerups.forEach(pu => pu.update());
        this.powerups = this.powerups.filter(pu => pu.y < this.canvas.height + 20);
        if (Math.random() < 0.01) {
            const x = Math.random() * (this.canvas.width - 40);
            const types = ["tree", "snow", "stone", "snowman"];
            const type = types[Math.floor(Math.random() * types.length)];
            this.obstacles.push(new Obstacle(x, -20, type, this.gameSpeed, this.images));
        }
        if (Math.random() < 0.002) {
            const x = Math.random() * (this.canvas.width - 30);
            const puTypes = ["shield", "cookie", "slowness"];
            const type = puTypes[Math.floor(Math.random() * puTypes.length)];
            this.powerups.push(new PowerUp(x, -20, type, this.images));
        }
        for (let pu of this.powerups) {
            if (this.player.x < pu.x + pu.width &&
                this.player.x + this.player.width > pu.x &&
                this.player.y < pu.y + pu.height &&
                this.player.y + this.player.height > pu.y) {
                if (pu.type === "shield") {
                    this.shieldActive = true;
                    this.shieldTime = 5000;
                } else if (pu.type === "cookie") {
                    this.score += 20;
                } else if (pu.type === "slowness") {
                    this.gameSpeed = Math.max(2, this.gameSpeed - 1);
                }
                this.powerups.splice(this.powerups.indexOf(pu), 1);
            }
        }
        if (this.shieldActive) {
            this.shieldTime -= deltaTime;
            if (this.shieldTime <= 0) {
                this.shieldActive = false;
            }
        }
        for (let ob of this.obstacles) {
            if (this.player.x < ob.x + ob.hitboxWidth &&
                this.player.x + this.player.width > ob.x &&
                this.player.y < ob.y + ob.hitboxHeight &&
                this.player.y + this.player.height > ob.y) {
                if (this.shieldActive) {
                    this.shieldActive = false;
                    this.obstacles.splice(this.obstacles.indexOf(ob), 1);
                } else {
                    this.gameOver = true;
                    const name = prompt("Game Over! Enter your name for the high score:");
                    if (name) {
                        this.highScores.push({ name, score: this.score });
                        this.saveHighScores(this.highScores);
                        this.updateScoreboard();
                    }
                    document.getElementById("finalScore").textContent = Math.floor(this.score);
                    document.getElementById("gameOverAlert").style.display = "block";
                    this.restartBtn.style.display = "block";
                }
            }
        }
        this.gameSpeed += 0.0003;
        this.score += deltaTime * 0.01;
    }

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        this.ctx.fillStyle = "white";
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        this.player.draw(this.ctx);
        if (this.shieldActive) {
            this.ctx.strokeStyle = "rgba(0, 150, 255, 0.6)";
            this.ctx.lineWidth = 3;
            this.ctx.beginPath();
            this.ctx.arc(
                this.player.x + this.player.width / 2,
                this.player.y + this.player.height / 2,
                30,
                0,
                Math.PI * 2
            );
            this.ctx.stroke();
        }
        this.obstacles.forEach(ob => ob.draw(this.ctx));
        this.powerups.forEach(pu => pu.draw(this.ctx));
        this.ctx.fillStyle = "black";
        this.ctx.font = "20px Arial";
        this.ctx.fillText("Score: " + Math.floor(this.score), 10, 30);
    }

    loop(timestamp) {
        const deltaTime = timestamp - this.lastTime;
        this.lastTime = timestamp;
        this.update(deltaTime);
        this.draw();
        requestAnimationFrame(this.loop.bind(this));
    }

    start() {
        requestAnimationFrame(this.loop.bind(this));
    }
}
