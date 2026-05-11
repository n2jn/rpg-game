import { loadAssets } from "./kaplay.assets";
import makeKabplayCtx from "./kaplay.ctx";
import LevelDev from "./scenes/level_0";
import Level_1 from "./scenes/level_1";
import Town from "./scenes/Town";


export default async function initGame() {
  const k = makeKabplayCtx();

  k.load(
    new Promise((resolve) => {
      k.scene("level_0", LevelDev(k))
      k.scene("level_1", Level_1(k))
      k.scene("town", Town(k))

      resolve("ok");
    })
  );

  k.onLoading(() => {
    loadAssets(k);
    console.log("here", k.loadProgress());
  });

  k.go('town')
}