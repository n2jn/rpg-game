import type { kctx } from "@/kaplay.ctx"
import type { AnchorComp, AreaComp, GameObj, PosComp, RotateComp, SpriteComp, Vec2, ZComp } from "kaplay"
import type { PlayerGameObj } from "../player"

export type GunGameObj = GameObj<SpriteComp | PosComp | AreaComp | ZComp | AnchorComp | RotateComp | {
    attachedTo: GameObj<PlayerGameObj> | null
}>

export const makeGun = (k: kctx, pos: Vec2, id: string) => {
    return [
        k.sprite('gun1'),
        k.pos(pos),
        k.area({ isSensor: true }),
        `gun-${id}`,
        'gun-hitbox',
        {
            attachedTo: null
        },
        k.z(pos.y),
        k.rotate(0),
        k.anchor("center"),
    ]
}