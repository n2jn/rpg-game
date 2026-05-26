
import { type PlayerGameObj } from "@/entities/player";
import type { kctx } from "@/kaplay.ctx";
import type { GunGameObj } from "./gun";
import { playAnimIfNotPlaying } from "@/utils/animation";

export const attachGunToEntity = (gun: GunGameObj, entity: PlayerGameObj) => {
    // entity can't equip weapons
    if (!entity.weapons) return;
    gun.attachedTo = entity
    entity.weapons.push("gun")
    entity.onUpdate(() => {
        if (!gun.attachedTo) return;
        gun.moveTo(entity.worldPos);
    })
   
}

export const rotateGunOnMouseMove = (k: kctx, gun: GunGameObj) => {
    if (!gun.attachedTo) return;
    gun.z = gun.pos.y;
    const direction = k.mousePos().sub(gun.screenPos);
    if (
        !gun.flipX &&
        !(direction.angle() >= -90 && direction.angle() <= 90)
    ) {
        gun.flipX = true;
        gun.anchor = k.vec2(0.6, 0);
        return;
    }
    if (gun.flipX && direction.angle() >= -90 && direction.angle() <= 90) {
        gun.flipX = false;
        gun.anchor = k.vec2(-0.6, 0);
        return;
    }
    gun.angle = !gun.flipX ? direction.angle() : direction.angle() - 180;
}

export const fireBulletOnMousePress = (k: kctx, gun: GunGameObj) => {
    if (!gun.attachedTo) return;
    const direction = k.mousePos().sub(gun.screenPos);
    // let anchor = k.vec2(0, 0)
    // if (
    //     !(direction.angle() >= -90 && direction.angle() <= 90)
    // ) {
    //     anchor = k.vec2(gun.anchor.x + 3, gun.anchor.y + 0.4);
    // } else if (direction.angle() >= -90 && direction.angle() <= 90) {
    //     anchor = k.vec2(gun.anchor.x - 3, gun.anchor.y + 0.4);
    // }

    const bullet = k.add([
        k.sprite("bullet", { anim: "bullet-blink" }),
        k.scale(0.5),
        k.pos(gun.pos),
        k.body(),
        k.area({ collisionIgnore: ["player", "gun-hitbox", "bullet"], isSensor: true }),
        k.anchor('center'),
        k.offscreen({
        destroy: true,
        }), // will destroy the bullet when it exits visible area of the screen
        k.state("blink", ['blink', 'hit']),
        k.rotate(gun.angle),
        k.move(k.mousePos().sub(gun.screenPos).unit(), 50),
        {
            attackPower: 0.01,
        },
        "bullet",
    ]);
    bullet.onCollide(async (obj) => {
        k.debug.log(obj.id)
        bullet.collisionIgnore = ["*"]
        playAnimIfNotPlaying(bullet, "bullet-burst", () =>  bullet.destroy());
        if (obj.tags.includes('enemy')) {
            obj.hp -= bullet.attackPower
            const directionFromPlayer = bullet.pos.sub(obj.pos).unit();
            const impulseForce = 100;
            bullet.applyImpulse(directionFromPlayer.scale(-impulseForce))
        }
        // await k.wait(0.5)
        // bullet.destroy();
    })
    // bullet.onStateEnter("hit", async () => {
    //     bullet.collisionIgnore = ["*"]
    //     playAnimIfNotPlaying(bullet, "bullet-burst");
    //     await k.wait(0.5)
    //     bullet.destroy();
    // });

}

  
//   export type WeaponGameObj = GameObj<
//     SpriteComp | AnchorComp | BodyComp | PosComp | RotateComp | ZComp
//   > | null;
  
//   export const makePlayerWeapon = (k: ReturnType<typeof kctx>, pos: Vec2) => {
//     return [
//       k.sprite("hero-weapon"),
//       k.anchor(k.vec2(-0.75, 0)),
//       k.body(),
//       k.pos(pos),
//       k.z(pos.y),
//       k.rotate(0),
//       "hero-weapon",
//     ];
//   };
  
//   export const setPlayerWeaponControls = (
//     k: ReturnType<typeof kctx>,
//     weapon: WeaponGameObj,
//     player: PlayerGameObj,
//     readd: (g: GameObj<any>) => GameObj<any>
//   ) => {
//     if (!weapon || !player || !readd) return;
  
//     player.onUpdate(() => {
//       weapon.moveTo(player.worldPos()!.x, player.worldPos()!.y);
//     })
  
//     weapon.onUpdate(() => {
//       const screenPos = weapon.screenPos();
//       if (!screenPos) return;
//       if (player.isAttacking || player.isDashing || player.isDying) return (weapon.hidden = true);
  
//       weapon.hidden = false;
//       // Update z-index based on y position for proper depth sorting
//       weapon.z = weapon.pos.y;
      
//       const direction = k.mousePos().sub(screenPos);
//       if (
//         !weapon.flipX &&
//         !(direction.angle() >= -90 && direction.angle() <= 90)
//       ) {
//         weapon.flipX = true;
//         weapon.anchor = k.vec2(0.6, 0);
//         return;
//       }
//       if (weapon.flipX && direction.angle() >= -90 && direction.angle() <= 90) {
//         weapon.flipX = false;
//         weapon.anchor = k.vec2(-0.6, 0);
//         return;
//       }
//       weapon.angle = !weapon.flipX ? direction.angle() : direction.angle() - 180;
//     });
  
  
//     k.onButtonDown((buttonKey) => {
//       if (player.isAttacking) return;
  
//       if (buttonKey === "up") {
//         if (player.looking === "down") {
//           readd(weapon);
//           return;
//         }
//         readd(player);
//         return;
//       }
  
//       if (buttonKey === "down") {
//         if (player.looking === "down") {
//           readd(weapon);
//           return;
//         }
//         readd(player);
//         return;
//       }
//     });
  
//     k.onButtonRelease(() => {
//       readd(weapon);
//     });
  
//     k.onClick(() => {
//       const screenPos = weapon.screenPos();
//       if (!screenPos || weapon.hidden) return;
//       const direction = k.mousePos().sub(screenPos);
//       let anchor = k.vec2(0, 0)
//       if (
//         !(direction.angle() >= -90 && direction.angle() <= 90)
//       ) {
//         anchor = k.vec2(weapon.anchor.x + 3, weapon.anchor.y + 0.4);
//       } else if (direction.angle() >= -90 && direction.angle() <= 90) {
//         anchor = k.vec2(weapon.anchor.x - 3, weapon.anchor.y + 0.4);
//       }
  
//       const bullet = k.add([
//         k.sprite("bullet", { anim: "bullet-blink" }),
//         k.scale(0.5),
//         k.pos(weapon.pos),
//         k.area({ collisionIgnore: ["player", "hero-weapon"] }),
//         k.anchor(anchor),
//         k.offscreen({
//           destroy: true,
//         }), // will destroy the bullet when it exits visible area of the screen
//         k.state("blink", ['blink', 'hit']),
//         k.rotate(weapon.angle),
//         k.move(k.mousePos().sub(screenPos).unit(), 50),
//         "bullet",
//       ]);
//       bullet.onStateEnter("hit", async () => {
//         bullet.collisionIgnore = ["*"]
//         playAnimIfNotPlaying(bullet, "bullet-burst");
//         await k.wait(0.5)
//         bullet.destroy();
//       });
//     });
//   };
  
  