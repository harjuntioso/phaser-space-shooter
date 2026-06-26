import { InputComponent } from "./input-component.js";

export class BotFighterInputComponent extends InputComponent {
    // Implementation for bot fighter input component
    constructor(){
        super();
        this._down = true; // Example: Bot always moves down
        this._shoot = true;
    }

    update(){
        
    }
}