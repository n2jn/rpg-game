import { makePlayerWithSword } from "@/entities/player";
import { setPlayerBindings } from "@/entities/player/player.bindings";
import { setPlayerState } from "@/entities/player/player.state";
import type { kctx } from "@/kaplay.ctx";
import type { Layer, MapData } from "@/types";
import { getObjectsByName, isBoundariesLayer, isSpawnpointsLayer, isTileLayer } from "@/utils/tile";
import {  type GameObj, type PosComp, type SpriteComp, type ZComp } from "kaplay";
import { TownScene } from "./town.scene";

export const fetchMapData = async (mapPath: string) => {
    return await (await fetch(mapPath)).json();
};

export const drawTiles = (
    k: kctx,
    layer: Layer,
    tileheight: number,
    tilewidth: number,
    tileOffset = 1
) => {
    let nbOfDrawnTiles = 0;
    const tilePos = k.vec2();

    for (const tile of layer.data) {
        if (nbOfDrawnTiles % layer.width === 0) {
            tilePos.x = 0;
            tilePos.y += tileheight;
        } else {
            tilePos.x += tilewidth;
        }
        nbOfDrawnTiles++;
        if (tile === 0) continue;

        const frame = tile - tileOffset

        k.drawSprite({
            sprite: 'town',
            frame,
            pos: tilePos,
        });
    }
};



const setupCanvas = async (k: kctx, mapData: MapData) => {
    const layers = mapData.layers;
    const tileLayers = layers.filter(isTileLayer);

    const newCanvas = k.makeCanvas(k.width(), k.height())

    newCanvas.draw(() => {
        tileLayers.map((layer) => {
            drawTiles(k, layer, mapData.tileheight, mapData.tilewidth)
        })
    });

    const dataURL: string = newCanvas.toDataURL();
    await k.loadSprite(`map-layer`, dataURL);
    return k.add([
        k.sprite(`map-layer`),
        k.pos(0),
        k.z(0)
    ])
}

const drawBoundaries = (k: kctx, layer: Layer,  map: GameObj<SpriteComp | PosComp | ZComp>, mapData: MapData) => {
    k.debug.log(layer)
    const objects = layer.objects
    objects.forEach((obj) => {
        map.add([
            k.area({shape: new k.Polygon(obj.polygon.map((p) => k.vec2(p.x, p.y)))}),
            k.pos(obj.x, obj.y + 16), //issue here
            k.body({ isStatic: true }),
        ])
    })
}

const setupBoundaries = (k: kctx, map: GameObj<SpriteComp | PosComp | ZComp>,mapData: MapData) => {
    const layers = mapData.layers;
    const boundariesLayers = layers.filter(isBoundariesLayer);

    boundariesLayers.forEach((layer) => {
        drawBoundaries(k, layer, map, mapData);
    })

}

const setSpawnPoints = (k: kctx, map: GameObj<SpriteComp | PosComp | ZComp>, mapData: MapData, entities: any) => {
    const layers = mapData.layers;
    const spawnpoints = layers.filter(isSpawnpointsLayer);

    const spawnConfigs = [
        { name: "Player", handler: (obj: any) => {
            entities.player = map.add(makePlayerWithSword(k, k.vec2(obj.x, obj.y)))
        //   entities.player = map.add(makePlayer(k, k.vec2(obj.x, obj.y)));
        //   entities.weapon = map.add(makePlayerWeapon(k, k.vec2(obj.x, obj.y)));
        }},
        { name: "Axe dude", handler: (obj: any) => {
         // entities.ghoul.push(map.add(makeMonster(k, k.vec2(obj.x, obj.y))));
        }},
        { name: "Bug", handler: (obj: any) => {
         // entities.bug.push(map.add(makeBug(k, k.vec2(obj.x, obj.y))));
        }},
        { name: "Ghoul", handler: (obj: any) => {
          // Using Effect-based system (now the primary implementation)
         // entities.bug.push(createBug(k, k.vec2(obj.x, obj.y), entities.player));
        }}
      ];

    spawnpoints.forEach((layer) => {
        spawnConfigs.forEach((config) => {
            getObjectsByName(layer, config.name).forEach(config.handler)
        })
    })

}

export default function World(k: kctx) {

    const entities = {
        player: null
    }


    return async () => {
        const mapData: MapData = await fetchMapData("./maps/map-small.json");
        const map = await setupCanvas(k, mapData)
        setupBoundaries(k, map, mapData)
        setSpawnPoints(k, map, mapData, entities)
        setPlayerState(k, entities.player)
        setPlayerBindings(k, entities.player)


        TownScene(k, map, entities)
    }
};