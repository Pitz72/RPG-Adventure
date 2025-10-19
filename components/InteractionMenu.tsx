import React, { useState, useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';

const InteractionMenu: React.FC = () => {
  const interactionMenu = useGameStore(state => state.interactionMenu);
  const { executeInteraction, closeInteractionMenu } = useGameStore(state => state.actions);
  const [selectedIndex, setSelectedIndex] = useState(0);

  useEffect(() => {
    if (interactionMenu) {
      setSelectedIndex(0);
    }
  }, [interactionMenu]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (interactionMenu) {
        e.preventDefault();
        switch (e.key) {
          case 'ArrowUp':
          case 'w':
            setSelectedIndex(prev => (prev > 0 ? prev - 1 : interactionMenu.options.length - 1));
            break;
          case 'ArrowDown':
          case 's':
            setSelectedIndex(prev => (prev < interactionMenu.options.length - 1 ? prev + 1 : 0));
            break;
          case 'Enter':
          case ' ':
            executeInteraction(interactionMenu.options[selectedIndex], interactionMenu.target);
            break;
          case 'Escape':
            closeInteractionMenu();
            break;
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [interactionMenu, selectedIndex, executeInteraction, closeInteractionMenu]);

  if (!interactionMenu) {
    return null;
  }

  return (
    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-40">
      <div className="bg-gray-900 border-2 border-amber-400 rounded-lg p-6 text-white font-mono min-w-[250px]">
        <h3 className="text-lg font-bold border-b border-gray-600 mb-4">Azioni:</h3>
        <ul>
          {interactionMenu.options.map((option, index) => (
            <li
              key={option}
              className={`py-1 px-2 rounded ${selectedIndex === index ? 'bg-amber-500 text-black' : ''}`}
            >
              {'>'} {option}
            </li>
          ))}
        </ul>
        <p className="text-gray-500 text-sm mt-4 text-center">Usa ↑ ↓ e Invio</p>
      </div>
    </div>
  );
};

export default InteractionMenu;
