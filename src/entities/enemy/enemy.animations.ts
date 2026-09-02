import { flipEntity, playAnimIfNotPlaying } from "@/utils/animation";
import type { GameObj } from "kaplay";
import type { EnemyGameObj } from "./enemy";
import type { kctx } from "@/kaplay.ctx";

export const flipEnemy = (k: kctx, enemy: GameObj<EnemyGameObj>, direction: 'left' | 'right') => {
    flipEntity(enemy, direction, k.vec2(0.02, 0.25), k.vec2(-0.02, 0.25));
}

export const playIdleAnimation = (_k: kctx, enemy: GameObj<EnemyGameObj>) => {
    playAnimIfNotPlaying(enemy, 'idle');
}

export const playWalkAnimation = (k: kctx, enemy: GameObj<EnemyGameObj>, direction: 'left' | 'right') => {
    enemy.direction = direction;
    flipEnemy(k, enemy, direction)
    playAnimIfNotPlaying(enemy, 'walk');
}
