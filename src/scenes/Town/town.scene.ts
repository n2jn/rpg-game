
import type { EnemyGameObj } from "@/entities/enemy";
import type { GunGameObj } from "@/entities/gun/gun";
import { fireBulletOnMousePress, rotateGunOnMouseMove } from "@/entities/gun/gun.controls";
import type { PlayerGameObj } from "@/entities/player";
import type { VillagerGameObj } from "@/entities/villager/villager";
import type { kctx } from "@/kaplay.ctx";
import { focusOnEntity } from "@/utils/camera";
import type { AnchorComp, GameObj, PosComp, SpriteComp, ZComp } from "kaplay";


export function TownScene(k: kctx, map: GameObj<PosComp>, entities: {
    houses: GameObj<PosComp | SpriteComp | ZComp | AnchorComp>[]
    player: GameObj<PlayerGameObj>
    villagers: GameObj<VillagerGameObj>[]
    guns: GameObj<GunGameObj>[]
    enemies: GameObj<EnemyGameObj>[]
}) {

    // Cache previous z-index states to avoid unnecessary updates
    const previousZStates = new Map<GameObj, number>();

    k.onUpdate(() => {
        const playerY = entities.player.pos.y;

        // Update z-index for houses
        for (const group of entities.houses) {
            if (!group.children || group.children.length === 0) continue;

            const groupBottomY = group.children[0].pos.y;
            const newZ = playerY < groupBottomY ? playerY + 1 : groupBottomY;

            // Only update if z-index changed
            if (previousZStates.get(group) !== newZ) {
                group.z = newZ;
                for (const child of group.children) {
                    child.z = newZ;
                }
                previousZStates.set(group, newZ);
            }
        }

        rotateGunOnMouseMove(k, entities.guns[0])
        fireBulletOnMousePress(k, entities.guns[0])
        focusOnEntity(k, entities.player, 2)
    })
}