import { Transform } from "./components/Transform.js";
import { Engine } from "./core/Engine.js";
import { Entity } from "./ecs/Entity.js";
import { Renderer2D } from "./renderer/Renderer2D.js";
import { Velocity } from "./components/Velocity.js";

const CANVAS = document.getElementById("game");
const RENDERER = new Renderer2D(CANVAS);
const ENGINE = new Engine(RENDERER);

const ENEMY = new Entity();
ENEMY.addComponent("transform", new Transform(150, 150));
ENEMY.addComponent("velocity", new Velocity(1,0)); 
ENEMY.isPlayer = false;
ENEMY.setColor = "red";


const PLAYER = new Entity();
PLAYER.addComponent("transform", new Transform(100, 100));
PLAYER.addComponent("velocity", new Velocity(0, 0));
PLAYER.isPlayer = true;    
PLAYER.color = "blue";      


//RENDERER.setColor("red");

ENGINE.addEntity(PLAYER);
ENGINE.addEntity(ENEMY);
ENGINE.start();