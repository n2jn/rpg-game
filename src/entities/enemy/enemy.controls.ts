import type { kctx } from "@/kaplay.ctx";
import type { EnemyGameObj } from "./enemy";
import { type GameObj } from "kaplay";
import type { PlayerGameObj } from "../player";
import { playAnimIfNotPlaying } from "@/utils/animation";

export const setEnemyControls = (k: kctx, enemy: GameObj<EnemyGameObj>, player: GameObj<PlayerGameObj>) => {
    const rs = new k.RuleSystem();

    rs.addRuleAssertingFact(() => true, "patrol");
    rs.addRuleAssertingFact(sys => sys.state.playerVisible && sys.state.playerClose, "attack");
    rs.addRuleAssertingFact(sys => sys.state.health > 50, "attack_ok");
    rs.addRuleAssertingFact(sys => sys.state.playerWeak, "attack_ok");
    // Don't attack if we're sure to lose in a battle
    rs.addRuleRetractingFact(sys => sys.state.health < 10, "attack_ok");
    // // If we're ok to attack, cancel patrol
    // rs.addRuleRetractingFact(sys => !!sys.gradeForFact("attack_ok"), "patrol");
    rs.addRuleAssertingFact(sys => sys.state.playerVisible && !sys.state.playerClose, "hunt");
    rs.addRuleAssertingFact(sys => sys.state.health > 50, "hunt_ok");

    let lastAIUpdate = 0;

    const hit = enemy.onCollide("swordHitbox", async () => {

        k.debug.log('collided')
        if (enemy.hp <= 0) {
            return;
        }

      
        const directionFromPlayer = enemy.pos.sub(player.pos).unit();
        const impulseForce = 20;

        enemy.applyImpulse(directionFromPlayer.scale(impulseForce))
        k.wait(0.2, () => enemy.applyImpulse(directionFromPlayer.scale(-impulseForce)))
        enemy.hp -= player.attackPower
    });

    const impulseHit = enemy.onCollide("swordHitbox-2", () => {
        const directionFromPlayer = enemy.pos.sub(player.pos).unit();
        const impulseForce = 80;

        enemy.applyImpulse(directionFromPlayer.scale(impulseForce))
        k.wait(0.5, () => enemy.applyImpulse(directionFromPlayer.scale(-impulseForce)))
    })

    const die = enemy.onDeath(async () => {
        enemy.isDying = true;
        enemy.stop();
        enemy.collisionIgnore = ["*"]
        playAnimIfNotPlaying(enemy, `death`, () => k.destroy(enemy));
    })

    k.onUpdate(() => {
        if (k.time() - lastAIUpdate < 0.03 || enemy.isDying || enemy.isAttacking) return;
        lastAIUpdate = k.time();

        rs.reset();
        rs.state.health = enemy.hp;
        rs.state.playerClose = enemy.pos.dist(player.pos) < 20;
        rs.state.playerVisible = enemy.pos.dist(player.pos) < 100;
        rs.execute();

        const dir = player.pos.sub(enemy.pos).unit();

        if (rs.minimumGradeForFacts("attack", "attack_ok") > 0) {
            if (dir.y < 0) {
                enemy.spin(player)
                return;
            }
            enemy.slam(player)
            return;
        }
        if (rs.minimumGradeForFacts("attack", "attack_ok") > 0) {
            enemy.spin(player);
            return
        }
        if (rs.minimumGradeForFacts("hunt", "hunt_ok") > 0) {
            enemy.hunt(player);
            return
        }
        if (rs.gradeForFact("patrol") > 0) {
            enemy.patrol();
            return
        }
    })
    
    k.onSceneLeave(() => {
        hit.cancel();
        die.cancel();
        impulseHit.cancel()
    });
}