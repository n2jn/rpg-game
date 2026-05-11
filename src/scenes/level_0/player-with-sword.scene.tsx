import {  makePlayerWithSword, type PlayerGameObj } from "@/entities/player";
import type { kctx } from "@/kaplay.ctx";
import { playAnimIfNotPlaying } from "@/utils/animation";
import { focusOnEntity } from "@/utils/camera";
import type { GameObj, PosComp } from "kaplay";

export function PlayerWithSwordScene(k: kctx, map: GameObj<PosComp>) {
    const entities: {
        anim1: GameObj<PlayerGameObj> | null;
        anim2: GameObj<PlayerGameObj> | null;
        anim3: GameObj<PlayerGameObj> | null;
        anim4: GameObj<PlayerGameObj> | null;
        anim5: GameObj<PlayerGameObj> | null;
        anim6: GameObj<PlayerGameObj> | null;
        anim7: GameObj<PlayerGameObj> | null;
        anim8: GameObj<PlayerGameObj> | null;
        anim9: GameObj<PlayerGameObj> | null;
        anim10: GameObj<PlayerGameObj> | null;
        anim11: GameObj<PlayerGameObj> | null;
        anim12: GameObj<PlayerGameObj> | null;
        anim13: GameObj<PlayerGameObj> | null;
        anim14: GameObj<PlayerGameObj> | null;
        anim15: GameObj<PlayerGameObj> | null;
        anim16: GameObj<PlayerGameObj> | null;
        anim17: GameObj<PlayerGameObj> | null;
        anim18: GameObj<PlayerGameObj> | null;
        anim19: GameObj<PlayerGameObj> | null;
        anim20: GameObj<PlayerGameObj> | null;
        anim21: GameObj<PlayerGameObj> | null;
        anim22: GameObj<PlayerGameObj> | null;
        anim23: GameObj<PlayerGameObj> | null;
        anim24: GameObj<PlayerGameObj> | null;
        anim25: GameObj<PlayerGameObj> | null;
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
        anim10: null,
        anim11: null,
        anim12: null,
        anim13: null,
        anim14: null,
        anim15: null,
        anim16: null,
        anim17: null,
        anim18: null,
        anim19: null,
        anim20: null,
        anim21: null,
        anim22: null,
        anim23: null,
        anim24: null,
        anim25: null,
      };


    k.load(new Promise((resolve) => {
        entities.anim1 = map.add(makePlayerWithSword(k, k.vec2(100, 200)))
        entities.anim2 = map.add(makePlayerWithSword(k, k.vec2(140, 200)))
        entities.anim3 = map.add(makePlayerWithSword(k, k.vec2(180, 200)))
        entities.anim4 = map.add(makePlayerWithSword(k, k.vec2(220, 200)))
        entities.anim5 = map.add(makePlayerWithSword(k, k.vec2(260, 200)))
        entities.anim6 = map.add(makePlayerWithSword(k, k.vec2(300, 200)))
       
        
        entities.anim7 = map.add(makePlayerWithSword(k, k.vec2(100, 240)))
        entities.anim8 = map.add(makePlayerWithSword(k, k.vec2(140, 240)))
        entities.anim9 = map.add(makePlayerWithSword(k, k.vec2(180, 240)))
        entities.anim10 = map.add(makePlayerWithSword(k, k.vec2(220, 240)))
        entities.anim11 = map.add(makePlayerWithSword(k, k.vec2(260, 240)))
        entities.anim12 = map.add(makePlayerWithSword(k, k.vec2(300, 240)))
        
        entities.anim13 = map.add(makePlayerWithSword(k, k.vec2(100, 280)))
        entities.anim14 = map.add(makePlayerWithSword(k, k.vec2(140, 280)))
        entities.anim15 = map.add(makePlayerWithSword(k, k.vec2(180, 280)))
        entities.anim16 = map.add(makePlayerWithSword(k, k.vec2(220, 280)))
        entities.anim17 = map.add(makePlayerWithSword(k, k.vec2(260, 280)))
        entities.anim18 = map.add(makePlayerWithSword(k, k.vec2(300, 280)))
        
        entities.anim19 = map.add(makePlayerWithSword(k, k.vec2(100, 320)))
        entities.anim20 = map.add(makePlayerWithSword(k, k.vec2(140, 320)))
        entities.anim21 = map.add(makePlayerWithSword(k, k.vec2(180, 320)))
        entities.anim22 = map.add(makePlayerWithSword(k, k.vec2(220, 320)))
        entities.anim23 = map.add(makePlayerWithSword(k, k.vec2(260, 320)))
        entities.anim24 = map.add(makePlayerWithSword(k, k.vec2(300, 320)))

        // flipPlayer(k, entities.anim19)
        // flipPlayer(k, entities.anim20)
        // flipPlayer(k, entities.anim21)
        // flipPlayer(k, entities.anim22)
        // flipPlayer(k, entities.anim23)
        // flipPlayer(k, entities.anim24)

        entities.anim25 = map.add(makePlayerWithSword(k, k.vec2(140, 350)))

        resolve("ok");
    }))
    k.onUpdate(() => {
        const cameraZoomValue = 2;
        focusOnEntity(k, entities.anim3, cameraZoomValue)
          
        playAnimIfNotPlaying(entities.anim1, "down-idle")
        playAnimIfNotPlaying(entities.anim2, "down-walk")
        playAnimIfNotPlaying(entities.anim3, "down-run")
        playAnimIfNotPlaying(entities.anim4, "down-roll")
        playAnimIfNotPlaying(entities.anim5, "down-attack-1")
        playAnimIfNotPlaying(entities.anim6, "down-attack-2")
        
        playAnimIfNotPlaying(entities.anim7, "right-idle")
        playAnimIfNotPlaying(entities.anim8, "right-walk")
        playAnimIfNotPlaying(entities.anim9, "right-run")
        playAnimIfNotPlaying(entities.anim10, "right-roll")
        playAnimIfNotPlaying(entities.anim11, "right-attack-1")
        playAnimIfNotPlaying(entities.anim12, "right-attack-2")

        playAnimIfNotPlaying(entities.anim13, "up-idle")
        playAnimIfNotPlaying(entities.anim14, "up-walk")
        playAnimIfNotPlaying(entities.anim15, "up-run")
        playAnimIfNotPlaying(entities.anim16, "up-roll")
        playAnimIfNotPlaying(entities.anim17, "up-attack-1")
        playAnimIfNotPlaying(entities.anim18, "up-attack-2")

        playAnimIfNotPlaying(entities.anim19, "left-idle")
        playAnimIfNotPlaying(entities.anim20, "left-walk")
        playAnimIfNotPlaying(entities.anim21, "left-run")
        playAnimIfNotPlaying(entities.anim22, "left-roll")
        playAnimIfNotPlaying(entities.anim23, "left-attack-1")
        playAnimIfNotPlaying(entities.anim24, "left-attack-2")

        playAnimIfNotPlaying(entities.anim25, "death")

    });
}