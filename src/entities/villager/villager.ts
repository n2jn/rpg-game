import type { kctx } from "@/kaplay.ctx";
import type { AnchorComp, AreaComp, BodyComp, GameObj, PosComp, SpriteComp, Vec2, ZComp } from "kaplay";

export type VillagerGameObj = GameObj<
    | SpriteComp
    | AnchorComp
    | AreaComp
    | BodyComp
    | PosComp
    | ZComp>
    | null;
  
export const makeVilager = (k: kctx, pos: Vec2, type: 'axe' | 'book' | 'fruitbasket' | 'headphone' | 'leader') => {
    return [
        k.sprite(`${type}-man`, { anim: 'idle' }),
        k.pos(pos.x, pos.y + 16),
        k.anchor(k.vec2(0.02, 0.25)),
        k.body(),
        k.area({
            shape: new k.Polygon([
              k.vec2(-2.5, -5),
              k.vec2(2.5, -5),
              k.vec2(2.5, 5),
              k.vec2(-2.5, 5),
            ]),
          }),
        k.z(pos.y + 16),
    ]
}