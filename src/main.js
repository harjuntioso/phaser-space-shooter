import Phaser from './lib/phaser.js';
import { GameScene } from './scenes/game-scene.js';
import { BootScene } from './scenes/boot-scene.js';
import { PreLoadScene } from './scenes/preload-scene.js';
import { TitleScene } from './scenes/title-scene.js';

const game = new Phaser.Game({
  type: Phaser.CANVAS,
  roundPixels: true,
  pixelArt: true,
  scale: {
    parent: 'game-container',
    width: 450,
    height: 640,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    mode: Phaser.Scale.HEIGHT_CONTROLS_WIDTH,
  },
  backgroundColor: '#000000',
  physics: {
    default: 'arcade',
    arcade: {
      gravity: { y: 0, x: 0 },
      debug: false,
    },
  },
});

game.scene.add('BootScene', BootScene);
game.scene.add('PreLoadScene', PreLoadScene);
game.scene.add('TitleScene', TitleScene);
game.scene.add('GameScene', GameScene);
game.scene.start('BootScene');
