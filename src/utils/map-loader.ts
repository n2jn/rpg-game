import type { AnchorComp, GameObj, PosComp, SpriteComp, ZComp } from "kaplay";
import type { Layer, MapData } from "../types/map.type";
import { drawTiles } from "../utils/tile";
import type { kctx } from "@/kaplay.ctx";
import type { PlayerGameObj } from "@/entities/player";
import type { EnemyGameObj } from "@/entities/enemy";
import type { VillagerGameObj } from "@/entities/villager/villager";

export type EntityFactory = (k: kctx, x: number, y: number) => any;

export interface MapInstance {
  root: GameObj<PosComp | ZComp>;
  entities: {
    player: GameObj<PlayerGameObj> | null;
    villagers: GameObj<VillagerGameObj>[];
    enemies: GameObj<EnemyGameObj>[];
    guns: GameObj[]
  };
  objects: GameObj<PosComp | SpriteComp | ZComp | AnchorComp>[];
}

async function fetchMapData(mapPath: string): Promise<MapData> {
  return await (await fetch(mapPath)).json();
}

function processGroundLayers(
  k: kctx,
  layers: Layer[],
  mapData: MapData,
  parent: GameObj
): void {
  const groundLayers = layers.filter(l => l.type === 'tilelayer');

  if (groundLayers.length === 0) return;

  const canvas = k.makeCanvas(k.width(), k.height());
  canvas.draw(() => {
    groundLayers.forEach(layer => {
      drawTiles(k, layer, mapData.tileheight, mapData.tilewidth, mapData.tilesets);
    });
  });

  const dataURL = canvas.toDataURL();
  k.loadSprite('ground-layer', dataURL);

  parent.add([
    k.sprite('ground-layer'),
    k.pos(0, 0),
    k.z(0)
  ]);
}

function processIndividualObject(
  k: kctx,
  group: Layer,
  mapData: MapData,
  parent: GameObj
): GameObj {
  const boundaries = group.layers?.find(l => l.name === 'Boundaries');
  const doorHitbox = group.layers?.find(l => l.name === 'Door Hitbox');
  const tileLayers = group.layers?.filter(l => l.type === 'tilelayer') || [];

  const canvas = k.makeCanvas(k.width(), k.height());
  canvas.draw(() => {
    tileLayers.forEach(layer => {
      drawTiles(k, layer, mapData.tileheight, mapData.tilewidth, mapData.tilesets);
    });
  });

  const spriteId = `object-${group.id}`;
  const dataURL = canvas.toDataURL();
  k.loadSprite(spriteId, dataURL);

  const root = parent.add([
    k.sprite(spriteId),
    k.pos(0, 0),
    k.z(0),
    `object-${group.id}`
  ]);

  if (boundaries && boundaries.objects && boundaries.objects.length > 0) {
    const obj = boundaries.objects[0];
    if (obj.polygon) {
      root.add([
        k.pos(obj.x, obj.y + 16),
        k.area({
          shape: new k.Polygon(
            obj.polygon.map(p => k.vec2(p.x, p.y))
          )
        }),
        k.body({ isStatic: true }),
        `boundary-${group.id}`
      ]);
    }
  }

  if (doorHitbox && doorHitbox.objects && doorHitbox.objects.length > 0) {
    const hitbox = doorHitbox.objects[0];
    root.add([
      k.pos(hitbox.x, hitbox.y + 16),
      k.rect(16, 16),
      k.area(),
      k.opacity(0),
      `door-${group.id}`
    ]);
  }

  return root;
}

function processObjectGroup(
  k: kctx,
  group: Layer,
  mapData: MapData,
  parent: GameObj
): GameObj[] {
  const objects: GameObj[] = [];

  if (!group.layers || group.layers.length === 0) return objects;

  for (const child of group.layers) {
    if (child.type === 'group') {
      const obj = processIndividualObject(k, child, mapData, parent);
      objects.push(obj);
    }
  }

  return objects;
}

function processSpawnpoints(
  k: kctx,
  layer: Layer,
  entityRegistry: Record<string, EntityFactory>,
  parent: GameObj
): MapInstance["entities"] {
  const entities: MapInstance["entities"] = {
    player: null,
    villagers: [],
    enemies: [],
    guns: []
  };

  if (!layer.objects) return entities;

  for (const obj of layer.objects) {
    // Extract type prefix from name (e.g., "V-1" -> "V", "P-1" -> "P", "E-1" -> "E")
    const typePrefix = obj.name.split('-')[0];

    // Try to find factory by type prefix, fallback to full name
    const factory = entityRegistry[typePrefix] || entityRegistry[obj.name];

    if (!factory) {
      console.warn(`No entity factory for spawn type: ${typePrefix} (name: ${obj.name})`);
      continue;
    }

    const components = factory(k, obj.x, obj.y);
    const entity = parent.add(components);

    // Categorize by type prefix
    if (typePrefix === "P") {
      entities.player = entity as NonNullable<typeof entities.player>;
    } else if (typePrefix === "V") {
      entities.villagers.push(entity as typeof entities.villagers[number]);
    } else if (typePrefix === "E") {
      entities.enemies.push(entity as typeof entities.enemies[number]);
    } else if (typePrefix === "G") {
      entities.guns.push(entity);
    }
    
  }

  return entities;
}

export async function loadMap(
  k: kctx,
  mapPath: string,
  entityRegistry: Record<string, EntityFactory>
): Promise<MapInstance> {
  const mapData: MapData = await fetchMapData(mapPath);

  const root = k.add([k.z(0), k.pos(0, 0), "map-root"]);

  let entities: MapInstance["entities"] = {
    player: null,
    villagers: [],
    enemies: [],
    guns: []
  };
  const objects: GameObj[] = [];

  for (const layer of mapData.layers) {
    if (layer.type === 'tilelayer') {
      processGroundLayers(k, [layer], mapData, root);
    }
    else if (layer.type === 'group' && layer.layers) {
      const groupObjects = processObjectGroup(k, layer, mapData, root);
      objects.push(...groupObjects);
    }
    else if (layer.type === 'objectgroup' && layer.name === 'Spawnpoints') {
      entities = processSpawnpoints(k, layer, entityRegistry, root);
    }
  }

  return {
    root,
    entities,
    objects: objects as MapInstance["objects"]
  };
}
