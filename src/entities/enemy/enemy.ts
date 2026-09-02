import type { kctx } from "@/kaplay.ctx"
import type { AnchorComp, AreaComp, BodyComp, GameObj, HealthComp, OpacityComp, PosComp, SpriteComp, StateComp, Vec2, ZComp } from "kaplay"
import type { PlayerGameObj } from "../player";
import { playIdleAnimation, playWalkAnimation } from "./enemy.animations";
import { playAnimIfNotPlaying } from "@/utils/animation";

export type EnemyGameObj = GameObj<
  | SpriteComp
  | AnchorComp
  | StateComp<string>
  | AreaComp
  | BodyComp
  | PosComp
  | OpacityComp
  | HealthComp
  | ZComp
  | {
    speed: number;
    attackPower: number;
    direction: string;
    isAttacking: boolean;
    isDying: boolean
    chaseDistance: number
    attackDistance: number
    spin: (player: GameObj<PlayerGameObj>) => void
    slam: (player: GameObj<PlayerGameObj>) => void
    hunt: (player: GameObj<PlayerGameObj>) => void
    patrol: () => void
  }
> | null;

type EnemySelf = NonNullable<EnemyGameObj>;
type SlamDirection = "left" | "right";

const getEnemySlamHitBox = (k: kctx, enemy: EnemySelf) => {
  const posMap: Record<SlamDirection, Vec2[]> = {
    "left": [k.vec2(0), k.vec2(-50, 10), k.vec2(-5, 30)],
    "right": [k.vec2(0), k.vec2(50, 10), k.vec2(5, 30)],
  }

  return posMap[enemy.direction as SlamDirection]
}

export const makeEnemy = (k: kctx, pos: Vec2) => {
  let patrolDir = k.vec2(Math.random() * 2 - 1, Math.random() * 2 - 1).unit();
  let lastPatrolChange = 0;
  let isIdle = false;
  let idleUntil = 0;
  return [
    k.sprite('warrior', { anim: 'idle' }),
    k.pos(pos.x, pos.y),
    k.anchor(k.vec2(0.02, 0.25)),
    k.z(pos.y),
    k.opacity(),
    k.area({
      shape: new k.Polygon([
        k.vec2(-2.5, -5),
        k.vec2(2.5, -5),
        k.vec2(2.5, 5),
        k.vec2(-2.5, 5),
      ]),
    }),
    k.body(),
    k.state("patrol", ["patrol", "hunt", "attack", "cooldown"]),
    k.health(100),
    "enemy",
    {
      speed: 50,
      attackPower: 20,
      direction: "down",
      isAttacking: false,
      isDying: false,
      chaseDistance: 80,
      attackDistance: 25,
      spin(this: EnemySelf) {
        if (this.isAttacking) return;
        this.isAttacking = true

        playAnimIfNotPlaying(this, 'spin-start', () => {
          const hitbox = this.add([
            k.anchor('center'),
            k.area({ shape: new k.Polygon([
              k.vec2(30, 8),
              k.vec2(0, 14),
              k.vec2(-30, 8),
              k.vec2(-30, -8),
              k.vec2(0, -16),
              k.vec2(30, -8)
            ]), isSensor: true }),
            {
              attackPower: this.attackPower
            },
            "enemyHitbox",
          ]);
          k.wait(0.75, () => hitbox.destroy())

          playAnimIfNotPlaying(this, 'spin', () => {
            const vfx = this.add([
              k.sprite('warrior-spin-vfx'),
              k.anchor('center'),
            ])
            vfx.flipX = this.flipX
            playAnimIfNotPlaying(vfx, 'start', () => {
              vfx.destroy()
            })
            playAnimIfNotPlaying(this, 'spin-end', () => {
              this.isAttacking = false
            })
          })
        })
      },
      slam(this: EnemySelf) {
        if (this.isAttacking) return;
        this.isAttacking = true
        playAnimIfNotPlaying(this, 'attack-start', () => {
          playAnimIfNotPlaying(this, "attack-charge", () => {
            const vfx = this.add([
              k.sprite('warrior-slam-vfx'),
              k.anchor('center'),
            ])
            vfx.flipX = this.flipX

            const hitboxShape = getEnemySlamHitBox(k, this)

            const hitbox = this.add([
              k.area({ shape: new k.Polygon(hitboxShape), isSensor: true }),
              "enemyHitbox",
            ]);
            k.wait(0.75, () => hitbox.destroy())
            playAnimIfNotPlaying(vfx, 'start', () => {
              vfx.destroy()
            })
            playAnimIfNotPlaying(this, 'attack', () => {
              this.isAttacking = false
            })
          })
        })
      },
      hunt(this: EnemySelf, player: GameObj<PlayerGameObj>) {
        this.isAttacking = false
        const dir = player.pos.sub(this.pos).unit();

        playWalkAnimation(k, this, dir.x < 0 ? "left" : "right")
        this.move(dir.x * this.speed * 1.2, dir.y * this.speed * 1.2);
      },
      patrol(this: EnemySelf) {
        this.isAttacking = false
        const now = k.time();

        if (isIdle) {
          if (now < idleUntil) return;
          isIdle = false;
          patrolDir = k.vec2(Math.random() * 2 - 1, Math.random() * 2 - 1).unit();
          lastPatrolChange = now;
        }

        if (now - lastPatrolChange > 3) {
          isIdle = true;
          idleUntil = now + 2;
          playIdleAnimation(k, this)
          return;
        }
        playWalkAnimation(k, this, patrolDir.x < 0 ? "left" : "right")
        this.move(patrolDir.x * this.speed, patrolDir.y * this.speed);
      }
    },
  ]
}
