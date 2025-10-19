
import React from 'react';
import { useGameStore } from '../store/useGameStore';

const Inventory: React.FC = () => {
  const inventory = useGameStore(state => state.inventory);

  if (inventory.length === 0) {
    return null;
  }

  return (
    <div className="absolute top-2 right-2 bg-black bg-opacity-70 border border-gray-500 p-2 rounded-lg text-white">
      <h3 className="text-lg font-bold border-b border-gray-600 mb-2">Inventario</h3>
      <ul>
        {inventory.map(item => (
          <li key={item} className="text-cyan-300">- {item.replace('_', ' ')}</li>
        ))}
      </ul>
    </div>
  );
};

export default Inventory;