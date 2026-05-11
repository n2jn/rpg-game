import { playAnimIfNotPlaying } from "@/utils/animation";
import type { GameObj } from "kaplay";
import type { EnemyGameObj } from "./enemy";
import type { kctx } from "@/kaplay.ctx";

export const flipEnemy = (k: kctx, player: GameObj<EnemyGameObj>, direction?: 'left' | 'right') => {
    const flipX = direction === 'right'

    if (flipX) {
      player.flipX = false;
      player.anchor = k.vec2(0.02, 0.25);
      return;
    }
    player.flipX = true
    player.anchor = k.vec2(-0.02, 0.25);
  }


export const playIdleAnimation = (k: kctx, enemy: GameObj<EnemyGameObj>) => {
    const anim = `idle`;

    playAnimIfNotPlaying(enemy, anim); 
}

export const playWalkAnimation = (k: kctx, enemy: GameObj<EnemyGameObj>, direction: 'left' | 'right') => {
    enemy.direction = direction;

    const anim = "walk"
    flipEnemy(k, enemy, direction)
    playAnimIfNotPlaying(enemy, anim);
} 
