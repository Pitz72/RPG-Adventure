import { GameObject, GameObjectType, InteractionType } from '../types';
import { MAP_WIDTH_TILES, MAP_HEIGHT_TILES, Direction } from '../constants';

export const initialGameObjects: GameObject[] = [
  // Player
  {
    id: 'player',
    type: GameObjectType.PLAYER,
    x: 2,
    y: 2,
    color: '#63b3ed', // light blue
    direction: Direction.DOWN,
  },
  // NPC
  {
    id: 'npc-1',
    type: GameObjectType.NPC,
    x: 10,
    y: 5,
    color: '#9f7aea', // purple
    name: 'Figura Misteriosa',
    direction: Direction.LEFT,
    description: "Una figura misteriosa ti osserva dall'angolo della stanza.",
    interactions: [InteractionType.TALK, InteractionType.EXAMINE],
    questState: 'GREETING',
    awaits: 'KEY_CARD_1',
    dialogues: {
        'GREETING': [
            { speaker: 'npc-1', text: "Ciao, avventuriero. Ti stavo aspettando." },
            { speaker: 'PLAYER', text: "Chi sei?" },
            { speaker: 'npc-1', text: "Qualcuno che ha bisogno del tuo aiuto.\nC'è una keycard in quell'armadietto. Portamela." },
        ],
        'WAITING_FOR_ITEM': [
            { speaker: 'npc-1', text: "Hai trovato la keycard? Sbrigati." },
            { speaker: 'PLAYER', text: "Ci sto lavorando." },
        ],
        'COMPLETED': [
            { speaker: 'npc-1', text: "Grazie. Il tuo aiuto è stato prezioso." },
            { speaker: 'PLAYER', text: "Cosa devo fare adesso?" },
            { speaker: 'npc-1', text: "Per ora, niente. Aspetta." },
        ]
    }
  },
  // Closet
  {
    id: 'closet-1',
    type: GameObjectType.CLOSET,
    x: 15,
    y: 10,
    color: '#a0aec0', // gray
    isOpen: false,
    contains: 'KEY_CARD_1',
    description: "Un vecchio armadietto di metallo. Sembra chiuso.",
    interactions: [InteractionType.OPEN, InteractionType.EXAMINE],
  },
  // Walls
  ...Array.from({ length: MAP_WIDTH_TILES }).map((_, i) => ({
    id: `wall-top-${i}`,
    type: GameObjectType.WALL,
    x: i,
    y: 0,
    color: '#4a5568', // dark gray
    description: "Un muro freddo e umido.",
    interactions: [InteractionType.EXAMINE],
  })),
  ...Array.from({ length: MAP_WIDTH_TILES }).map((_, i) => ({
    id: `wall-bottom-${i}`,
    type: GameObjectType.WALL,
    x: i,
    y: MAP_HEIGHT_TILES - 1,
    color: '#4a5568',
    description: "Un muro freddo e umido.",
    interactions: [InteractionType.EXAMINE],
  })),
  ...Array.from({ length: MAP_HEIGHT_TILES }).map((_, i) => ({
    id: `wall-left-${i}`,
    type: GameObjectType.WALL,
    x: 0,
    y: i,
    color: '#4a5568',
    description: "Un muro freddo e umido.",
    interactions: [InteractionType.EXAMINE],
  })),
  ...Array.from({ length: MAP_HEIGHT_TILES }).map((_, i) => ({
    id: `wall-right-${i}`,
    type: GameObjectType.WALL,
    x: MAP_WIDTH_TILES - 1,
    y: i,
    color: '#4a5568',
    description: "Un muro freddo e umido.",
    interactions: [InteractionType.EXAMINE],
  })),
  { id: 'wall-internal-1', type: GameObjectType.WALL, x: 5, y: 5, color: '#4a5568', description: "Un muro freddo e umido.", interactions: [InteractionType.EXAMINE] },
  { id: 'wall-internal-2', type: GameObjectType.WALL, x: 5, y: 6, color: '#4a5568', description: "Un muro freddo e umido.", interactions: [InteractionType.EXAMINE] },
  { id: 'wall-internal-3', type: GameObjectType.WALL, x: 5, y: 7, color: '#4a5568', description: "Un muro freddo e umido.", interactions: [InteractionType.EXAMINE] },
];