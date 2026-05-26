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
  
  export type MapObject = {
    id: number;
    name: string;
    type: string;
    x: number;
    y: number;
    width?: number;
    height?: number;
    point?: boolean;
    polygon?: Vec2[];
    rotation?: number;
    visible: boolean;
  };

  export type Layer = {
    data?: number[];
    height: number;
    id: number;
    name: string;
    opacity: number;
    type: "tilelayer" | "objectgroup" | "group" | string;
    visible: boolean;
    width: number;
    x: number;
    y: number;
    offsetx?: number;
    offsety?: number;
    objects?: MapObject[];
    layers?: Layer[];
    draworder?: string;
  };
  
  // export type EmbeddedTileset = {
  //   columns: number;
  //   firstgid: number;
  //   image: string;
  //   imageheight: number;
  //   imagewidth: number;
  //   margin: number;
  //   name: string;
  //   spacing: number;
  //   tilecount: number;
  //   tileheight: number;
  //   tilewidth: number;
  //   transparentcolor: string;
  // };
  
  export type ExternalTileset = {
    firstgid: number;
    source: string;
  };
  
  export type Tileset = ExternalTileset;
  