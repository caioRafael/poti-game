import type { AxisAlignedBox, CollidableActor } from "../collision";

interface PlayerProps {
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
}

export class Player implements CollidableActor {
    private x: number;
    private y: number;
    private width: number;
    private height: number;
    private color: string;
    private context: CanvasRenderingContext2D;

    constructor(canvaContext: CanvasRenderingContext2D, props: PlayerProps) {
        this.x = props.x;
        this.y = props.y;
        this.width = props.width;
        this.height = props.height;
        this.color = props.color;
        this.context = canvaContext;
    }

    getCollisionBox(): AxisAlignedBox {
        return { x: this.x, y: this.y, width: this.width, height: this.height };
    }

    getPosition(): { x: number; y: number } {
        return { x: this.x, y: this.y };
    }

    setPosition(x: number, y: number): void {
        this.x = x;
        this.y = y;
    }

    moveRight(): void {
        this.x += 10;
    }

    moveLeft(): void {
        this.x -= 10;
    }

    moveUp(): void {
        this.y -= 10;
    }

    moveDown(): void {
        this.y += 10;
    }

    draw(): void {
        this.context.fillStyle = this.color;
        this.context.fillRect(this.x, this.y, this.width, this.height);
    }
}