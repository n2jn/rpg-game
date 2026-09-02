# FEAT: Gun pickup and shooting — self-contained gun state

**Files:** `src/entities/gun/gun.state.ts`, `src/entities/gun/gun.controls.ts`, `src/scenes/Town/town.scene.ts`
**Type:** Feature

## Problem

- Gun pickup exists but `rotateGunOnMouseMove` and `fireBulletOnMousePress` are wired directly in `town.scene.ts`, so they only work in that one scene.
- The attach collision listener is never cancelled after pickup — the gun keeps re-triggering.
- The `attachGunToEntity` `onUpdate` is never cancelled on scene leave, leaking listeners.
- Gun should only attach to the player tag, not `'*'`.

## Fix

Move all gun behavior into `setGunState`:

1. Listen for `'player'` collision only.
2. On pickup: cancel the attach listener, set up `onUpdate` for rotation, set up `onMousePress("left")` for firing.
3. Cancel all listeners on `onSceneLeave`.
4. Remove rotate + fire calls from `town.scene.ts`.
