import React, { useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { GameObjectType } from '../types';

const DialogueOverlay: React.FC = () => {
  const activeDialogue = useGameStore(state => state.activeDialogue);
  const dialogueIndex = useGameStore(state => state.dialogueIndex);
  const gameObjects = useGameStore(state => state.gameObjects);
  const { advanceDialogue, closeDialogue } = useGameStore(state => state.actions);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeDialogue) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          advanceDialogue();
        } else if (e.key === 'Escape') {
          e.preventDefault();
          closeDialogue();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeDialogue, advanceDialogue, closeDialogue]);

  if (!activeDialogue || dialogueIndex >= activeDialogue.length) {
    return null;
  }

  const currentDialogue = activeDialogue[dialogueIndex];
  
  let speakerName = 'Tu';
  let speakerColor = '#FFFFFF'; // Default a bianco

  if (currentDialogue.speaker !== 'PLAYER') {
    const speakerObject = gameObjects.find(obj => obj.id === currentDialogue.speaker);
    speakerName = speakerObject ? (speakerObject.name || `NPC (${speakerObject.id})`) : '???';
    if (speakerObject) {
      speakerColor = speakerObject.color;
    }
  } else {
    const playerObject = gameObjects.find(obj => obj.type === GameObjectType.PLAYER);
    if (playerObject) {
      speakerColor = playerObject.color;
    }
  }
  
  return (
    <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center p-8 z-50">
      <div className="w-full max-w-3xl bg-gray-900 border-2 border-cyan-400 rounded-lg p-6 text-white font-mono flex items-start gap-6">
        {/* PORTRAIT PLACEHOLDER */}
        {/* Questo div può essere sostituito con un tag <img /> o un div con una background-image */}
        <div
            className="w-32 h-32 flex-shrink-0 rounded-md border-2"
            style={{
                backgroundColor: `${speakerColor}40`, // Sfondo semi-trasparente del colore del personaggio
                borderColor: speakerColor,
            }}
        ></div>

        {/* DIALOGUE CONTENT */}
        <div className="flex-1 flex flex-col justify-between h-32">
            <div>
                <p className="font-bold text-2xl mb-2" style={{ color: speakerColor }}>
                    {speakerName}:
                </p>
                <p className="text-lg whitespace-pre-wrap" style={{ color: speakerColor }}>
                    {currentDialogue.text}
                </p>
            </div>
            <p className="text-gray-500 text-sm text-right animate-pulse self-end">
                Premi Invio o Spazio per continuare...
            </p>
        </div>
      </div>
    </div>
  );
};

export default DialogueOverlay;