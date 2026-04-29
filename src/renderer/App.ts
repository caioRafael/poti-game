import { revertIfOverlapsSolid } from "./collision";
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

        const render = (): void => {
            context.fillStyle = '#1e1e1e';
            context.fillRect(0, 0, windowWidth, windowHeight);

            context.font = '16px Arial';
            context.fillStyle = 'orange';
            context.fillText('Poti Game', 10, 20);

            context.fillStyle = 'white';
            context.fillText('Setas para mover', 10, 40);

            enemy.draw();
            player.draw();
        };

        const loop = (): void => {
            render();
            requestAnimationFrame(loop);
        };
        requestAnimationFrame(loop);

        this.canvas.addEventListener('click', (event) => {
            console.log('Click on: x:', event.clientX, 'y:', event.clientY);
        });

        document.addEventListener('keydown', (event) => {
            if (['ArrowRight', 'ArrowLeft', 'ArrowUp', 'ArrowDown'].includes(event.key)) {
                event.preventDefault();
            }
            const solid = enemy.getCollisionBox();
            const tryMove = (move: () => void): void => {
                const before = player.getPosition();
                move();
                revertIfOverlapsSolid(player, solid, before);
            };

            if(event.key === 'ArrowRight'){
                tryMove(() => player.moveRight());
            }
            if(event.key === 'ArrowLeft'){
                tryMove(() => player.moveLeft());
            }
            if(event.key === 'ArrowUp'){
                tryMove(() => player.moveUp());
            }
            if(event.key === 'ArrowDown'){
                tryMove(() => player.moveDown());
            }
        });
    }
}