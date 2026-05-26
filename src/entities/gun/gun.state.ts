import type { kctx } from "@/kaplay.ctx";
import type { GunGameObj } from "./gun";
import { attachGunToEntity, fireBulletOnMousePress, rotateGunOnMouseMove } from "./gun.controls";

export const setGunState = (k: kctx, gun: GunGameObj) => {
    const attach = gun.onCollide('*', (entity) => {
        attachGunToEntity(gun, entity)
    })
    
    // const rotation = rotateGunOnMouseMove(k, gun)

    // const shoot = fireBulletOnMousePress(k, gun)

    k.onSceneLeave(() => {
        attach.cancel();
        // rotation.cancel()
        // shoot.cancel()
    });
}