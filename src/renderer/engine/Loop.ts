/**
 * Classe responsável por gerenciar o loop do game
 * Gerencia o tempo e a atualização dos sistemas
 */
export class Loop {
    // Inidica se o loop está em execução
    private running: boolean = false;
    // Último tempo de atualização
    private lastTime: number = 0;
    // Callback de atualização
    private updateCallback: ((deltaTime: number) => void) | null = null;

    constructor(){}

    start(updateCallback: (deltaTime: number) => void){
        if(this.running) return;
        this.running = true;
        this.updateCallback = updateCallback;
        this.lastTime = performance.now();
        this.loop();
    }

    private loop(){
        if(!this.running) return;
        const now = performance.now();

        const deltaTime = now - this.lastTime;
        this.lastTime = now;

        if(this.updateCallback) this.updateCallback(deltaTime);

        requestAnimationFrame(() => this.loop());
    }

    stop(){
        this.running = false;
        this.updateCallback = null;
    }
}