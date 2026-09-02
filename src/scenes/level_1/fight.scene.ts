import { makeEnemy } from "@/entities/enemy/enemy";
import { setEnemyControls } from "@/entities/enemy/enemy.controls";
import { makePlayer } from "@/entities/player/player";
import { setPlayerBindings } from "@/entities/player/player.bindings";
import { setPlayerState } from "@/entities/player/player.state";
import type { kctx } from "@/kaplay.ctx";
import { focusOnEntity } from "@/utils/camera";
import type { GameObj, PosComp } from "kaplay";

export function FightScene(k: kctx, map: GameObj<PosComp>) {
    k.load(new Promise((resolve) => {
        const player = map.add(makePlayer(k, k.vec2(100, 100), true))
        const enemy = map.add(makeEnemy(k, k.vec2(50, 100)))

        setPlayerState(k, player as any)
        setPlayerBindings(k, player as any)
        setEnemyControls(k, enemy as any, player as any)

        k.onUpdate(() => {
            focusOnEntity(k, player as any, 3)
        })

        resolve("ok");
    }))
}
