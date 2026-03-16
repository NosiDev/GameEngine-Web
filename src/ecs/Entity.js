let ID = 0; // Entitys variable player, npc etc, cada entity a want to id

export class Entity {
    constructor() {
        this.ID = ID++;
        this.components = {};

        this.isPlayer = false;
    }

    addComponent(name, component) {
        this.components[name] = component;
    }
    
    getComponent(name) {
        return this.components[name];
    }
}