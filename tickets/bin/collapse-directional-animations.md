# REFACTOR: Collapse 4 near-identical directional animation functions into one

**File:** `src/entities/player/player.animations.ts:49-89`
**Type:** Duplication

## Problem

`playLeftAnimation`, `playRightAnimation`, `playUpAnimation`, `playDownAnimation` are near-identical.
Each sets `player.direction`, selects run vs walk anim, optionally flips, plays anim, and moves.

## Fix

```ts
type Direction = "left" | "right" | "up" | "down";

export const playDirectionalAnimation = (k: kctx, player: PlayerGameObj, dir: Direction) => {
    player.direction = dir;
    const anim = player.isRunning ? `${dir}-run` : `${dir}-walk`;

    if (dir === "left") flipPlayer(k, player, "left");
    if (dir === "right") flipPlayer(k, player, "right");

    playAnimIfNotPlaying(player, anim);
    player.move(getPlayerMove(k, player));
};
```

Update callers in `player.state.ts` to call `playDirectionalAnimation(k, player, "left")` etc.
Delete the 4 individual functions.
