
import type { EnemyGameObj } from "@/entities/enemy";
import type { GunGameObj } from "@/entities/gun/gun";
import { rotateGunOnMouseMove } from "@/entities/gun/gun.controls";
import type { PlayerGameObj } from "@/entities/player";
import type { kctx } from "@/kaplay.ctx";
import { focusOnEntity } from "@/utils/camera";
import type { AnchorComp, GameObj, PosComp, SpriteComp, ZComp } from "kaplay";


export function CampScene(k: kctx, map: GameObj<PosComp>, entities: {
    player: GameObj<PlayerGameObj>
    enemies: GameObj<EnemyGameObj>[]
    guns: GameObj<GunGameObj>[]
    objects:GameObj<PosComp | SpriteComp | ZComp | AnchorComp>[]
}) {
  // Cache previous z-index states to avoid unnecessary updates
  const previousZStates = new Map<GameObj, number>();

  k.onUpdate(() => {
      const playerY = entities.player.pos.y;

      // Update z-index for houses
      for (const group of entities.objects) {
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

      // Update z-index for villagers (simpler - just based on their Y position)
      // for (const villager of entities.villagers) {
      //     villager.z = villager.pos.y;
      // }
    
    focusOnEntity(k, entities.player, 2)
  })
}