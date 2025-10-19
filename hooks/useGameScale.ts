import { useState, useEffect, CSSProperties } from 'react';

// La risoluzione nativa del nostro monitor virtuale.
// L'intera UI verrà progettata per adattarsi a queste dimensioni.
export const NATIVE_WIDTH = 1024;
export const NATIVE_HEIGHT = 768;

export const useGameScale = (): CSSProperties => {
  const [scaleStyle, setScaleStyle] = useState<CSSProperties>({});

  useEffect(() => {
    const handleResize = () => {
      const { innerWidth: windowWidth, innerHeight: windowHeight } = window;

      // Calcola il fattore di scala basato sulla larghezza e sull'altezza.
      const scaleX = windowWidth / NATIVE_WIDTH;
      const scaleY = windowHeight / NATIVE_HEIGHT;

      // Usa il fattore di scala più piccolo per garantire che tutto il contenuto sia visibile (effetto letterbox/pillarbox).
      const scale = Math.min(scaleX, scaleY);

      // Calcola le dimensioni effettive del contenitore scalato.
      const scaledWidth = NATIVE_WIDTH * scale;
      const scaledHeight = NATIVE_HEIGHT * scale;

      // Calcola gli offset per centrare il contenitore nella finestra.
      const offsetX = (windowWidth - scaledWidth) / 2;
      const offsetY = (windowHeight - scaledHeight) / 2;

      // Applica gli stili CSS necessari.
      setScaleStyle({
        position: 'absolute',
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
        left: `${offsetX}px`,
        top: `${offsetY}px`,
        width: `${NATIVE_WIDTH}px`,
        height: `${NATIVE_HEIGHT}px`,
      });
    };

    // Aggiungi un listener per l'evento di ridimensionamento della finestra.
    window.addEventListener('resize', handleResize);
    
    // Esegui il calcolo una volta all'inizio.
    handleResize();

    // Rimuovi il listener quando il componente viene smontato.
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return scaleStyle;
};
