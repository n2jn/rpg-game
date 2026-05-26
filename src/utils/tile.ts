import type { kctx } from "@/kaplay.ctx";
import type { Layer, Tileset } from "@/types";


export const getTileset = (tile: number, tilesets: Tileset[]) => {
  // Sort tilesets by firstgid to ensure correct order
  const sortedTilesets = [...tilesets].sort((a, b) => a.firstgid - b.firstgid);

  // Find the tileset where tile >= firstgid and tile < next tileset's firstgid
  for (let i = 0; i < sortedTilesets.length; i++) {
      const currentSet = sortedTilesets[i];
      const nextSet = sortedTilesets[i + 1];

      // If this is the last tileset or tile is before next tileset
      if (!nextSet || tile < nextSet.firstgid) {
          if (tile >= currentSet.firstgid) {
              return currentSet;
          }
      }
  }

  // Fallback to first tileset if nothing found
  return tilesets[0];
}

export const drawTiles = (
  k: kctx,
  layer: Layer,
  tileheight: number,
  tilewidth: number,
  tilesets: Tileset[],
) => {
  if (!layer.data) return;

  let nbOfDrawnTiles = 0;
  const tilePos = k.vec2(layer.offsetx ?? 0, layer.offsety ?? 0);

  for (const tile of layer.data) {
      const tileset = getTileset(tile, tilesets)
      if (nbOfDrawnTiles % layer.width === 0) {
          tilePos.x = layer.offsetx ?? 0;
          tilePos.y += tileheight;
      } else {
          tilePos.x += tilewidth;
      }
      nbOfDrawnTiles++;
      if (tile === 0) continue;

      const frame = tile - tileset.firstgid
      const sprite = tileset.source.split('.')[0]

      k.debug.log(sprite, frame, tilePos)

      k.drawSprite({
          sprite: sprite,
          frame,
          pos: tilePos,
      });
  }
};
  
  
  /**
   * Checks if the given layer is a spawnpoints layer.
   */
  export function isSpawnpointsLayer(layer: Layer): boolean {
    return layer.name === 'Spawnpoints';
  }
  
  /**
   * Checks if the given layer is a boundaries layer.
   */
  export function isBoundariesLayer(layer: Layer): boolean {
    return layer.name === 'Boundaries';
  }

  export function isDoorHitbox(layer: Layer): boolean {
    return layer.name === 'Door Hitbox';
  }


  export function isHouseGroup(layer: Layer): boolean  {
    return layer.name === 'Houses';
  }

  /**
   * Checks if the given layer is a tile layer.
   */
  export function isTileLayer(layer: Layer): boolean {
    return layer.type === 'tilelayer';
  }
  
  export function isVegetationLayer(layer: Layer): boolean {
    return layer.name.includes('Veg');
  }
  
  export function isBuildingLayer(layer: Layer): boolean {
    return layer.name.includes('Building');
  }

  
  /**
   * Gets object positions by name from a layer (e.g., all "Crab" spawns).
   */
  export function getObjectsByName(layer: any, name: string) {
    return (layer.objects ?? []).filter((obj: any) => obj.name === name);
  }
  