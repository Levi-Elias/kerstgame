export class Obstacle {
    constructor(x, y, type, speed, images) {
        this.x = x;
        this.y = y;
        this.width = 40;
        this.height = 40;
        this.hitboxWidth = 30;
        this.hitboxHeight = 30;
        if (this.type === 'snow') {
            this.hitboxWidth = 20;
            this.hitboxHeight = 20;
        }
        this.type = type;
        this.speed = speed;
        this.image = images[type];
    }

    update() {
        this.y += this.speed;
    }

    draw(ctx) {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
}