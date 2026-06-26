export class TitleScene extends Phaser.Scene {
    constructor(){
        super('TitleScene');
    }
    
    create(){
        this.add.sprite(0,0,'bg1',0).setOrigin(0,1).setAlpha(0.7).setAngle(90).setScale(1, 1.25).play('bg1');
        this.add.sprite(0,0,'bg2',0).setOrigin(0,1).setAlpha(0.7).setAngle(90).setScale(1, 1.25).play('bg2');
        this.add.sprite(0,0,'bg3',0).setOrigin(0,1).setAlpha(0.7).setAngle(90).setScale(1, 1.25).play('bg3');

        const centerX = this.scale.width / 2;
        const centerY = this.scale.height / 2;

        this.add.text(
            centerX,
            centerY,
            "SPACE SHOOTER",
            {
                fontSize: '24px',
                color: '#ffffff',
            }
        ).setOrigin(0.5);
    
        // this.add.text(
        //     400,
        //     350,
        //     'PRESS SPACE TO START',
        //     {
        //         fontSize: '32px',
        //         color: '#ffffff',
        //     }
        // ).setOrigin(0.5);

        // this.input.keyboard.once(
        //     "keydown-SPACE",
        //     () => {
        //         this.scene.start("GameScene");
        //     }
        // );

        const startButton =
            this.add.text(
                centerX,
                centerY * 1.2,
                "START GAME",
                {
                    fontSize: "24px",
                    color: "#ffffff"
                }
            )
            .setOrigin(0.5)
            .setInteractive();

            startButton.on("pointerdown", () => {
            this.scene.start("GameScene");
        });
    }
    
}