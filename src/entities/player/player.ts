import {
    type AnchorComp,
    type AreaComp,
    type BodyComp,
    type GameObj,
    type HealthComp,
    type OpacityComp,
    type PosComp,
    type SpriteComp,
    type StateComp,
    type Vec2,
    type ZComp,
  } from "kaplay";
  import { type kctx } from "@/kaplay.ctx";
  
  export type PlayerGameObj = GameObj<
    | SpriteComp
    | AnchorComp
    | StateComp<string>
    | AreaComp
    | BodyComp
    | PosComp
    | OpacityComp
    | HealthComp
    | ZComp
    | {
        speed: number;
        attackPower: number;
        direction: string;
        looking: string;
        weapons: string[]
        isAttacking: boolean;
        isRolling: boolean;
        isDying: boolean
        isRunning: boolean
      }
  > | null;
  
  const directionalState = ["left", "right", "up", "down"];
  
  export const makePlayer = (k: kctx, pos: Vec2) => {
    return [
      k.sprite("hero", { anim: 'down-idle' }),
      k.pos(pos),
      k.z(pos.y),
      k.anchor(k.vec2(-0.39, 0.05)),
      k.area({
        shape: new k.Polygon([
          k.vec2(-2.5, -5),
          k.vec2(2.5, -5),
          k.vec2(2.5, 5),
          k.vec2(-2.5, 5),
        ]),
      }),
      k.body(),
      k.state("idle", ["die", "roll", "run", ...directionalState]),
      k.opacity(),
      {
        speed: 50,
        attackPower: 50,
        direction: "down",
        looking: "down",
        weapons: [],
        isAttacking: false,
        isRolling: false,
        isDying: false,
        isRunning: false
      },
      k.health(100),
      "player",
    ];
  };
  

    
  export const makePlayerWithSword = (k: kctx, pos: Vec2) => {
    return [
      k.sprite("hero-with-sword", { anim: 'down-idle' }),
      k.pos(pos),
      k.z(pos.y),
      k.anchor(k.vec2(-0.39, 0.05)),
      k.area({
        shape: new k.Polygon([
          k.vec2(-2.5, -5),
          k.vec2(2.5, -5),
          k.vec2(2.5, 5),
          k.vec2(-2.5, 5),
        ]),
      }),
      k.body(),
      k.state("idle", ["die", "roll", "attack", "run", ...directionalState]),
      k.opacity(),
      {
        speed: 50,
        attackPower: 50,
        direction: "down",
        looking: "down",
        weapons: ["sword"],
        isAttacking: false,
        isRolling: false,
        isDying: false,
        isRunning: false
      },
      k.health(100),
      "player",
    ];
  };
  
