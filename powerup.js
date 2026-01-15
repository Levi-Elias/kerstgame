export class PowerUp {
    constructor(x, y, type, images) {
        this.x = x;
        this.y = y;
        this.width = 30;
        this.height = 30;
        this.type = type;
        this.image = images[type];
    }

    update() {
        this.y += 3;
    }

    draw(ctx) {
        ctx.drawImage(this.image, this.x, this.y, this.width, this.height);
    }
}
