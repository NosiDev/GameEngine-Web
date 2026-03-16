import { GameLoop } from "./GameLoop.js";
import { MovementSystem } from "../systems/MovementSystem.js";
import { RenderSystem } from "../systems/RenderSystem.js";
import { InputSystem } from "../systems/InputSystem.js";

export class Engine {
    constructor(renderer) {
        this.renderer = renderer;
        this.entities = [];

        this.movementSystem = new MovementSystem();
        this.renderSystem = new RenderSystem(this.renderer);
        this.inputSystem = new InputSystem();

    }
    
    addEntity(entity) {
        this.entities.push(entity);
    }

    start() {
        const LOOP = new GameLoop(() => {
            this.renderer.clear();
            for (const entity of this.entities) {
                this.inputSystem.update(entity);
                this.movementSystem.update(entity);
                this.renderSystem.update(entity);
            }
            
        });

        LOOP.start();
    }
}