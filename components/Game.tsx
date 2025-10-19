import React, { useRef, useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { GameObject, GameObjectType } from '../types';
import { TILE_SIZE, MAP_WIDTH_PX, MAP_HEIGHT_PX, Direction } from '../constants';

const Game: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameObjects = useGameStore(state => state.gameObjects);
  const activeDialogue = useGameStore(state => state.activeDialogue);
  const interactionMenu = useGameStore(state => state.interactionMenu);
  const { movePlayer, openInteractionMenu } = useGameStore(state => state.actions);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeDialogue || interactionMenu) return;

      switch (e.key) {
        case 'ArrowUp':
        case 'w':
          movePlayer(0, -1);
          break;
        case 'ArrowDown':
        case 's':
          movePlayer(0, 1);
          break;
        case 'ArrowLeft':
        case 'a':
          movePlayer(-1, 0);
          break;
        case 'ArrowRight':
        case 'd':
          movePlayer(1, 0);
          break;
        case 'e':
        case 'E':
          e.preventDefault();
          openInteractionMenu();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [movePlayer, openInteractionMenu, activeDialogue, interactionMenu]);

  const drawObject = (ctx: CanvasRenderingContext2D, obj: GameObject) => {
    ctx.fillStyle = obj.color;
    if (obj.type === GameObjectType.CLOSET && obj.isOpen) {
        // Draw open closet
        ctx.fillRect(obj.x * TILE_SIZE, obj.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
        ctx.fillStyle = 'black';
        ctx.fillRect(obj.x * TILE_SIZE + 5, obj.y * TILE_SIZE, TILE_SIZE - 10, TILE_SIZE);

    } else {
        ctx.fillRect(obj.x * TILE_SIZE, obj.y * TILE_SIZE, TILE_SIZE, TILE_SIZE);
    }
    
    if(obj.type === GameObjectType.PLAYER || obj.type === GameObjectType.NPC) {
        // Draw a smaller square inside to indicate direction
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        const eyeSize = 4;
        switch(obj.direction) {
            case Direction.UP:
                ctx.fillRect((obj.x * TILE_SIZE) + (TILE_SIZE / 2) - eyeSize/2, (obj.y * TILE_SIZE) + 5, eyeSize, eyeSize);
                break;
            case Direction.DOWN:
                ctx.fillRect((obj.x * TILE_SIZE) + (TILE_SIZE / 2) - eyeSize/2, (obj.y * TILE_SIZE) + TILE_SIZE - 10, eyeSize, eyeSize);
                break;
            case Direction.LEFT:
                ctx.fillRect((obj.x * TILE_SIZE) + 5, (obj.y * TILE_SIZE) + (TILE_SIZE / 2) - eyeSize/2, eyeSize, eyeSize);
                break;
            case Direction.RIGHT:
                ctx.fillRect((obj.x * TILE_SIZE) + TILE_SIZE - 10, (obj.y * TILE_SIZE) + (TILE_SIZE / 2) - eyeSize/2, eyeSize, eyeSize);
                break;
        }
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const context = canvas.getContext('2d');
    if (!context) return;

    let animationFrameId: number;

    const render = () => {
      // Clear canvas
      context.fillStyle = '#2d3748'; // Dark floor
      context.fillRect(0, 0, canvas.width, canvas.height);

      // Draw objects
      gameObjects.forEach(obj => drawObject(context, obj));

      animationFrameId = window.requestAnimationFrame(render);
    };
    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, [gameObjects]);

  return <canvas ref={canvasRef} width={MAP_WIDTH_PX} height={MAP_HEIGHT_PX} className="absolute top-0 left-0" />;
};

export default Game;
