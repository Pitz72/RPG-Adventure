import { Direction } from './constants';

export enum GameObjectType {
  PLAYER = 'PLAYER',
  NPC = 'NPC',
  WALL = 'WALL',
  ITEM = 'ITEM',
  CLOSET = 'CLOSET',
}

export enum InteractionType {
  EXAMINE = 'Esamina',
  OPEN = 'Apri',
  TALK = 'Parla',
  GIVE = 'Dai',
}

export type Item = string; // e.g. 'KEY_CARD'

export interface GameObject {
  id: string;
  type: GameObjectType;
  x: number;
  y: number;
  color: string;
  direction?: Direction;
  name?: string;
  description?: string;
  interactions?: InteractionType[];
  // For NPCs
  questState?: 'GREETING' | 'WAITING_FOR_ITEM' | 'COMPLETED';
  awaits?: Item;
  dialogues?: { [key: string]: Dialogue[] };
  // for closets
  isOpen?: boolean;
  contains?: Item;
}

export interface Dialogue {
    speaker: 'PLAYER' | string; // string is NPC id
    text: string;
}