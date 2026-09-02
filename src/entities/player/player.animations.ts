import type { kctx } from "@/kaplay.ctx";
import type { PlayerGameObj } from "./player";
import { flipEntity, playAnimIfNotPlaying } from "@/utils/animation";

type Direction = "left" | "right" | "up" | "down";

const flipPlayer = (k: kctx, player: PlayerGameObj, direction: "left" | "right") => {
    flipEntity(player, direction, k.vec2(-0.39, 0.05), k.vec2(0.39, 0.05));
}

const getPlayerMove = (k: kctx, player: PlayerGameObj) => {
    const speed = player.isRunning ? player.speed * 1.5 : player.speed
    const posMap = {
        ["left"]: k.vec2(-speed, 0),
        ["right"]: k.vec2(speed, 0),
        ["up"]: k.vec2(0, -speed),
        ["down"]: k.vec2(0, speed)
    }

    return posMap[player.direction as Direction]
}

const getPlayerSwordHitBox = (k: kctx, player: PlayerGameObj) => {
    const playerPos = player.worldPos;

    const posMap = {
        ["left"]: k.vec2(playerPos.x - 30, playerPos.y - 5),
        ["right"]: k.vec2(playerPos.x + 15, playerPos.y - 5),
        ["up"]: k.vec2(playerPos.x - 7, playerPos.y - 25),
        ["down"]: k.vec2(playerPos.x - 7, playerPos.y + 15)
    }

    return posMap[player.direction as Direction]
}

export const playIdleAnimation = (_k: kctx, player: PlayerGameObj) => {
    playAnimIfNotPlaying(player, `${player.direction}-idle`);
}

export const playDirectionalAnimation = (k: kctx, player: PlayerGameObj, dir: Direction) => {
    player.direction = dir;
    const anim = player.isRunning ? `${dir}-run` : `${dir}-walk`;

    if (dir === "left" || dir === "right") flipPlayer(k, player, dir);

    playAnimIfNotPlaying(player, anim);
    player.move(getPlayerMove(k, player));
}

export const playRollAnimation = (k: kctx, player: PlayerGameObj) => {
    const animRoll = `${player.direction}-roll`;
    const animIdle = `${player.direction}-idle`;

    player.isRolling = true

    const update = k.onUpdate(() => {
        const newPos = getPlayerMove(k, player)
        player.move(newPos);
    })

    playAnimIfNotPlaying(player, animRoll, () => {
        update.cancel()
        player.isRolling = false;
        playAnimIfNotPlaying(player, animIdle)
    });
}

export const playAttackAnimation = (k: kctx, player: PlayerGameObj) => {
    const animAttack = player.isAttacking ? `${player.direction}-attack-2` : `${player.direction}-attack-1`;
    const animIdle = `${player.direction}-idle`;
    const attackId = player.isAttacking ? "swordHitbox-2" : "swordHitbox-1"

    k.destroyAll("swordHitbox-2")
    k.destroyAll("swordHitbox-1")

    player.isAttacking = true

    const hitboxPos = getPlayerSwordHitBox(k, player)

    k.add([
        k.area({ shape: new k.Rect(k.vec2(0), 15, 10), isSensor: true }),
        k.pos(hitboxPos),
        "swordHitbox",
        attackId
    ]);

    playAnimIfNotPlaying(player, animAttack, () => {
        k.destroyAll("swordHitbox")
        player.isAttacking = false;
        playAnimIfNotPlaying(player, animIdle)
    });
}
