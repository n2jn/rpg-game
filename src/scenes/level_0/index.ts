import type { kctx } from "@/kaplay.ctx";
import { PlayerScene } from "./player.scene";
import { EnemyScene } from "./enemy.scene";
import { PlayerWithSwordScene } from "./player-with-sword.scene";
import { focusOnMouse } from "@/utils/camera";

export default function World(k: kctx) {

    return async () => {
        const map = k.add([k.pos(0)]);
        PlayerScene(k, map)
        EnemyScene(k, map)
        PlayerWithSwordScene(k, map)
        k.onUpdate(() => focusOnMouse(k, 2))
    }
};