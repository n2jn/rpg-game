import { makeEnemy, type EnemyGameObj } from "@/entities/enemy/enemy";
import { setEnemyControls } from "@/entities/enemy/enemy.controls";
import { makePlayerWithSword, type PlayerGameObj } from "@/entities/player/player";
import {  setPlayerBindings } from "@/entities/player/player.bindings";
import { setPlayerState } from "@/entities/player/player.state";
import type { kctx } from "@/kaplay.ctx";
import { focusOnEntity } from "@/utils/camera";
import type { GameObj, PosComp } from "kaplay";

export function FightScene(k: kctx, map: GameObj<PosComp>) {
    const entities: {
        player: GameObj<PlayerGameObj> | null;
        enemy: GameObj<EnemyGameObj> | null;

      } = {
        player: null,
        enemy: null,
      };

      k.load(new Promise((resolve) => {
        entities.player = map.add(makePlayerWithSword(k, k.vec2(100, 100)))
        entities.enemy = map.add(makeEnemy(k, k.vec2(50, 100)))
        
        setPlayerState(k, entities.player, entities.enemy)
        setPlayerBindings(k, entities.player)

        setEnemyControls(k, entities.enemy, entities.player)

       
        resolve("ok"); 
    }))

    k.onUpdate(() => {
      
      focusOnEntity(k, entities.player, 3)

    })
}