export class Input {
    constructor() {
        this.left = false;
        this.right = false;
        document.addEventListener('keydown', (e) => {
            if (e.key === 'a' || e.key === 'ArrowLeft') this.left = true;
            if (e.key === 'd' || e.key === 'ArrowRight') this.right = true;
        });
        document.addEventListener('keyup', (e) => {
            if (e.key === 'a' || e.key === 'ArrowLeft') this.left = false;
            if (e.key === 'd' || e.key === 'ArrowRight') this.right = false;
        });
    }
}