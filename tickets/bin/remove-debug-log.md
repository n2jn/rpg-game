# CLEANUP: Remove debug log left in enemy collision handler

**File:** `src/entities/enemy/enemy.controls.ts:25`
**Type:** Cleanup

## Problem

`k.debug.log('collided')` was left in the `swordHitbox` collision handler. It logs to the KaPlay debug overlay on every sword hit in production.

## Fix

Delete line 25:
```ts
k.debug.log('collided')
```
