# BUG: fireBulletOnMousePress spawns a bullet every frame

**File:** `src/scenes/Town/town.scene.ts:44` / `src/entities/gun/gun.controls.ts:39`
**Type:** Bug

## Problem

`fireBulletOnMousePress` is called inside `k.onUpdate()` in TownScene, which runs every frame (~60fps).
This spawns hundreds of bullets per second instead of one per click.

## Fix

Move the call out of `onUpdate` and into a `k.onClick()` handler in `town.scene.ts`:

```ts
// Remove from onUpdate:
fireBulletOnMousePress(k, entities.guns[0])

// Add separately:
k.onClick(() => {
    fireBulletOnMousePress(k, entities.guns[0])
})
```

Also rename the function to `fireBullet` since the click-gating moves to the scene.
