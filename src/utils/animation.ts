import { type GameObj, type SpriteComp, type Vec2 } from "kaplay";


export const playAnim = (
    gameObj: GameObj<SpriteComp>,
    animName: string,
    onEnd?: () => void
) => {
    gameObj.play(animName, { onEnd });
};

export const playAnimIfNotPlaying = (
    gameObj: GameObj<SpriteComp>,
    animName: string,
    onEnd?: () => void
) => {
    if (gameObj.getCurAnim()?.name !== animName)
        gameObj.play(animName, { onEnd });
};

export const flipEntity = (
    entity: { flipX: boolean; anchor: Vec2 | string },
    direction: "left" | "right",
    anchorRight: Vec2,
    anchorLeft: Vec2
) => {
    entity.flipX = direction !== "right";
    entity.anchor = direction === "right" ? anchorRight : anchorLeft;
};
