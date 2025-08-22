# 🎮 Super Mario - Phaser Game

A classic Super Mario Bros inspired game built with Phaser 3 featuring real sprite art, stable coin positioning, smooth collision detection, and progressive level difficulty.

## 🌟 Features

- **Real Sprite Art**: Custom-generated pixel art sprites for Mario, enemies, coins, and environment
- **Stable Coin System**: Pre-defined coin positions prevent flickering and ensure consistent gameplay
- **3 Progressive Levels**: Each level increases in difficulty with more enemies and complex platforming
- **Smooth Controls**: Responsive movement with run and jump mechanics
- **Enemy AI**: Goombas and Koopas with patrol behavior
- **Win Conditions**: Collect all coins and reach the flag to complete each level
- **Score System**: Points for coins, defeating enemies, and completing levels
- **Lives System**: 3 lives with respawn capability
- **Timer**: Classic Mario-style countdown timer

## 🎯 Game Objectives

1. **Collect All Coins**: Each level has a specific number of coins that must be collected
2. **Reach the Flag**: After collecting all coins, reach the green flag to complete the level
3. **Defeat Enemies**: Jump on enemies to defeat them and earn bonus points
4. **Beat the Clock**: Complete each level before the timer runs out

## 🎮 Controls

- **Arrow Keys (← →)**: Move left/right
- **Up Arrow (↑) or SPACE**: Jump
- **SHIFT**: Hold to run faster
- **R**: Restart the game

## 🏗️ Technical Implementation

### Stable Coin Positioning
- Pre-defined coordinate arrays for each level
- Coins use fixed positions with smooth floating animations
- No dynamic spawning to prevent position flickering

### Collision Detection
- Arcade physics engine for smooth collisions
- Separate collision groups for platforms, enemies, and collectibles
- Player-enemy collision differentiates between stomping and taking damage

### Level Progression
- 3 unique levels with increasing difficulty
- Each level has custom platform layouts and enemy placements
- Level completion requires 100% coin collection before flag activation

### Sprite Sheets
- Mario: 8-frame animation (idle, walk, jump)
- Enemies: 2-frame walk cycles for Goombas and Koopas
- Coins: 4-frame spinning animation
- Tiles: Ground blocks, question blocks, pipes, and flags

## 🚀 Running the Game

The game is served via a Python HTTP server managed by Supervisor:

```bash
# Server automatically starts on port 8000
# Access the game at the provided URL
```

## 📁 Project Structure

```
/home/user/webapp/
├── index.html          # Main game HTML with UI
├── js/
│   └── game.js        # Complete game logic and Phaser configuration
├── assets/
│   └── sprites/       # Generated sprite sheets
│       ├── mario.png
│       ├── enemies.png
│       ├── tiles.png
│       └── items.png
├── server.py          # Python HTTP server
└── supervisord.conf   # Supervisor configuration
```

## 🎨 Sprite Generation

All sprites are programmatically generated using Python's PIL library to ensure consistency and avoid external dependencies. The sprites include:

- Mario with multiple animation frames
- Goomba and Koopa enemies
- Coins with rotation animation
- Platform tiles and decorative elements
- Question blocks and flags

## 🏆 Scoring System

- **Coin**: 10 points
- **Question Block**: 50 points
- **Enemy Defeat**: 100 points
- **Level Complete**: 500 points

## 🐛 Known Features

- Enemy patrol AI reverses direction at set boundaries
- Question blocks can only be hit once
- Player must collect ALL coins before the flag activates
- Lives reset to starting position on death
- Game includes 3 complete levels with victory screen

Enjoy playing this classic platformer! 🍄