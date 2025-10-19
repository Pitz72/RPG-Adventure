import { create } from 'zustand';
import { initialGameObjects } from '../game/map';
import { GameObject, GameObjectType, Item, Dialogue, InteractionType } from '../types';
import { Direction, MAP_WIDTH_TILES, MAP_HEIGHT_TILES } from '../constants';

interface InteractionMenuState {
  target: GameObject;
  options: InteractionType[];
}

interface GameState {
  gameObjects: GameObject[];
  inventory: Item[];
  messages: string[];
  activeDialogue: Dialogue[] | null;
  dialogueIndex: number;
  interactionMenu: InteractionMenuState | null;
  actions: {
    movePlayer: (dx: number, dy: number) => void;
    openInteractionMenu: () => void;
    closeInteractionMenu: () => void;
    executeInteraction: (interaction: InteractionType, target: GameObject) => void;
    addMessage: (message: string) => void;
    advanceDialogue: () => void;
    closeDialogue: () => void;
  };
}

const isPositionObstructed = (x: number, y: number, gameObjects: GameObject[]): boolean => {
  return gameObjects.some(obj => obj.x === x && obj.y === y && (
    obj.type === GameObjectType.WALL || 
    obj.type === GameObjectType.NPC ||
    obj.type === GameObjectType.CLOSET
  ));
};

export const useGameStore = create<GameState>((set, get) => ({
  gameObjects: initialGameObjects,
  inventory: [],
  messages: ["Ti svegli in una stanza buia. Usa WASD o i tasti freccia per muoverti. Usa 'E' per interagire."],
  activeDialogue: null,
  dialogueIndex: 0,
  interactionMenu: null,
  actions: {
    addMessage: (message: string) => {
        set(state => ({ messages: [...state.messages.slice(-9), message] })); // Keep last 10 messages
    },
    movePlayer: (dx: number, dy: number) => {
      set(state => {
        const player = state.gameObjects.find(obj => obj.type === GameObjectType.PLAYER);
        if (!player) return state;

        const newX = player.x + dx;
        const newY = player.y + dy;
        
        let newDirection = player.direction;
        if (dx === 1) newDirection = Direction.RIGHT;
        if (dx === -1) newDirection = Direction.LEFT;
        if (dy === 1) newDirection = Direction.DOWN;
        if (dy === -1) newDirection = Direction.UP;

        const updatedGameObjects = state.gameObjects.map(obj => {
          if (obj.type === GameObjectType.PLAYER) {
            if (
              newX < 0 ||
              newX >= MAP_WIDTH_TILES ||
              newY < 0 ||
              newY >= MAP_HEIGHT_TILES ||
              isPositionObstructed(newX, newY, state.gameObjects)
            ) {
              return { ...obj, direction: newDirection }; // Update direction even if blocked
            }
            return { ...obj, x: newX, y: newY, direction: newDirection };
          }
          return obj;
        });
        
        return { gameObjects: updatedGameObjects };
      });
    },
    openInteractionMenu: () => {
        const { gameObjects, inventory, actions } = get();
        const player = gameObjects.find(obj => obj.type === GameObjectType.PLAYER);
        if (!player || !player.direction) return;

        let targetX = player.x;
        let targetY = player.y;

        switch(player.direction) {
            case Direction.UP: targetY--; break;
            case Direction.DOWN: targetY++; break;
            case Direction.LEFT: targetX--; break;
            case Direction.RIGHT: targetX++; break;
        }

        const targetObject = gameObjects.find(obj => obj.x === targetX && obj.y === targetY);
        
        if (targetObject && targetObject.interactions && targetObject.interactions.length > 0) {
            const options = [...targetObject.interactions];
            // Conditionally add GIVE option
            if (targetObject.type === GameObjectType.NPC && targetObject.awaits && inventory.includes(targetObject.awaits)) {
                options.push(InteractionType.GIVE);
            }
            set({ interactionMenu: { target: targetObject, options }});
        } else {
            actions.addMessage("Non c'è niente di interessante lì.");
        }
    },
    closeInteractionMenu: () => {
        set({ interactionMenu: null });
    },
    executeInteraction: (interaction: InteractionType, target: GameObject) => {
        const { actions, inventory } = get();
        switch(interaction) {
            case InteractionType.TALK:
                if (target.type === GameObjectType.NPC && target.dialogues) {
                    const questState = target.questState || 'GREETING';
                    const dialogueToShow = target.dialogues[questState];
                    
                    set({ activeDialogue: dialogueToShow, dialogueIndex: 0 });

                    // Transition state after first talk
                    if (questState === 'GREETING') {
                        set(state => ({
                            gameObjects: state.gameObjects.map(obj => 
                                obj.id === target.id ? { ...obj, questState: 'WAITING_FOR_ITEM' } : obj
                            )
                        }));
                    }
                }
                break;
            case InteractionType.GIVE:
                 if (target.type === GameObjectType.NPC && target.awaits && inventory.includes(target.awaits)) {
                    const newInventory = inventory.filter(item => item !== target.awaits);
                    const updatedObjects = get().gameObjects.map(obj => {
                        if (obj.id === target.id) {
                            return { ...obj, questState: 'COMPLETED' };
                        }
                        return obj;
                    });
                    set({ inventory: newInventory, gameObjects: updatedObjects });
                    actions.addMessage(`Hai dato ${target.awaits.replace(/_/g, ' ')} a ${target.name || target.id}.`);
                }
                break;
            case InteractionType.OPEN:
                 set(state => {
                    let newInventory = [...state.inventory];
                    const updatedObjects = state.gameObjects.map(obj => {
                       if (obj.id === target.id) {
                           if (!obj.isOpen) {
                               actions.addMessage("Hai aperto l'armadietto.");
                               if (obj.contains) {
                                   actions.addMessage(`Hai trovato: ${obj.contains.replace(/_/g, ' ')}.`);
                                   newInventory.push(obj.contains);
                                   return { ...obj, isOpen: true, contains: undefined };
                               }
                               return { ...obj, isOpen: true };
                           } else {
                               actions.addMessage("L'armadietto è già aperto.");
                               return obj;
                           }
                       }
                       return obj;
                    });
                    
                    return { gameObjects: updatedObjects, inventory: newInventory };
                });
                break;
            case InteractionType.EXAMINE:
                actions.addMessage(target.description || "Non noti nulla di particolare.");
                break;
        }
        actions.closeInteractionMenu();
    },
    advanceDialogue: () => {
        set(state => {
            if (state.activeDialogue && state.dialogueIndex < state.activeDialogue.length - 1) {
                return { dialogueIndex: state.dialogueIndex + 1 };
            }
            // End of dialogue
            return { activeDialogue: null, dialogueIndex: 0 };
        });
    },
    closeDialogue: () => {
        set({ activeDialogue: null, dialogueIndex: 0 });
    }
  },
}));