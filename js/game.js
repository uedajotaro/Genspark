// Game configuration
const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 600,
    parent: 'game-container',
    backgroundColor: '#5C94FC',
    physics: {
        default: 'arcade',
        arcade: {
            gravity: { y: 900 },
            debug: false  // Set to true to see collision boxes
        }
    },
    scene: {
        preload: preload,
        create: create,
        update: update
    }
};

// Game variables
let player;
let cursors;
let platforms;
let coins;
let enemies;
let questionBlocks;
let flag;
let score = 0;
let coinsCollected = 0;
let lives = 3;
let currentLevel = 1;
let gameTime = 300;
let lastTime = 0;
let isGameOver = false;
let isLevelComplete = false;
let totalCoinsInLevel = 0;
let jumpTimer = 0;
let jumpPressed = false;

// Stable coin positions (predefined to prevent flickering)
const COIN_POSITIONS = {
    level1: [
        { x: 200, y: 400 },
        { x: 250, y: 400 },
        { x: 400, y: 350 },
        { x: 450, y: 350 },
        { x: 550, y: 300 },
        { x: 600, y: 300 },
        { x: 350, y: 230 },
        { x: 150, y: 270 },
        { x: 500, y: 170 },
        { x: 650, y: 400 }
    ],
    level2: [
        { x: 180, y: 400 },
        { x: 230, y: 400 },
        { x: 350, y: 350 },
        { x: 500, y: 400 },
        { x: 650, y: 330 },
        { x: 450, y: 270 },
        { x: 500, y: 270 },
        { x: 250, y: 230 },
        { x: 350, y: 150 },
        { x: 400, y: 150 },
        { x: 550, y: 190 },
        { x: 600, y: 190 }
    ],
    level3: [
        { x: 150, y: 430 },
        { x: 280, y: 380 },
        { x: 400, y: 430 },
        { x: 520, y: 380 },
        { x: 650, y: 430 },
        { x: 250, y: 310 },
        { x: 300, y: 310 },
        { x: 420, y: 270 },
        { x: 570, y: 310 },
        { x: 620, y: 310 },
        { x: 350, y: 200 },
        { x: 500, y: 150 },
        { x: 400, y: 90 },
        { x: 700, y: 430 }
    ]
};

// Level configurations
const LEVELS = {
    1: {
        platforms: [
            { x: 400, y: 568, w: 800, h: 64 }, // Ground
            { x: 200, y: 450, w: 150, h: 20 }, // Platform 1 - left side
            { x: 400, y: 400, w: 120, h: 20 }, // Platform 2 - middle step
            { x: 550, y: 350, w: 120, h: 20 }, // Platform 3 - right step
            { x: 350, y: 280, w: 100, h: 20 }, // Platform 4 - upper middle
            { x: 150, y: 320, w: 100, h: 20 }, // Platform 5 - left upper
            { x: 500, y: 220, w: 120, h: 20 }, // Platform 6 - top right
            { x: 650, y: 450, w: 100, h: 20 }  // Platform 7 - right ground
        ],
        enemies: [
            { x: 400, y: 350, type: 'goomba' },
            { x: 550, y: 300, type: 'goomba' },
            { x: 650, y: 400, type: 'koopa' }
        ],
        flagPos: { x: 750, y: 480 }
    },
    2: {
        platforms: [
            { x: 400, y: 568, w: 800, h: 64 },
            { x: 180, y: 450, w: 120, h: 20 },
            { x: 350, y: 400, w: 100, h: 20 },
            { x: 500, y: 450, w: 120, h: 20 },
            { x: 650, y: 380, w: 100, h: 20 },
            { x: 450, y: 320, w: 150, h: 20 },
            { x: 250, y: 280, w: 100, h: 20 },
            { x: 350, y: 200, w: 120, h: 20 },
            { x: 550, y: 240, w: 100, h: 20 }
        ],
        enemies: [
            { x: 350, y: 350, type: 'goomba' },
            { x: 450, y: 270, type: 'koopa' },
            { x: 650, y: 330, type: 'goomba' },
            { x: 250, y: 230, type: 'goomba' }
        ],
        flagPos: { x: 750, y: 480 }
    },
    3: {
        platforms: [
            { x: 400, y: 568, w: 800, h: 64 },
            { x: 150, y: 480, w: 100, h: 20 },
            { x: 280, y: 430, w: 80, h: 20 },
            { x: 400, y: 480, w: 100, h: 20 },
            { x: 520, y: 430, w: 80, h: 20 },
            { x: 650, y: 480, w: 100, h: 20 },
            { x: 250, y: 360, w: 120, h: 20 },
            { x: 420, y: 320, w: 100, h: 20 },
            { x: 570, y: 360, w: 120, h: 20 },
            { x: 350, y: 250, w: 100, h: 20 },
            { x: 500, y: 200, w: 100, h: 20 },
            { x: 400, y: 140, w: 80, h: 20 }
        ],
        enemies: [
            { x: 150, y: 430, type: 'goomba' },
            { x: 350, y: 200, type: 'koopa' },
            { x: 420, y: 270, type: 'goomba' },
            { x: 570, y: 310, type: 'koopa' },
            { x: 250, y: 310, type: 'goomba' }
        ],
        flagPos: { x: 750, y: 480 }
    }
};

const game = new Phaser.Game(config);

function preload() {
    // Load sprite sheets
    this.load.spritesheet('mario', 'assets/sprites/mario.png', { 
        frameWidth: 48, 
        frameHeight: 48 
    });
    
    this.load.spritesheet('enemies', 'assets/sprites/enemies.png', { 
        frameWidth: 48, 
        frameHeight: 48 
    });
    
    this.load.spritesheet('tiles', 'assets/sprites/tiles.png', { 
        frameWidth: 48, 
        frameHeight: 48 
    });
    
    this.load.spritesheet('items', 'assets/sprites/items.png', { 
        frameWidth: 24, 
        frameHeight: 48 
    });
}

function create() {
    // Reset game state
    isGameOver = false;
    isLevelComplete = false;
    
    // Create platforms group
    platforms = this.physics.add.staticGroup();
    
    // Create level platforms
    const level = LEVELS[currentLevel];
    level.platforms.forEach(plat => {
        const platform = platforms.create(plat.x, plat.y, 'tiles', 0);
        platform.setSize(plat.w, plat.h);
        platform.refreshBody();
        platform.setTint(0x8B4513);
    });
    
    // Create question blocks at more accessible positions
    questionBlocks = this.physics.add.staticGroup();
    if (currentLevel === 1) {
        questionBlocks.create(400, 350, 'tiles', 1);
        questionBlocks.create(350, 230, 'tiles', 1);
    } else if (currentLevel === 2) {
        questionBlocks.create(450, 270, 'tiles', 1);
        questionBlocks.create(350, 150, 'tiles', 1);
    } else {
        questionBlocks.create(420, 270, 'tiles', 1);
        questionBlocks.create(350, 200, 'tiles', 1);
    }
    
    // Create player
    player = this.physics.add.sprite(100, 450, 'mario', 0);
    player.setBounce(0);
    player.setCollideWorldBounds(true);
    player.body.setSize(30, 42);
    player.body.setOffset(9, 3);  // Center the collision box
    
    // Create player animations
    this.anims.create({
        key: 'left',
        frames: this.anims.generateFrameNumbers('mario', { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1
    });
    
    this.anims.create({
        key: 'right',
        frames: this.anims.generateFrameNumbers('mario', { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1
    });
    
    this.anims.create({
        key: 'idle',
        frames: [ { key: 'mario', frame: 0 } ],
        frameRate: 20
    });
    
    this.anims.create({
        key: 'jump',
        frames: [ { key: 'mario', frame: 4 } ],
        frameRate: 20
    });
    
    // Create coins with stable positioning
    coins = this.physics.add.group();
    const coinPositions = COIN_POSITIONS[`level${currentLevel}`] || COIN_POSITIONS.level1;
    totalCoinsInLevel = coinPositions.length;
    
    coinPositions.forEach(pos => {
        const coin = coins.create(pos.x, pos.y, 'items', 0);
        coin.setSize(16, 16);
        coin.body.setAllowGravity(false);
        coin.setData('collected', false);
        
        // Add coin animation
        this.tweens.add({
            targets: coin,
            y: pos.y - 10,
            duration: 1000,
            ease: 'Sine.inOut',
            yoyo: true,
            repeat: -1
        });
    });
    
    // Create coin animation
    this.anims.create({
        key: 'coin_spin',
        frames: this.anims.generateFrameNumbers('items', { start: 0, end: 3 }),
        frameRate: 10,
        repeat: -1
    });
    
    coins.children.entries.forEach(coin => {
        coin.anims.play('coin_spin', true);
    });
    
    // Create enemies
    enemies = this.physics.add.group();
    level.enemies.forEach(enemy => {
        const enemySprite = enemies.create(enemy.x, enemy.y, 'enemies', 
            enemy.type === 'goomba' ? 0 : 2);
        enemySprite.setData('type', enemy.type);
        enemySprite.setData('startX', enemy.x);
        enemySprite.setBounce(0);
        enemySprite.setCollideWorldBounds(true);
        enemySprite.setVelocityX(enemy.type === 'goomba' ? -60 : -80);
        enemySprite.body.setSize(40, 40);
    });
    
    // Create enemy animations
    this.anims.create({
        key: 'goomba_walk',
        frames: this.anims.generateFrameNumbers('enemies', { start: 0, end: 1 }),
        frameRate: 5,
        repeat: -1
    });
    
    this.anims.create({
        key: 'koopa_walk',
        frames: this.anims.generateFrameNumbers('enemies', { start: 2, end: 3 }),
        frameRate: 5,
        repeat: -1
    });
    
    enemies.children.entries.forEach(enemy => {
        if (enemy.getData('type') === 'goomba') {
            enemy.anims.play('goomba_walk', true);
        } else {
            enemy.anims.play('koopa_walk', true);
        }
    });
    
    // Create flag
    flag = this.physics.add.sprite(level.flagPos.x, level.flagPos.y, 'tiles', 2);
    flag.body.setAllowGravity(false);
    flag.setTint(0x00FF00);
    
    // Set up collisions
    this.physics.add.collider(player, platforms);
    this.physics.add.collider(enemies, platforms);
    this.physics.add.collider(player, questionBlocks, hitQuestionBlock, null, this);
    
    // Set up overlaps
    this.physics.add.overlap(player, coins, collectCoin, null, this);
    this.physics.add.overlap(player, enemies, hitEnemy, null, this);
    this.physics.add.overlap(player, flag, reachFlag, null, this);
    
    // Create keyboard controls
    cursors = this.input.keyboard.createCursorKeys();
    this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    this.shiftKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SHIFT);
    this.rKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.R);
    
    // Reset key handler
    this.input.keyboard.on('keydown-R', () => restartLevel(this));
    
    // Timer
    this.time.addEvent({
        delay: 1000,
        callback: updateTimer,
        callbackScope: this,
        loop: true
    });
}

function update(time) {
    if (isGameOver || isLevelComplete) return;
    
    // Player movement
    const speed = this.shiftKey.isDown ? 280 : 180;
    
    if (cursors.left.isDown) {
        player.setVelocityX(-speed);
        if (player.body.velocity.y === 0) {
            player.anims.play('left', true);
        }
        player.setFlipX(true);
    } else if (cursors.right.isDown) {
        player.setVelocityX(speed);
        if (player.body.velocity.y === 0) {
            player.anims.play('right', true);
        }
        player.setFlipX(false);
    } else {
        player.setVelocityX(0);
        if (player.body.velocity.y === 0) {
            player.anims.play('idle');
        }
    }
    
    // Jump handling with better responsiveness
    const onGround = player.body.touching.down || player.body.blocked.down;
    const jumpKeyPressed = cursors.up.isDown || this.spaceKey.isDown;
    
    // Jump buffering for better responsiveness
    if (jumpKeyPressed && !jumpPressed) {
        jumpTimer = time;
        jumpPressed = true;
    }
    
    if (!jumpKeyPressed) {
        jumpPressed = false;
    }
    
    // Allow jump if on ground and jump was pressed recently (within 150ms)
    if (onGround && jumpTimer > 0 && (time - jumpTimer < 150)) {
        player.setVelocityY(-480);
        jumpTimer = 0;
    }
    
    // Variable jump height - release jump key early for shorter jump
    if (!jumpKeyPressed && player.body.velocity.y < -100) {
        player.setVelocityY(player.body.velocity.y * 0.7);
    }
    
    // Extra boost while holding jump at peak
    if (jumpKeyPressed && onGround) {
        player.setVelocityY(-480);
    }
    
    // Jump animation
    if (player.body.velocity.y !== 0) {
        player.anims.play('jump');
    }
    
    // Enemy AI - patrol behavior
    enemies.children.entries.forEach(enemy => {
        const startX = enemy.getData('startX');
        if (Math.abs(enemy.x - startX) > 100) {
            enemy.setVelocityX(-enemy.body.velocity.x);
        }
    });
    
    // Check if player fell off the world
    if (player.y > 600) {
        loseLife(this);
    }
}

function collectCoin(player, coin) {
    if (coin.getData('collected')) return;
    
    coin.setData('collected', true);
    coin.disableBody(true, true);
    
    score += 10;
    coinsCollected++;
    
    updateUI();
    
    // Play collection effect
    this.tweens.add({
        targets: { value: 0 },
        value: 1,
        duration: 200,
        onUpdate: (tween) => {
            // Visual feedback
        }
    });
}

function hitQuestionBlock(player, block) {
    if (!block.getData('hit')) {
        block.setData('hit', true);
        block.setFrame(2); // Change to used block
        
        // Create a coin above the block
        const bonusCoin = this.physics.add.sprite(block.x, block.y - 50, 'items', 0);
        bonusCoin.body.setAllowGravity(false);
        
        this.tweens.add({
            targets: bonusCoin,
            y: block.y - 100,
            alpha: 0,
            duration: 500,
            onComplete: () => bonusCoin.destroy()
        });
        
        score += 50;
        updateUI();
    }
}

function hitEnemy(player, enemy) {
    if (player.body.velocity.y > 0 && player.y < enemy.y - 10) {
        // Player jumped on enemy
        enemy.disableBody(true, true);
        player.setVelocityY(-250);  // Bounce higher off enemies
        score += 100;
        updateUI();
    } else {
        // Player hit by enemy
        loseLife(this);
    }
}

function reachFlag(player, flag) {
    if (isLevelComplete) return;
    
    // Check if all coins are collected
    if (coinsCollected < totalCoinsInLevel) {
        // Show message that all coins must be collected
        const text = this.add.text(400, 300, `Collect all coins first!\n${coinsCollected}/${totalCoinsInLevel} collected`, {
            fontSize: '24px',
            fill: '#fff',
            backgroundColor: '#000',
            padding: { x: 10, y: 10 }
        }).setOrigin(0.5);
        
        this.time.delayedCall(2000, () => text.destroy());
        return;
    }
    
    isLevelComplete = true;
    player.setVelocity(0, 0);
    player.anims.stop();
    
    // Level complete animation
    this.tweens.add({
        targets: player,
        y: player.y - 100,
        duration: 500,
        ease: 'Power2',
        yoyo: true,
        onComplete: () => {
            score += 500;
            updateUI();
            
            // Show level complete message
            const completeText = this.add.text(400, 250, 'LEVEL COMPLETE!', {
                fontSize: '48px',
                fill: '#FFD700',
                stroke: '#000',
                strokeThickness: 4
            }).setOrigin(0.5);
            
            this.tweens.add({
                targets: completeText,
                scale: 1.2,
                duration: 500,
                yoyo: true,
                repeat: 2
            });
            
            // Go to next level after delay
            this.time.delayedCall(3000, () => {
                currentLevel++;
                if (currentLevel > 3) {
                    // Game complete!
                    gameComplete(this);
                } else {
                    // Reset for next level
                    coinsCollected = 0;
                    this.scene.restart();
                    updateUI();
                }
            });
        }
    });
}

function loseLife(scene) {
    if (isGameOver) return;
    
    lives--;
    updateUI();
    
    if (lives <= 0) {
        gameOver(scene);
    } else {
        // Reset player position
        player.setPosition(100, 450);
        player.setVelocity(0, 0);
        
        // Flash effect
        scene.tweens.add({
            targets: player,
            alpha: 0,
            duration: 100,
            repeat: 5,
            yoyo: true
        });
    }
}

function gameOver(scene) {
    isGameOver = true;
    player.setTint(0xff0000);
    player.setVelocity(0, -300);
    player.setCollideWorldBounds(false);
    
    const gameOverText = scene.add.text(400, 250, 'GAME OVER', {
        fontSize: '64px',
        fill: '#ff0000',
        stroke: '#000',
        strokeThickness: 6
    }).setOrigin(0.5);
    
    const restartText = scene.add.text(400, 320, 'Press R to Restart', {
        fontSize: '24px',
        fill: '#fff'
    }).setOrigin(0.5);
    
    scene.tweens.add({
        targets: [gameOverText, restartText],
        alpha: { from: 0, to: 1 },
        duration: 1000
    });
}

function gameComplete(scene) {
    const completeText = scene.add.text(400, 200, 'CONGRATULATIONS!', {
        fontSize: '48px',
        fill: '#FFD700',
        stroke: '#000',
        strokeThickness: 6
    }).setOrigin(0.5);
    
    const scoreText = scene.add.text(400, 280, `Final Score: ${score}`, {
        fontSize: '32px',
        fill: '#fff'
    }).setOrigin(0.5);
    
    const thanksText = scene.add.text(400, 340, 'Thanks for playing!', {
        fontSize: '24px',
        fill: '#fff'
    }).setOrigin(0.5);
    
    const restartText = scene.add.text(400, 400, 'Press R to Play Again', {
        fontSize: '20px',
        fill: '#fff'
    }).setOrigin(0.5);
    
    scene.tweens.add({
        targets: completeText,
        scale: { from: 0, to: 1 },
        duration: 1000,
        ease: 'Bounce.easeOut'
    });
}

function restartLevel(scene) {
    lives = 3;
    score = 0;
    coinsCollected = 0;
    currentLevel = 1;
    gameTime = 300;
    scene.scene.restart();
    updateUI();
}

function updateTimer() {
    if (!isGameOver && !isLevelComplete) {
        gameTime--;
        updateUI();
        
        if (gameTime <= 0) {
            gameOver(this);
        }
    }
}

function updateUI() {
    document.getElementById('score').textContent = score;
    document.getElementById('coins').textContent = coinsCollected;
    document.getElementById('lives').textContent = lives;
    document.getElementById('level').textContent = currentLevel;
    document.getElementById('time').textContent = gameTime;
}