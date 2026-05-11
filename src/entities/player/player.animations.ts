import type { kctx } from "@/kaplay.ctx";
import type { PlayerGameObj } from "./player";
import { playAnimIfNotPlaying } from "@/utils/animation";

const flipPlayer = (k: kctx, player: PlayerGameObj, direction?: 'left' | 'right') => {
    const flipX = direction === 'right'

    if (flipX) {
      player.flipX = false;
      player.anchor = k.vec2(-0.39, 0.05);
      return;
    }
    player.flipX = true
    player.anchor = k.vec2(0.39, 0.05);
  }

const getPlayerMove = (k: kctx, player: PlayerGameObj) => {
    const speed = player.isRunning ? player.speed * 1.5 : player.speed
    const posMap = {
        ["left"]: k.vec2(-speed, 0),
        ["right"]: k.vec2(speed, 0),
        ["up"]: k.vec2(0, -speed),
        ["down"]: k.vec2(0, speed)
    }

    return posMap[player.direction]
}

const getPlayerSwordHitBox = (k: kctx, player: PlayerGameObj) => {
    const playerPos = player.worldPos;

    const posMap = {
        ["left"]: k.vec2(playerPos.x - 30, playerPos.y - 5),
        ["right"]: k.vec2(playerPos.x + 15, playerPos.y - 5),
        ["up"]: k.vec2(playerPos.x - 7, playerPos.y - 25),
        ["down"]: k.vec2(playerPos.x - 7, playerPos.y + 15)
    }

    return posMap[player.direction]
}

export const playIdleAnimation = (k: kctx, player: PlayerGameObj) => {
    const anim = `${player.direction}-idle`;

    playAnimIfNotPlaying(player, anim);    
}


export const playLeftAnimation = (k: kctx, player: PlayerGameObj) => {
    player.direction = "left";

    const anim = player.isRunning ? "left-run" : "left-walk"
    flipPlayer(k, player, "left")
    playAnimIfNotPlaying(player, anim);
    
    const newPos = getPlayerMove(k, player)
    player.move(newPos);
} 

export const playRightAnimation = (k: kctx, player: PlayerGameObj) => {
    player.direction = "right";

    const anim = player.isRunning ? "right-run" : "right-walk"
    flipPlayer(k, player, "right")
    playAnimIfNotPlaying(player, anim);

    const newPos = getPlayerMove(k, player)
    player.move(newPos);
} 

export const playUpAnimation = (k: kctx, player: PlayerGameObj) => {
    player.direction = "up";

    const anim = player.isRunning ? "up-run" : "up-walk"
    playAnimIfNotPlaying(player, anim);

    const newPos = getPlayerMove(k, player)
    player.move(newPos);
} 


export const playDownAnimation = (k: kctx, player: PlayerGameObj) => {
    player.direction = "down";
    const anim = player.isRunning ? "down-run" : "down-walk"
    playAnimIfNotPlaying(player, anim);

    const newPos = getPlayerMove(k, player)
    player.move(newPos);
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
    const attackId =  player.isAttacking ? "swordHitbox-2" : "swordHitbox-1"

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
