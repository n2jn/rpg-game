
import type { EnemyGameObj } from "@/entities/enemy";
import type { GunGameObj } from "@/entities/gun/gun";
import { fireBulletOnMousePress, rotateGunOnMouseMove } from "@/entities/gun/gun.controls";
import type { PlayerGameObj } from "@/entities/player";
import type { VillagerGameObj } from "@/entities/villager/villager";
import type { kctx } from "@/kaplay.ctx";
import { focusOnEntity } from "@/utils/camera";
import { updateDepthSort } from "@/utils/depth";
import type { AnchorComp, GameObj, PosComp, SpriteComp, ZComp } from "kaplay";


export function TownScene(k: kctx, _map: GameObj<PosComp>, entities: {
    houses: GameObj<PosComp | SpriteComp | ZComp | AnchorComp>[]
    player: GameObj<PlayerGameObj>
    villagers: GameObj<VillagerGameObj>[]
    guns: GameObj<GunGameObj>[]
    enemies: GameObj<EnemyGameObj>[]
}) {
    const previousZStates = new Map<GameObj, number>();

    k.onUpdate(() => {
        updateDepthSort(entities.houses, entities.player.pos.y, previousZStates)
        rotateGunOnMouseMove(k, entities.guns[0])
        focusOnEntity(k, entities.player, 2)
    })

    k.onMousePress("left", () => {
        fireBulletOnMousePress(k, entities.guns[0])
    })
}
