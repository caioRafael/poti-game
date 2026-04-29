interface PlayerProps {
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
}

export class Player {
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

        this.context.fillStyle = this.color;
        this.context.fillRect(this.x, this.y, this.width, this.height);
    }
}