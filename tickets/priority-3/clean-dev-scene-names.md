# CLEANUP: Replace numbered entity variables in dev scenes with arrays

**Files:** `src/scenes/level_0/player.scene.ts` / `src/scenes/level_0/enemy.scene.ts`
**Type:** Cleanup

## Problem

Both dev scenes declare `anim1` through `anim13` as individual typed properties, then assign them one by one. This makes adding or removing an entity require touching 3 separate places.

```ts
const entities = { anim1: null, anim2: null, ... anim13: null }
entities.anim1 = map.add(makePlayer(...))
playAnimIfNotPlaying(entities.anim1, "down-idle")
```

## Fix

Use a typed array with descriptive tuples:

```ts
const previews: Array<{ entity: GameObj<PlayerGameObj>; anim: string }> = [
    { entity: map.add(makePlayer(k, k.vec2(100, 100))), anim: "down-idle" },
    { entity: map.add(makePlayer(k, k.vec2(120, 100))), anim: "down-walk" },
    // ...
];

k.onUpdate(() => {
    for (const { entity, anim } of previews) {
        playAnimIfNotPlaying(entity, anim);
    }
});
```
