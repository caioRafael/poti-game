import type { System } from "../engine/System";
import type { CanvasRenderer } from "../rendering/CanvasRenderer";

export class RenderSystem implements System {
    private backgroundColor: string = '#1e1e1e1';
    private renderer: CanvasRenderer;

    constructor (renderer: CanvasRenderer){
        this.renderer = renderer;
    }

    onInit(): void {
        // Inicialização do sistema de renderização
    }

    onUpdate(deltaTime: number): void {
        // O sistema de renderização não precisa fazer nada no onUpdate
        // A renderização é feita através do método render() chamado pela cena
    }

    onDestroy(): void {
        // Limpa o contexto do renderer
    }

    getRenderer(): CanvasRenderer {
        return this.renderer;
    }

    setRenderer(renderer: CanvasRenderer): void {
        this.renderer = renderer;
    }

    setBackgroundColor(color: string): void {
        this.backgroundColor = color;
    }
}