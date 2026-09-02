# REFACTOR: Merge flipPlayer and flipEnemy into a shared utility

**Files:** `src/entities/player/player.animations.ts:5-15` / `src/entities/enemy/enemy.animations.ts:6-16`
**Type:** Duplication

## Problem

`flipPlayer` and `flipEnemy` are structurally identical. Both flip an entity's `flipX` and set its `anchor` based on direction. Only the anchor values differ.

## Fix

Add to `src/utils/animation.ts`:

```ts
export const flipEntity = (
    k: kctx,
    entity: GameObj<SpriteComp & AnchorComp>,
    direction: "left" | "right",
    anchorRight: Vec2,
    anchorLeft: Vec2
) => {
    entity.flipX = direction !== "right";
    entity.anchor = direction === "right" ? anchorRight : anchorLeft;
};
```

Then replace both `flipPlayer` and `flipEnemy` with calls to `flipEntity`, passing their specific anchor values:

```ts
// player: anchorRight = vec2(-0.39, 0.05), anchorLeft = vec2(0.39, 0.05)
// enemy:  anchorRight = vec2(0.02, 0.25),  anchorLeft = vec2(-0.02, 0.25)
```
