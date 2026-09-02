# REFACTOR: Merge makePlayer and makePlayerWithSword into one factory

**File:** `src/entities/player/player.ts:41-107`
**Type:** Duplication

## Problem

`makePlayer` and `makePlayerWithSword` are 90% identical. Differences are:
- sprite name (`hero` vs `hero-with-sword`)
- state list (sword variant adds `"attack"`)
- `weapons` initial value (`[]` vs `["sword"]`)

## Fix

```ts
export const makePlayer = (k: kctx, pos: Vec2, withSword = false) => {
  const sprite = withSword ? "hero-with-sword" : "hero";
  const states = withSword
    ? ["die", "roll", "attack", "run", ...directionalState]
    : ["die", "roll", "run", ...directionalState];

  return [
    k.sprite(sprite, { anim: "down-idle" }),
    k.pos(pos),
    k.z(pos.y),
    k.anchor(k.vec2(-0.39, 0.05)),
    k.area({ shape: new k.Polygon([...]) }),
    k.body(),
    k.state("idle", states),
    k.opacity(),
    {
      speed: 50,
      attackPower: 50,
      direction: "down",
      looking: "down",
      weapons: withSword ? ["sword"] : [],
      isAttacking: false,
      isRolling: false,
      isDying: false,
      isRunning: false,
    },
    k.health(100),
    "player",
  ];
};
```

Delete `makePlayerWithSword` and update all call sites.
