import type { Game } from "./Game";

export interface System {
    game?: Game;
    onInit(): void;
    onUpdate(deltaTime: number): void;
    onDestroy(): void;
}