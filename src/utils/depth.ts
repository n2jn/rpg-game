import type { GameObj } from "kaplay";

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
