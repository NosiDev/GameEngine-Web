export class MovementSystem {
    update(entity) {
        const TRANSFORM = entity.getComponent("transform");
        const VELOCITY = entity.getComponent("velocity");

        if (!TRANSFORM || !VELOCITY) return; // IF TRANSFORM OR VELOCITY NOT EXIST  RETURN

        TRANSFORM.x += VELOCITY.x;
        TRANSFORM.y += VELOCITY.y;
    }


}