import { App } from "./App";

window.addEventListener('DOMContentLoaded', () => {

    const game = document.getElementById('game') as HTMLCanvasElement;
    if(!game){
        console.error('Game canvas not found');
        return;
    }

    const app = new App();

    app.start();
})