import type { kctx } from "@/kaplay.ctx";
import type { GunGameObj } from "./gun";
import { attachGunToEntity, fireBulletOnMousePress, rotateGunOnMouseMove } from "./gun.controls";

export const setGunState = (k: kctx, gun: GunGameObj) => {
    const attach = gun.onCollide('player', (entity) => {
        if (gun.attachedTo) return;
        attachGunToEntity(gun, entity as any)
        attach.cancel();
    })

    const rotate = k.onUpdate(() => {
        rotateGunOnMouseMove(k, gun)
    })

    const shoot = k.onMousePress("left", () => {
        fireBulletOnMousePress(k, gun)
    })

    k.onSceneLeave(() => {
        attach.cancel();
        rotate.cancel();
        shoot.cancel();
    });
}
