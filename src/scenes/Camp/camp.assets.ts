import type { kctx } from "@/kaplay.ctx";
import { PALETTE } from "@/utils/constants";


export const loadCampAssets = async (k: kctx) => {
  k.setBackground(k.Color.fromHex(PALETTE.color2));

  k.loadSprite("camp-tileset", "./maps/camp-tileset.png", {
    sliceX: 21,
    sliceY: 17,
  });

  k.loadSprite("blood-desert-tileset", "./maps/blood-desert-tileset.png", {
    sliceX: 24,
    sliceY: 19,
  });
  k.loadSprite("Tileset-Perfect-isometric", "./maps/Tileset-Perfect-isometric.png", {
    sliceX: 12,
    sliceY: 12,
  });

  k.loadSprite("desert-tileset", "./maps/desert-tileset.png", {
    sliceX: 25,
    sliceY: 25,
  });

}