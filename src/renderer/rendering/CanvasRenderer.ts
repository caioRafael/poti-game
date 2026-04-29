export interface DrawTextOptions {
    text: string;
    x: number;
    y: number;
    font?: string;
    color: string;
    horizontalAlign?: 'left' | 'center' | 'right';
    verticalAlign?: 'top' | 'middle' | 'bottom';
}

export interface DrawRectOptions {
    x: number;
    y: number;
    width: number;
    height: number;
    color: string;
}

export class CanvasRenderer {
    private ctx: CanvasRenderingContext2D;
    protected canvas: HTMLCanvasElement;

    constructor(canvas: HTMLCanvasElement) {
        this.canvas = canvas;
        const context = canvas.getContext('2d');
        if(!context) throw new Error('Failed to get canvas context');
        this.ctx = context;
    }

    getCanvas(): HTMLCanvasElement {
        return this.canvas;
    }

    getContext(): CanvasRenderingContext2D {
        return this.ctx;
    }

    clear(color?: string): void {
        if (color) {
            this.ctx.fillStyle = color;
            this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        } else {
            this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        }
    }

    render(): void {
        // Implement in subclass
    }

    save(): void{
        try {
            this.ctx.save();
        } catch (error) {
            console.error('Failed to save canvas context', error);
        }
    }

    restore(): void{
        try {
            this.ctx.restore();
        } catch (error) {
            console.error('Failed to restore canvas context', error);
        }
    }

    drawText({
        text,
        x,
        y,
        font,
        color,
        horizontalAlign,
        verticalAlign,
    }: DrawTextOptions): void {
        this.save();

        if(font) this.ctx.font = font;
        if(color) this.ctx.fillStyle = color;

        if(horizontalAlign){
            this.ctx.textAlign = horizontalAlign
        } else {
            this.ctx.textAlign = 'left'
        }

        if(verticalAlign){
            switch (verticalAlign) {
                case 'top':
                    // Usa 'top' para que Y seja o topo do texto
                    this.ctx.textBaseline = 'top';
                    break;
                case 'middle':
                    // Usa 'middle' para que Y seja o centro do texto
                    this.ctx.textBaseline = 'middle';
                    break;
                case 'bottom':
                    // Usa 'alphabetic' (padrão) para que Y seja a linha de base
                    this.ctx.textBaseline = 'alphabetic';
                    break;
            }
        } else {
            this.ctx.textBaseline = 'alphabetic'
        }

        this.ctx.fillText(text, x, y)

        this.restore()
    }

    drawRect({ x, y, width, height, color }: DrawRectOptions): void {
        this.save();
        try {
            if(color) this.ctx.fillStyle = color;
            this.ctx.fillRect(x, y, width, height);
        } catch (error) {
            console.error('Failed to draw rectangle', error);
        } finally {
            this.restore();
        }
    }
}