# Project: Retro Graphic Adventure RPG

## Il Concept

Questo progetto è un prototipo funzionante di un gioco che fonde l'estetica e la narrazione dei classici **RPG Maker** con le meccaniche investigative e basate su oggetti delle **avventure grafiche testuali degli anni '80**. L'obiettivo è creare un'esperienza where l'esplorazione e l'interazione con il mondo sono centrali, ma le azioni del giocatore e il loro successo sono influenzati da elementi ruolistici.

Il gioco è progettato per essere controllato interamente tramite tastiera, evocando la sensazione tattile e immediata dei primi giochi per computer.

## Gameplay: Un Ibrido tra Generi

A differenza di un RPG tradizionale focalizzato sul combattimento, questo gioco si concentra su:

-   **Esplorazione:** Scoprire nuove aree, segreti e personaggi.
-   **Dialoghi:** Interagire con gli NPC per ottenere informazioni, missioni e svelare la trama.
-   **Risoluzione di Enigmi:** Utilizzare gli oggetti dell'inventario per superare ostacoli, in modo simile alle avventure grafiche classiche (es. "usa la chiave sulla porta").

### L'Elemento Ruolistico

Le meccaniche da gioco di ruolo non si baseranno su combattimenti a turni, ma definiranno le capacità del personaggio e il modo in cui può interagire con il mondo. Esempi futuri potrebbero includere:

-   **Abilità (Skills):** Un'abilità "Informatica" alta potrebbe permettere di hackerare un terminale, mentre un'abilità "Forza" potrebbe consentire di sfondare una porta.
-   **Attributi (Stats):** Un alto valore di "Carisma" potrebbe sbloccare opzioni di dialogo uniche o convincere un NPC a collaborare.
-   **Scelte e Conseguenze:** Le decisioni prese durante i dialoghi o le azioni compiute potrebbero avere impatti a lungo termine sulla storia, plasmando un'esperienza di gioco unica per ogni giocatore.

## Caratteristiche del Prototipo Attuale

-   **Mondo di Gioco 2D:** Rendering su griglia tramite HTML Canvas per un look retrò.
-   **Controllo via Tastiera:** Movimento (`WASD`/Frecce) e Interazione contestuale (`E`).
-   **Menu di Interazione Contestuale:** Un menu dinamico permette azioni multiple sugli oggetti (Esamina, Parla, Apri, Dai), avvicinando il gameplay a quello di un'avventura grafica.
-   **Sistema di Dialoghi Dinamico:** Conversazioni immersive con stati di missione che alterano le risposte degli NPC e un placeholder per i ritratti dei personaggi.
-   **Logica di Missione Semplice:** È implementato un intero ciclo di missione (ricezione, recupero oggetto, consegna).
-   **Inventario e Oggetti:** Raccogli e usa oggetti per risolvere enigmi e completare missioni.
-   **Interfaccia Dinamica:** La UI si adatta allo schermo mantenendo le proporzioni originali.

## Pila Tecnologica

-   **Frontend:** React con TypeScript
-   **Gestione Stato:** Zustand
-   **Styling:** Tailwind CSS
-   **Rendering Gioco:** HTML Canvas API

Questo prototipo serve come base per esplorare queste idee e costruire un'avventura grafica moderna con il cuore e l'anima di un classico RPG.