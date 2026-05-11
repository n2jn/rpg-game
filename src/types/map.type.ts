// map.type.ts

import type { Vec2 } from "kaplay";

export type MapData = {
    compressionlevel: number;
    height: number;
    infinite: boolean;
    layers: Layer[];
    nextlayerid: number;
    nextobjectid: number;
    orientation: "orthogonal" | string;
    renderorder: string;
    tiledversion: string;
    tileheight: number;
    tilesets: Tileset[];
    tilewidth: number;
    type: "map" | string;
    version: string | number;
    width: number;
  };
  
  export type Layer = {
    data: number[];
    height: number;
    id: number;
    name: string;
    opacity: number;
    type: "tilelayer" | string;
    visible: boolean;
    width: number;
    x: number;
    y: number;
    objects?: {
      polygon: Vec2[]
    }[]
  };
  
  export type EmbeddedTileset = {
    columns: number;
    firstgid: number;
    image: string;
    imageheight: number;
    imagewidth: number;
    margin: number;
    name: string;
    spacing: number;
    tilecount: number;
    tileheight: number;
    tilewidth: number;
    transparentcolor: string;
  };
  
  export type ExternalTileset = {
    firstgid: number;
    source: string;
  };
  
  export type Tileset = EmbeddedTileset | ExternalTileset;
  