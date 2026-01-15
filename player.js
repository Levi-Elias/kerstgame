export class Player {
    constructor(canvasWidth, canvasHeight, image) {
        this.x = canvasWidth / 2;
        this.y = canvasHeight - 50;
        this.width = 40;
        this.height = 40;
        this.speed = 3;
        this.image = image;
    }

    update(input, canvasWidth) {
        if (input.left) this.x -= this.speed;
        if (input.right) this.x += this.speed;
        if (this.x < 0) this.x = 0;
        if (this.x + this.width > canvasWidth) this.x = canvasWidth - this.width;
    }

    draw(ctx) {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
}