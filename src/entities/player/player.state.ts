import type { kctx } from "@/kaplay.ctx";
import type { PlayerGameObj } from "./player";
import { playAttackAnimation, playDirectionalAnimation, playIdleAnimation, playRollAnimation } from "./player.animations";
import { areAnyOfTheseKeysPressed } from "@/utils/input";
import { playAnimIfNotPlaying } from "@/utils/animation";
import type { GameObj } from "kaplay";

export const setPlayerState = (k: kctx, player: GameObj<PlayerGameObj>) => {
    if (!player) return;

    player.onUpdate(() => {
        player.z = player.pos.y;
    })

    const hit = player.onCollide('enemyHitbox', async (enemy) => {
        if (isNaN(player.hp) || player.hp <= 0) {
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
            player.move(k.vec2(-1, 0).unit().scale(player.speed))
            return;
        }
        playDirectionalAnimation(k, player, "left")
    })

    const right = player.onStateEnter("right", async () => {
        if (areAnyOfTheseKeysPressed(k, ["down", "up"])) {
            player.move(k.vec2(1, 0).unit().scale(player.speed))
            return;
        }
        playDirectionalAnimation(k, player, "right")
    })

    const up = player.onStateEnter("up", async () => {
        playDirectionalAnimation(k, player, "up")
    })

    const down = player.onStateEnter("down", async () => {
        playDirectionalAnimation(k, player, "down")
    })

    const run = player.onStateEnter("run", async () => {
        player.isRunning = !player.isRunning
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