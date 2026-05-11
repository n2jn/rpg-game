import type { kctx } from "@/kaplay.ctx";
import type { PlayerGameObj } from "./player";
import { playAttackAnimation, playDownAnimation, playIdleAnimation, playLeftAnimation, playRightAnimation, playRollAnimation, playUpAnimation } from "./player.animations";
import { areAnyOfTheseKeysPressed } from "@/utils/input";
import { playAnimIfNotPlaying } from "@/utils/animation";
import type { GameObj } from "kaplay";
import type { EnemyGameObj } from "../enemy";

export const setPlayerState = (k: kctx, player: PlayerGameObj, enemy?: GameObj<EnemyGameObj>) => {
    if (!player) return;


    const hit = player.onCollide('enemyHitbox', async () => {
        if (player.hp <= 0) {
            return;
        }

      
        const directionFromPlayer = player.pos.sub(enemy.pos).unit();
        const impulseForce = 100;

        player.applyImpulse(directionFromPlayer.scale(impulseForce))
        k.wait(0.2, () => player.applyImpulse(directionFromPlayer.scale(-impulseForce)))
        player.hp -= enemy.attackPower
    })

    const idle = player.onStateEnter("idle", async () => {
        playIdleAnimation(k, player)
    })

    const left = player.onStateEnter("left", async () => {
        if (areAnyOfTheseKeysPressed(k, ["down", "up"])) {
            const directionVector = k.vec2(0, 0)
            directionVector.x = -1
            const unitVector = directionVector.unit();
            player.move(unitVector.scale(player.speed))
            return;
        }

        playLeftAnimation(k, player)
    })

    const right = player.onStateEnter("right", async () => {
        if (areAnyOfTheseKeysPressed(k, ["down", "up"])) {
            const directionVector = k.vec2(0, 0)
            directionVector.x = 1
            const unitVector = directionVector.unit();
            player.move(unitVector.scale(player.speed))
            return;
        }

        playRightAnimation(k, player)
    })

    const up = player.onStateEnter("up", async () => {
        playUpAnimation(k, player)
    })

    const down = player.onStateEnter("down", async () => {
        playDownAnimation(k, player)
    })

    const run = player.onStateEnter("run", async () => {
        player.isRunning = !player.isRunning
        k.debug.log(player.isRunning)
    })

    const roll = player.onStateEnter("roll", async () => {
        playRollAnimation(k, player)
    })

    const attack = player.onStateEnter("attack", async () => {
        playAttackAnimation(k, player)
    })

    const die = player.onDeath(async () => {
        player.isDying = true;
        player.stop();
        player.collisionIgnore = ["*"]
        idle.cancel();
        left.cancel();
        right.cancel();
        up.cancel();
        down.cancel();
        run.cancel()
        roll.cancel()
        hit.cancel()
        playAnimIfNotPlaying(player, `death`, () => k.destroy(player));
    })

    k.onSceneLeave(() => {
        idle.cancel();
        left.cancel();
        right.cancel();
        up.cancel();
        down.cancel();
        die.cancel();
        run.cancel();
        attack.cancel()
        roll.cancel()
        hit.cancel()
    });
}