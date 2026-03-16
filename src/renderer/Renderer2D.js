export class Renderer2D {

    // Renderer using the Canvas 2D context
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext("2d");
    }

    // Clear the entire canvas every frame
    clear() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    // Draw a rectangle
    drawRect(x, y, w, h) {
        this.ctx.fillRect(x, y, w, h);
    }

    setColor(color) {
        this.ctx.fillStyle = color;
    }
    
}