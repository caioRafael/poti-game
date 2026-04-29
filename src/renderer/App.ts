import { Player } from "./personages/player";

export class App {
    private canvas: HTMLCanvasElement;

    constructor () {
        const canvas = document.getElementById('game') as HTMLCanvasElement;
        if(!canvas){
            throw new Error('Canvas not found');
        }
        this.canvas = canvas;
    }

    start(): void{
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        this.canvas.width = windowWidth;
        this.canvas.height = windowHeight;

        const context = this.canvas.getContext('2d');
        if(!context){
            throw new Error('Failed to get canvas context');
        }

        context.fillStyle = '#1e1e1e';
        context.fillRect(0, 0, windowWidth, windowHeight);

        context.font = '16px Arial';
        context.fillStyle = 'orange';
        context.fillText('Poti Game', 10, 20);

        context.font = '16px Arial';
        context.fillStyle = 'white';
        context.fillText('Press SPACE to start', 10, 40);

        const player = new Player(context, {
            x: windowWidth / 2 - 20,
            y: windowHeight / 2 - 20,
            width: 40,
            height: 40,
            color: 'orange',
        });

        const enemy = new Player(context, {
            x: windowWidth / 3 + 20,
            y: windowHeight / 3 + 20,
            width: 40,
            height: 40,
            color: 'red',
        });

    }
}