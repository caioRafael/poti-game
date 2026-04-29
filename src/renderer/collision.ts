export type AxisAlignedBox = {
    x: number;
    y: number;
    width: number;
    height: number;
};

export interface CollidableActor {
    getCollisionBox(): AxisAlignedBox;
    setPosition(x: number, y: number): void;
}

export function boxesOverlap(a: AxisAlignedBox, b: AxisAlignedBox): boolean {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

/** Se o ator está sobreposto ao sólido, volta para `previous` e retorna true (houve colisão). */
export function revertIfOverlapsSolid(
    actor: CollidableActor,
    solid: AxisAlignedBox,
    previous: { x: number; y: number },
): boolean {
    if (!boxesOverlap(actor.getCollisionBox(), solid)) {
        return false;
    }
    actor.setPosition(previous.x, previous.y);
    return true;
}
