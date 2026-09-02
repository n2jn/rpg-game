# REFACTOR: Extract repeated villager sprite loading into a helper

**File:** `src/kaplay.assets.ts:161-200`
**Type:** Duplication

## Problem

5 villager sprites are loaded with the exact same `sliceX: 8, sliceY: 2` and identical `idle`/`walk` animation definitions, just with different names and paths.

## Fix

```ts
const loadVillagerSprite = (k: kctx, name: string, path: string) => {
    k.loadSprite(name, path, {
        sliceX: 8,
        sliceY: 2,
        anims: {
            idle: { from: 0, to: 7, loop: true, speed: 10 },
            walk: { from: 8, to: 14, speed: 10 },
        },
    });
};

// Usage
loadVillagerSprite(k, "axe-man", "./sprites/villagers/axe-man-tileset.png");
loadVillagerSprite(k, "book-man", "./sprites/villagers/book-man-tileset.png");
loadVillagerSprite(k, "fruitbasket-man", "./sprites/villagers/fruitbasket-man-tileset.png");
loadVillagerSprite(k, "headphone-man", "./sprites/villagers/headphone-man-tileset.png");
```

Note: `leader-man` differs (`sliceX: 24`, `idle: {from: 0, to: 23}`), keep it separate.
