import { App } from "./App";
import { CanvasRenderer } from "./rendering/CanvasRenderer";

window.addEventListener('DOMContentLoaded', () => {

    const game = document.getElementById('game') as HTMLCanvasElement;
    if(!game){
        console.error('Game canvas not found');
        return;
    }

    const renderer = new CanvasRenderer(game);
    const app = new App(renderer);

    app.start();
})