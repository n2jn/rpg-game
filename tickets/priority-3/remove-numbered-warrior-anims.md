# CLEANUP: Remove numbered debug animations from warrior sprite definition

**File:** `src/kaplay.assets.ts:101-110`
**Type:** Cleanup

## Problem

The warrior sprite has both real named animations (`idle`, `walk`, `attack-start`, etc.) and generic numbered aliases (`anim1`–`anim9`) that duplicate the same frame ranges. The numbered ones are only used in the `level_0` dev scene and pollute the animation namespace.

```ts
"anim1": { from: 0, to: 11, loop: true, speed: 10 },  // same as "idle"
"anim2": { from: 13, to: 20, loop: true, speed: 10 },  // same as "walk"
// ...
```

## Fix

After cleaning up the dev scene (see `clean-dev-scene-names` ticket), remove `anim1`–`anim9` from the warrior sprite definition and update the `EnemyScene` to reference the real animation names.
