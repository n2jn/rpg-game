
import type { EnemyGameObj } from "@/entities/enemy";
import type { GunGameObj } from "@/entities/gun/gun";
import { rotateGunOnMouseMove } from "@/entities/gun/gun.controls";
import type { PlayerGameObj } from "@/entities/player";
import type { kctx } from "@/kaplay.ctx";
import { focusOnEntity } from "@/utils/camera";
import { updateDepthSort } from "@/utils/depth";
import type { AnchorComp, GameObj, PosComp, SpriteComp, ZComp } from "kaplay";


export function CampScene(k: kctx, map: GameObj<PosComp>, entities: {
    player: GameObj<PlayerGameObj>
    enemies: GameObj<EnemyGameObj>[]
    guns: GameObj<GunGameObj>[]
    objects: GameObj<PosComp | SpriteComp | ZComp | AnchorComp>[]
}) {
    const previousZStates = new Map<GameObj, number>();

    k.onUpdate(() => {
        updateDepthSort(entities.objects, entities.player.pos.y, previousZStates)
        focusOnEntity(k, entities.player, 2)
    })
}
