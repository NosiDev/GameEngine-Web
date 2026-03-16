export class GameLoop {
    constructor(update) {
        this.update = update;
    }

    start() {
        // frame function executed every animation frame
        const FRAME = () => {
            this.update();

            requestAnimationFrame(FRAME);
        }
        requestAnimationFrame(FRAME);
    }
    
}