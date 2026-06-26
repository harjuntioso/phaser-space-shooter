import { InputComponent } from "./input-component.js";
import * as CONFIG from '../../config.js';

export class BotScoutInputComponent extends InputComponent {
    #gameObject;
    #startX;
    #maxXMovement;

    // Implementation for bot scout input component
    constructor(gameObject){
        super();
        this.#gameObject = gameObject;
        this.#startX = this.#gameObject.x;
        this.#maxXMovement = CONFIG.ENEMY_SCOUT_MOVEMENT_MAX_X;
        this._down = true; // Example: Bot always moves down
        this._left = false; // Example: Bot always moves left
        this._right = true; // Example: Bot always moves right
        // this._shoot = true; // Example: Bot always shoots
    }

    set startX(val){
        this.#startX = val;
    }

    update(){
        if (this.#gameObject.x > this.#startX + this.#maxXMovement) {
            this._left = true;
            this._right = false;
        } else if (this.#gameObject.x < this.#startX - this.#maxXMovement) {
            this._left = false;
            this._right = true;
        }
    }
}