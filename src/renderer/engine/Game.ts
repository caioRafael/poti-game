import type { Loop } from "./Loop";
import type { System } from "./System";

export enum GameStatus {
    STOPPED = 'STOPPED',
    MENU = 'MENU',
    PLAYING = 'PLAYING',
    PAUSED = 'PAUSED',
    GAME_OVER = 'GAME_OVER',
}


/**
 * Classe principal do game
 * Gerencia o estado do game e os sistemas
 */
export class Game {
    private systems: System[] = [];
    private loop: Loop;
    private status: GameStatus = GameStatus.STOPPED;


    constructor(loop: Loop) {
        this.loop = loop;
    }

    addSystem(system: System){
        system.game = this;
        this.systems.push(system);
    }

    getSystem<T extends System>(type: new (...args: any[]) => T): T | undefined {
        return this.systems.find(system => system instanceof type) as T | undefined;
    }
}