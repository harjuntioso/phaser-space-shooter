import { BotFighterInputComponent } from '../../components/input/bot-fighter-input-component.js';
import { VerticalMovementComponent } from '../../components/movement/vertical-movement-component.js';
import { WeaponComponent } from '../../components/weapon/weapon-component.js';
import { HealthComponent } from '../../components/health/health-component.js';
import { ColliderComponent } from '../../components/collider/collider-component.js';
import * as CONFIG from '../../config.js';
import { CUSTOM_EVENTS } from '../../components/events/event-bus-component.js';

export class FighterEnemy extends Phaser.GameObjects.Container{
    #isInitialized;
    #inputComponent;
    #weaponComponent;
    #verticalMovementComponent;
    #healthComponent;
    #colliderComponent;
    #shipSprite;
    #shipEngineSprite;
    #eventBusComponent;
    
    constructor(scene, x, y){
        super(scene, x, y, []);
        
        this.#isInitialized = false;
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
        this.body.setSize(18, 18);
        this.body.setOffset(-9, -9);
    
        this.#shipSprite = this.scene.add.sprite(0, 0, 'fighter');
        this.#shipEngineSprite = this.scene.add.sprite(0, 0, 'fighter_engine').setFlipY(true);
        this.#shipEngineSprite.play('fighter_engine');
        this.add([this.#shipEngineSprite, this.#shipSprite]);
    
        this.scene.events.on(Phaser.Scenes.Events.UPDATE, this.update, this);
        this.once(Phaser.GameObjects.Events.DESTROY, () => {
            this.scene.events.off(Phaser.Scenes.Events.UPDATE, this.update, this);
        }, this);
    }

    get colliderComponent(){
        return this.#colliderComponent;
    }

    get weaponGameObjectGroup(){
        return this.#weaponComponent.bulletGroup;
    }

    get colliderComponent(){
        return this.#colliderComponent;
    }

    get weaponComponent(){
        return this.#weaponComponent;
    }

    get shipAssetKey(){
        return 'fighter';
    }

    get shipDestroyedAnimationKey(){
        return 'fighter_destroy';
    }

    init(eventBusComponent){ 
        this.#eventBusComponent = eventBusComponent;
        this.#inputComponent = new BotFighterInputComponent(this.scene);
        this.#verticalMovementComponent = new VerticalMovementComponent(
            this, 
            this.#inputComponent, 
            CONFIG.ENEMY_FIGHTER_MOVEMENT_VERTICAL_VELOCITY
        );
        this.#weaponComponent = new WeaponComponent(this, this.#inputComponent, {
            maxCount: CONFIG.ENEMY_BULLET_MAX_COUNT,
            interval: CONFIG.ENEMY_BULLET_INTERVAL,
            speed: CONFIG.ENEMY_BULLET_SPEED,
            lifespan: CONFIG.ENEMY_BULLET_LIFESPAN,
            yOffset: -10,
            flipY: true,
        }, this.#eventBusComponent);
        this.#healthComponent = new HealthComponent(CONFIG.ENEMY_HEALTH);
        this.#colliderComponent = new ColliderComponent(this.#healthComponent, this.#eventBusComponent);
        this.#eventBusComponent.emit(CUSTOM_EVENTS.ENEMY_INIT, this)
        this.#isInitialized = true;
    }

    reset(){
        this.setActive(true);
        this.setVisible(true);
        this.#healthComponent.reset();
        this.#verticalMovementComponent.reset();
    }
    


    update(ts, dt){
        // console.log(ts, dt);
        if (!this.#isInitialized){
            return;
        }
        if (!this.active){
            return;
        }
        if (this.#healthComponent.isDead){
            this.setActive(false);
            this.setVisible(false);
            this.#eventBusComponent.emit(CUSTOM_EVENTS.ENEMY_DESTROYED, this);
        }

        this.#inputComponent.update();
        this.#verticalMovementComponent.update();
        this.#weaponComponent.update(dt);
    }

}