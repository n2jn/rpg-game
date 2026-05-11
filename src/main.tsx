import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.ui.tsx'
import initGame from './App.game.tsx';


const ui = document.getElementById("ui") as HTMLElement;
const root = createRoot(ui);
root.render(
  <StrictMode>
      <App />
  </StrictMode>
);

initGame();