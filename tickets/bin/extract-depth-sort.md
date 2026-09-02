# REFACTOR: Extract duplicated z-depth sorting loop into a shared utility

**Files:** `src/scenes/Camp/camp.scene.ts:18-38` / `src/scenes/Town/town.scene.ts:21-41`
**Type:** Duplication

## Problem

The z-depth sorting logic (player Y vs object Y, with a cache Map) is copy-pasted verbatim in both `CampScene` and `TownScene`.

## Fix

Add to `src/utils/` (e.g. `depth.ts`):

```ts
export const updateDepthSort = (
    objects: GameObj[],
    playerY: number,
    cache: Map<GameObj, number>
) => {
    for (const group of objects) {
        if (!group.children || group.children.length === 0) continue;

        const groupBottomY = group.children[0].pos.y;
        const newZ = playerY < groupBottomY ? playerY + 1 : groupBottomY;

        if (cache.get(group) !== newZ) {
            group.z = newZ;
            for (const child of group.children) child.z = newZ;
            cache.set(group, newZ);
        }
    }
};
```

Replace the duplicated blocks in both scenes with a single call:

```ts
updateDepthSort(entities.objects, entities.player.pos.y, previousZStates)
```
