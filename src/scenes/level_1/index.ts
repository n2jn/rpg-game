import type { kctx } from "@/kaplay.ctx";
import { FightScene } from "./fight.scene";

export default function World(k: kctx) {

    return async () => {
        const map = k.add([k.pos(0)]);

        FightScene(k, map)
    }
};