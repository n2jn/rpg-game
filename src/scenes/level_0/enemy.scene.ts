import { makeEnemy, type EnemyGameObj } from "@/entities/enemy/enemy";
import { flipEnemy } from "@/entities/enemy/enemy.animations";
import type { kctx } from "@/kaplay.ctx";
import { playAnimIfNotPlaying } from "@/utils/animation";
import type { GameObj, PosComp } from "kaplay";

export function EnemyScene(k: kctx, map: GameObj<PosComp>) {
    const entities: {
        anim1: GameObj<EnemyGameObj> | null;
        anim2: GameObj<EnemyGameObj> | null;
        anim3: GameObj<EnemyGameObj> | null;
        anim4: GameObj<EnemyGameObj> | null;
        anim5: GameObj<EnemyGameObj> | null;
        anim6: GameObj<EnemyGameObj> | null;
        anim7: GameObj<EnemyGameObj> | null;
        anim8: GameObj<EnemyGameObj> | null;
        anim9: GameObj<EnemyGameObj> | null;

      } = {
        anim1: null,
        anim2: null,
        anim3: null,
        anim4: null,
        anim5: null,
        anim6: null,
        anim7: null,
        anim8: null,
        anim9: null,
      };


      k.load(new Promise((resolve) => {
        entities.anim1 = map.add(makeEnemy(k, k.vec2(0, 0))) as any
        entities.anim2 = map.add(makeEnemy(k, k.vec2(50, 0))) as any
        entities.anim3 = map.add(makeEnemy(k, k.vec2(100, 0))) as any
        entities.anim4 = map.add(makeEnemy(k, k.vec2(150, 0))) as any
        entities.anim5 = map.add(makeEnemy(k, k.vec2(200, 0))) as any
        entities.anim6 = map.add(makeEnemy(k, k.vec2(250, 0))) as any
        entities.anim7 = map.add(makeEnemy(k, k.vec2(0, 50))) as any
        entities.anim8 = map.add(makeEnemy(k, k.vec2(50, 50))) as any
        entities.anim9 = map.add(makeEnemy(k, k.vec2(100, 50))) as any
        flipEnemy(k, entities.anim1!, "left")
        resolve("ok");
    }))

    k.onUpdate(() => {
        playAnimIfNotPlaying(entities.anim1!, "anim1")
        playAnimIfNotPlaying(entities.anim2!, "anim2")
        playAnimIfNotPlaying(entities.anim3!, "anim3")
        playAnimIfNotPlaying(entities.anim4!, "anim4")
        playAnimIfNotPlaying(entities.anim5!, "anim5")
        playAnimIfNotPlaying(entities.anim6!, "anim6")
        playAnimIfNotPlaying(entities.anim7!, "anim7")
        playAnimIfNotPlaying(entities.anim8!, "anim8")
        playAnimIfNotPlaying(entities.anim9!, "anim9")
      });
}