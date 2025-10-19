import React from 'react';
import Game from './components/Game';
import MessageBox from './components/MessageBox';
import Inventory from './components/Inventory';
import DialogueOverlay from './components/DialogueOverlay';
import InteractionMenu from './components/InteractionMenu';
import { useGameScale, NATIVE_WIDTH, NATIVE_HEIGHT } from './hooks/useGameScale';

const App: React.FC = () => {
    const scaleStyle = useGameScale();
    
    return (
        <div className="bg-black w-screen h-screen overflow-hidden flex items-center justify-center">
            <div 
                style={scaleStyle}
                className="relative bg-gray-800"
            >
                <div style={{width: NATIVE_WIDTH, height: NATIVE_HEIGHT}} className="relative">
                  <Game />
                  <Inventory />
                  <MessageBox />
                  <InteractionMenu />
                  <DialogueOverlay />
                </div>
            </div>
        </div>
    );
};

export default App;
