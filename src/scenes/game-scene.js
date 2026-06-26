import Phaser from '../lib/phaser.js';
import { ScoutEnemy } from '../objects/enemies/scout-enemy.js';
import { FighterEnemy } from '../objects/enemies/fighter-enemy.js';
import { Player } from '../objects/player.js';
import { EnemySpawnerComponent } from '../components/spawners/enemy-spawner-component.js'
import { CUSTOM_EVENTS, EventBusComponent } from '../components/events/event-bus-component.js'
import * as CONFIG from '../config.js'
import { EnemyDestroyComponent } from '../components/spawners/enemy-destroy-component.js';
import { Score } from '../objects/ui/score.js';
import { Lives } from '../objects/ui/lives.js';
import { AudioManager } from '../objects/audio-manager.js';

export class GameScene extends Phaser.Scene {
  
  constructor() {
    super({ key: 'GameScene' });
  }

  preload() {
    this.load.pack('asset_pack', 'assets/data/assets.json');
  }

  create() {
    this.add.sprite(0,0,'bg1',0).setOrigin(0,1).setAlpha(0.7).setAngle(90).setScale(1, 1.25).play('bg1');
    this.add.sprite(0,0,'bg2',0).setOrigin(0,1).setAlpha(0.7).setAngle(90).setScale(1, 1.25).play('bg2');
    this.add.sprite(0,0,'bg3',0).setOrigin(0,1).setAlpha(0.7).setAngle(90).setScale(1, 1.25).play('bg3');

    const eventBusComponent = new EventBusComponent();
    const player = new Player(this, eventBusComponent);

    const scoutSpawner = new EnemySpawnerComponent(this,
      ScoutEnemy,
      {
        interval: CONFIG.ENEMY_SCOUT_GROUP_SPAWN_INTERVAL,
        spawn: CONFIG.ENEMY_SCOUT_GROUP_SPAWN_START,
      }, eventBusComponent
    )

    const fighterSpawner = new EnemySpawnerComponent(this,
      FighterEnemy,
      {
        interval: CONFIG.ENEMY_FIGHTER_GROUP_SPAWN_INTERVAL,
        spawn: CONFIG.ENEMY_FIGHTER_GROUP_SPAWN_START,
      }, eventBusComponent
    )

    new EnemyDestroyComponent(this, eventBusComponent);

    // this.add.existing(player);
    // const enemy = new ScoutEnemy(this, this.scale.width/2, 20);
    // const enemy = new FighterEnemy(this, this.scale.width/2, 20);
    // this.add.existing(enemy);

    this.physics.add.overlap(player, scoutSpawner.phaserGroup, (playerGameObject, enemyGameObject) => 
    {
      // console.log(playerGameObject);
      // console.log(playerGameObject.colliderComponent);
      if(!playerGameObject.active || !enemyGameObject.active){
        return;
      }

      playerGameObject.colliderComponent.collideWithEnemyShip();
      enemyGameObject.colliderComponent.collideWithEnemyShip();
      // console.log('collided with enemy');
    });

    this.physics.add.overlap(player, fighterSpawner.phaserGroup, (playerGameObject, enemyGameObject) => 
    {
      if(!playerGameObject.active || !enemyGameObject.active){
        return;
      }

      playerGameObject.colliderComponent.collideWithEnemyShip();
      enemyGameObject.colliderComponent.collideWithEnemyShip();
    });
    
    eventBusComponent.on(CUSTOM_EVENTS.ENEMY_INIT, (gameObject) => {
      // console.log(gameObject);
      if (gameObject.constructor.name !== 'FighterEnemy'){
        return;
      }

      this.physics.add.overlap(player, gameObject.weaponGameObjectGroup, (playerGameObject, projectileGameObject) => 
      {
        if(!playerGameObject.active || !projectileGameObject.active){
        return;
        }

        gameObject.weaponComponent.destroyBullet(projectileGameObject);
        playerGameObject.colliderComponent.collideEnemyProjectile();
      });

    })

    this.physics.add.overlap(scoutSpawner.phaserGroup, player.weaponGameObjectGroup, (enemyGameObject, projectileGameObject) => 
    {
      if(!enemyGameObject.active || !projectileGameObject.active){
        return;
      }

      player.weaponComponent.destroyBullet(projectileGameObject);
      enemyGameObject.colliderComponent.collideEnemyProjectile();
    });

    this.physics.add.overlap(fighterSpawner.phaserGroup, player.weaponGameObjectGroup, (enemyGameObject, projectileGameObject) => 
    {
      if(!enemyGameObject.active || !projectileGameObject.active){
        return;
      }
      player.weaponComponent.destroyBullet(projectileGameObject);
      enemyGameObject.colliderComponent.collideEnemyProjectile();
    });
    
      new Score(this, eventBusComponent);
      new Lives(this, eventBusComponent);
      new AudioManager(this, eventBusComponent);

    eventBusComponent.on(
        CUSTOM_EVENTS.GAME_OVER,
        this.handleGameOver,
        this
    );



  }

  handleGameOver() {

      const { centerX, centerY } =
          this.cameras.main;

      this.add.text(
          centerX,
          centerY,
          'GAME OVER',
          {
              fontSize: '24px'
          }
      ).setOrigin(0.5);

      this.time.delayedCall(
          2000,
          () => {
              this.scene.start('TitleScene');
          }
      );
  }

}
