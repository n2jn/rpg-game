import type { kctx } from "@/kaplay.ctx";
import type { PlayerGameObj } from "@/entities/player";

export const setPlayerBindings = (k: kctx, player: PlayerGameObj) => {

    k.onButtonPress((key) => {
        if (player.isRolling) return;

        if (["attack"].includes(key)) {
            player.enterState("attack")
            return;
        }

        if (player.isAttacking) return;

        if (["run"].includes(key)) {
            player.enterState("run")
            return;
        }

        if (["roll"].includes(key)) {
            player.enterState("roll")
            return;
        }
       
    })

    k.onButtonDown((key) => {
        if (player.isAttacking) return;
        if (player.isRolling) return;


        if (["left"].includes(key)) {
            player.enterState("left")
            return;
        }

        if (["right"].includes(key)) {
            player.enterState("right")
            return;
        }

        if (["up"].includes(key)) {
            player.enterState("up")
            return;
        }

        if (["down"].includes(key)) {
            player.enterState("down")
            return;
        }
    });

    k.onButtonRelease((key) => {
        if (player.isAttacking) return;
        if (player.isRolling) return;
        if (player.isDying) return;

        if (["run"].includes(key)) {
            player.enterState("run")
            return;
        }

        player.stop();
        player.play(`${player.direction}-idle`);
        player.looking = "down";
    });
}