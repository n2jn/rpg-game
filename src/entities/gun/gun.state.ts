import type { kctx } from "@/kaplay.ctx";
import type { GunGameObj } from "./gun";
import { attachGunToEntity } from "./gun.controls";

export const setGunState = (k: kctx, gun: GunGameObj) => {
    const attach = gun.onCollide('*', (entity) => {
        attachGunToEntity(gun, entity as any)
    })
    
    // const rotation = rotateGunOnMouseMove(k, gun)

    // const shoot = fireBulletOnMousePress(k, gun)

    k.onSceneLeave(() => {
        attach.cancel();
        // rotation.cancel()
        // shoot.cancel()
    });
}