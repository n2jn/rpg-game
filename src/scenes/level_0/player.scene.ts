import { makePlayer, type PlayerGameObj } from "@/entities/player";
import type { kctx } from "@/kaplay.ctx";
import { playAnimIfNotPlaying } from "@/utils/animation";
import { focusOnEntity } from "@/utils/camera";
import type { GameObj, PosComp } from "kaplay";

export function PlayerScene(k: kctx, map: GameObj<PosComp>) {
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
        anim13: null
      };


    k.load(new Promise((resolve) => {
        entities.anim1 = map.add(makePlayer(k, k.vec2(100, 100)))
        entities.anim2 = map.add(makePlayer(k, k.vec2(120, 100)))
        entities.anim3 = map.add(makePlayer(k, k.vec2(140, 100)))
        entities.anim4 = map.add(makePlayer(k, k.vec2(100, 120)))
        entities.anim5 = map.add(makePlayer(k, k.vec2(120, 120)))
        entities.anim6 = map.add(makePlayer(k, k.vec2(140, 120)))
        entities.anim7 = map.add(makePlayer(k, k.vec2(100, 140)))
        entities.anim8 = map.add(makePlayer(k, k.vec2(120, 140)))
        entities.anim9 = map.add(makePlayer(k, k.vec2(140, 140)))
        entities.anim10 = map.add(makePlayer(k, k.vec2(100, 160)))
        entities.anim11 = map.add(makePlayer(k, k.vec2(120, 160)))
        entities.anim12 = map.add(makePlayer(k, k.vec2(140, 160)))
        entities.anim13 = map.add(makePlayer(k, k.vec2(80, 160)))

        resolve("ok");
    }))
    k.onUpdate(() => {
        const cameraZoomValue = 2;
        focusOnEntity(k, entities.anim1, cameraZoomValue)

        playAnimIfNotPlaying(entities.anim1!, "down-idle")
        playAnimIfNotPlaying(entities.anim2!, "down-walk")
        playAnimIfNotPlaying(entities.anim3!, "down-run")
        playAnimIfNotPlaying(entities.anim4!, "down-roll")
        playAnimIfNotPlaying(entities.anim5!, "right-idle")
        playAnimIfNotPlaying(entities.anim6!, "right-walk")
        playAnimIfNotPlaying(entities.anim7!, "right-run")
        playAnimIfNotPlaying(entities.anim8!, "right-roll")
        playAnimIfNotPlaying(entities.anim9!, "up-idle")
        playAnimIfNotPlaying(entities.anim10!, "up-walk")
        playAnimIfNotPlaying(entities.anim11!, "up-run")
        playAnimIfNotPlaying(entities.anim12!, "up-roll")
        playAnimIfNotPlaying(entities.anim13!, "death")
      });
}