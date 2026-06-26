import Phaser from '../lib/phaser.js';

/**
 * @typedef {Object} AnimationConfig
 * @property {string} assetKey
 * @property {number[]} [frames]
 * @property {string} key
 * @property {number} frameRate
 * @property {number} repeat
 */

export class PreLoadScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PreLoadScene' });
  }

  preload() {
    this.load.pack('asset_pack', 'assets/data/assets.json');
  }

  create() {
    // console.log('PreLoadScene created');
    this.#createAnimations();
    this.scene.start('TitleScene');
    // this.scene.start('GameScene');

  }

 #createAnimations(){
    /** @type {AnimationConfig[]} */
    const data = this.cache.json.get('animations_json');
    data.forEach((animation) => {
        const frames = animation.frames 
            ? this.anims.generateFrameNumbers(animation.assetKey, { frames: animation.frames }) 
            : this.anims.generateFrameNumbers(animation.assetKey) ;
        this.anims.create({
            key: animation.key,
            frames: frames,
            frameRate: animation.frameRate,
            repeat: animation.repeat,
        });
    });
 }

}
