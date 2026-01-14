export class Player {
    constructor(canvasWidth, canvasHeight) {
        this.x = canvasWidth / 2;
        this.y = canvasHeight - 50;
        this.width = 20;
        this.height = 20;
        this.speed = 3; // Langzamer gemaakt van 5 naar 3
    }

    update(input, canvasWidth) {
        if (input.left) this.x -= this.speed;
        if (input.right) this.x += this.speed;
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > canvasWidth) this.x = canvasWidth - this.width;
    }

    draw(ctx) {
        ctx.fillStyle = 'blue';
        ctx.fillRect(this.x, this.y, this.width, this.height);
    }
}