import { type GameObj, type SpriteComp } from "kaplay";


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
