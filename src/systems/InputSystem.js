export class InputSystem {
    constructor() {
        this.keys = {};
        
        window.addEventListener("keydown", e => this.keys[e.key] = true);
        window.addEventListener("keyup", e => this.keys[e.key] = false);
    }

    update(entity) {
        if (!entity.isPlayer) return;   

        const VELOCITY = entity.getComponent("velocity");
        if (!VELOCITY) return;

        VELOCITY.x = 0;
        VELOCITY.y = 0;

        if (this.keys["w"]) VELOCITY.y = -2;
        if (this.keys["s"]) VELOCITY.y = 2;
        if (this.keys["a"]) VELOCITY.x = -2;
        if (this.keys["d"]) VELOCITY.x = 2;
    }
}