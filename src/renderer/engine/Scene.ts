import type { CanvasRenderer } from "../rendering/CanvasRenderer";
import { RenderSystem } from "../systems/RenderSystem";
import type { Game } from "./Game";

export abstract class Scene {
    game?: Game;

    protected getRenderer(): CanvasRenderer | undefined {
        const renderSystem = this.game?.getSystem(RenderSystem);
        return renderSystem?.getRenderer();
    }
}