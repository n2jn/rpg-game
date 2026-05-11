import type { Layer, MapData, Tileset } from "@/types";

/**
 * Extracts all layers from the provided map data.
 * @param map - The parsed JSON object representing the map.
 * @returns An array of Layer objects.
 */
export function extractLayers(map: MapData): Layer[] {
    return map.layers ?? [];
  }
  
  /**
   * Extracts all tilesets from the provided map data.
   * @param map - The parsed JSON object representing the map.
   * @returns An array of Tileset objects (embedded or external).
   */
  export function extractTilesets(map: MapData): Tileset[] {
    return map.tilesets ?? [];
  }
  
  /**
   * Checks if the tileset is an embedded one (has a 'name' property).
   * @param tileset - The tileset object to check.
   * @returns True if it has a 'name' property, false otherwise.
   */
  export function isEmbeddedTileset(tileset: Tileset): tileset is Extract<Tileset, { name: string }> {
    return 'name' in tileset;
  }
  
  /**
   * Returns the firstgid of a tileset, optionally filtered by name (for embedded only).
   * @param tilesets - Array of tilesets from the map.
   * @param name - (Optional) Name of the embedded tileset to find.
   * @returns The firstgid or undefined if not found.
   */
  export function getFirstGrid(tilesets: Tileset[], name?: string): number | undefined {
    for (const tileset of tilesets) {
      if (name) {
        if ('name' in tileset && tileset.name === name) {
          return tileset.firstgid;
        }
      } else {
        return tileset.firstgid;
      }
    }
    return undefined;
  }
  
  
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
  