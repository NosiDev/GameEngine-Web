export class RenderSystem {
    constructor(render) {
        this.render = render;
    }

    update(entity) {
        const TRANSFORM = entity.getComponent("transform");

        if (!TRANSFORM) return;

        if (entity.color) {
            this.render.setColor(entity.color);    
        }else {
            this.render.setColor("red");
        }
        
        this.render.drawRect(
            TRANSFORM.x,
            TRANSFORM.y,
            50,
            50
        );
    }
}