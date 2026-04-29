import { Game } from "./engine/Game";
import { Loop } from "./engine/Loop";
import type { CanvasRenderer } from "./rendering/CanvasRenderer";
import { RenderSystem } from "./systems/RenderSystem";

export class App {
    private game: Game;
    private renderer: CanvasRenderer;

    constructor(renderer: CanvasRenderer) {
        this.renderer = renderer;
        this.setupCanvas();
        const loop = new Loop();
        this.game = new Game(loop);

        const renderSystem = new RenderSystem(this.renderer);
        this.game.addSystem(renderSystem);
    }


    private setupCanvas(): void{
        const canvas = this.renderer.getCanvas();
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
            this.drawScene();
        }

        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);
    }

    start(): void{
        console.log('Game started');
        this.drawScene();
    }

    private drawScene(): void {
        const canvas = this.renderer.getCanvas();
        this.renderer.drawRect({
            x: 0,
            y: 0,
            width: canvas.width,
            height: canvas.height,
            color: 'black',
        });

        this.renderer.drawText({
            text: 'Poti Game',
            x: 10,
            y: 20,
            font: '16px Arial',
            color: 'orange',
            horizontalAlign: 'left',
            verticalAlign: 'top',
        });


        this.renderer.drawText({
            text: "Your game engine with Typescript and Electron",
            x: canvas.width / 2,
            y: canvas.height / 2,
            font: '32px Arial',
            color: 'white',
            horizontalAlign: 'center',
            verticalAlign: 'middle',
        })
        this.renderer.drawText({
            text: "Press SPACE to start",
            x: canvas.width / 2,
            y: canvas.height / 2 + 32,
            font: '16px Arial',
            color: 'white',
            horizontalAlign: 'center',
            verticalAlign: 'middle',
        })
    }
}