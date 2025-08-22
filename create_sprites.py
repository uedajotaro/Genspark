import base64
import io
from PIL import Image, ImageDraw

# Create sprite sheets for our game
def create_mario_sprites():
    """Create Mario sprite sheet with multiple frames"""
    sprite_sheet = Image.new('RGBA', (384, 48), (0, 0, 0, 0))
    draw = ImageDraw.Draw(sprite_sheet)
    
    # Create 8 frames of Mario (idle, walk1, walk2, walk3, jump, etc.)
    mario_colors = {
        'red': (255, 0, 0),
        'blue': (0, 0, 255),
        'skin': (255, 220, 177),
        'brown': (139, 69, 19)
    }
    
    for frame in range(8):
        x_offset = frame * 48
        
        # Draw simple Mario sprite
        # Hat
        draw.rectangle([x_offset + 16, 4, x_offset + 32, 10], fill=mario_colors['red'])
        # Face
        draw.rectangle([x_offset + 14, 10, x_offset + 34, 20], fill=mario_colors['skin'])
        # Eyes
        draw.rectangle([x_offset + 18, 12, x_offset + 20, 14], fill=(0, 0, 0))
        draw.rectangle([x_offset + 28, 12, x_offset + 30, 14], fill=(0, 0, 0))
        # Body
        draw.rectangle([x_offset + 16, 20, x_offset + 32, 32], fill=mario_colors['red'])
        # Overalls
        draw.rectangle([x_offset + 16, 28, x_offset + 32, 38], fill=mario_colors['blue'])
        # Arms (vary for animation)
        if frame % 2 == 0:
            draw.rectangle([x_offset + 10, 22, x_offset + 16, 28], fill=mario_colors['skin'])
            draw.rectangle([x_offset + 32, 22, x_offset + 38, 28], fill=mario_colors['skin'])
        else:
            draw.rectangle([x_offset + 10, 24, x_offset + 16, 30], fill=mario_colors['skin'])
            draw.rectangle([x_offset + 32, 24, x_offset + 38, 30], fill=mario_colors['skin'])
        # Legs (vary for walking animation)
        if frame < 4:
            # Walking frames
            leg_offset = (frame % 2) * 2
            draw.rectangle([x_offset + 18 - leg_offset, 38, x_offset + 22 - leg_offset, 44], fill=mario_colors['blue'])
            draw.rectangle([x_offset + 26 + leg_offset, 38, x_offset + 30 + leg_offset, 44], fill=mario_colors['blue'])
        else:
            # Jump/idle frames
            draw.rectangle([x_offset + 18, 38, x_offset + 22, 44], fill=mario_colors['blue'])
            draw.rectangle([x_offset + 26, 38, x_offset + 30, 44], fill=mario_colors['blue'])
    
    sprite_sheet.save('assets/sprites/mario.png')
    print("Created Mario sprite sheet")

def create_enemy_sprites():
    """Create enemy sprites (Goomba, Koopa)"""
    sprite_sheet = Image.new('RGBA', (192, 48), (0, 0, 0, 0))
    draw = ImageDraw.Draw(sprite_sheet)
    
    # Goomba frames (0-1)
    goomba_color = (139, 69, 19)  # Brown
    for frame in range(2):
        x_offset = frame * 48
        # Body
        draw.ellipse([x_offset + 12, 20, x_offset + 36, 44], fill=goomba_color)
        # Head
        draw.ellipse([x_offset + 8, 8, x_offset + 40, 32], fill=goomba_color)
        # Eyes
        draw.ellipse([x_offset + 16, 16, x_offset + 20, 20], fill=(255, 255, 255))
        draw.ellipse([x_offset + 28, 16, x_offset + 32, 20], fill=(255, 255, 255))
        draw.ellipse([x_offset + 17, 17, x_offset + 19, 19], fill=(0, 0, 0))
        draw.ellipse([x_offset + 29, 17, x_offset + 31, 19], fill=(0, 0, 0))
        # Feet (animate)
        if frame == 0:
            draw.ellipse([x_offset + 14, 40, x_offset + 20, 46], fill=(0, 0, 0))
            draw.ellipse([x_offset + 28, 40, x_offset + 34, 46], fill=(0, 0, 0))
        else:
            draw.ellipse([x_offset + 16, 40, x_offset + 22, 46], fill=(0, 0, 0))
            draw.ellipse([x_offset + 26, 40, x_offset + 32, 46], fill=(0, 0, 0))
    
    # Koopa frames (2-3)
    koopa_green = (0, 255, 0)
    koopa_yellow = (255, 255, 0)
    for frame in range(2):
        x_offset = (frame + 2) * 48
        # Shell
        draw.ellipse([x_offset + 10, 20, x_offset + 38, 40], fill=koopa_green)
        # Head
        draw.ellipse([x_offset + 6, 14, x_offset + 20, 28], fill=koopa_yellow)
        # Eyes
        draw.ellipse([x_offset + 10, 18, x_offset + 12, 20], fill=(0, 0, 0))
        # Feet
        if frame == 0:
            draw.rectangle([x_offset + 14, 38, x_offset + 18, 44], fill=koopa_yellow)
            draw.rectangle([x_offset + 30, 38, x_offset + 34, 44], fill=koopa_yellow)
        else:
            draw.rectangle([x_offset + 16, 38, x_offset + 20, 44], fill=koopa_yellow)
            draw.rectangle([x_offset + 28, 38, x_offset + 32, 44], fill=koopa_yellow)
    
    sprite_sheet.save('assets/sprites/enemies.png')
    print("Created enemy sprite sheet")

def create_tiles():
    """Create tile sprites for platforms and blocks"""
    tiles = Image.new('RGBA', (192, 96), (0, 0, 0, 0))
    draw = ImageDraw.Draw(tiles)
    
    # Ground brick (0,0)
    brick_color = (139, 69, 19)
    for row in range(3):
        for col in range(3):
            x = col * 16
            y = row * 16
            draw.rectangle([x, y, x + 15, y + 15], fill=brick_color, outline=(100, 50, 10))
            # Add texture
            draw.line([x, y + 8, x + 15, y + 8], fill=(100, 50, 10))
            draw.line([x + 8, y, x + 8, y + 15], fill=(100, 50, 10))
    
    # Question block (48, 0)
    question_color = (255, 200, 0)
    draw.rectangle([48, 0, 95, 47], fill=question_color, outline=(200, 150, 0), width=2)
    # Draw question mark
    draw.text((64, 8), "?", fill=(255, 255, 255), font=None)
    
    # Used block (96, 0)
    used_color = (100, 100, 100)
    draw.rectangle([96, 0, 143, 47], fill=used_color, outline=(50, 50, 50), width=2)
    
    # Pipe (144, 0) - green pipe piece
    pipe_color = (0, 200, 0)
    draw.rectangle([144, 0, 191, 47], fill=pipe_color, outline=(0, 150, 0), width=2)
    draw.rectangle([148, 4, 187, 43], fill=(0, 180, 0))
    
    # Platform/cloud (0, 48)
    cloud_color = (255, 255, 255)
    draw.ellipse([0, 48, 47, 80], fill=cloud_color)
    draw.ellipse([16, 52, 63, 84], fill=cloud_color)
    draw.ellipse([32, 48, 79, 80], fill=cloud_color)
    
    # Flag pole base (96, 48)
    draw.rectangle([110, 48, 114, 95], fill=(100, 100, 100))
    # Flag
    draw.polygon([(116, 50), (140, 58), (116, 66)], fill=(0, 255, 0))
    
    tiles.save('assets/sprites/tiles.png')
    print("Created tiles sprite sheet")

def create_items():
    """Create collectible items (coins, powerups)"""
    items = Image.new('RGBA', (96, 48), (0, 0, 0, 0))
    draw = ImageDraw.Draw(items)
    
    # Coin animation frames
    coin_color = (255, 215, 0)  # Gold
    for frame in range(4):
        x_offset = frame * 24
        if frame < 2:
            # Full circle
            draw.ellipse([x_offset + 4, 16, x_offset + 20, 32], fill=coin_color, outline=(200, 170, 0))
            # Add shine
            draw.ellipse([x_offset + 8, 19, x_offset + 12, 23], fill=(255, 255, 200))
        else:
            # Rotating coin (thinner)
            width = 4 if frame == 2 else 8
            draw.ellipse([x_offset + 12 - width//2, 16, x_offset + 12 + width//2, 32], 
                        fill=coin_color, outline=(200, 170, 0))
    
    items.save('assets/sprites/items.png')
    print("Created items sprite sheet")

# Create all sprites
create_mario_sprites()
create_enemy_sprites()
create_tiles()
create_items()

print("All sprite sheets created successfully!")
