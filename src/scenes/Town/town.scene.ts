
import type { kctx } from "@/kaplay.ctx";
import { focusOnEntity } from "@/utils/camera";
import type { GameObj, PosComp } from "kaplay";


export function TownScene(k: kctx, map: GameObj<PosComp>, entities: any) {


    k.load(new Promise((resolve) => {
    
        resolve("ok"); 
    }))

    k.onUpdate(() => {
        focusOnEntity(k, entities.player, 2)

    })
}