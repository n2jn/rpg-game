import { loadAssets } from "./kaplay.assets";
import makeKabplayCtx from "./kaplay.ctx";
import LevelDev from "./scenes/level_0";
import Level_1 from "./scenes/level_1";
import Town from "./scenes/Town";
import Camp from "./scenes/Camp";

import { loadTownAssets } from "./scenes/Town/town.assets";
import { loadCampAssets } from "./scenes/Camp/camp.assets";


export default async function initGame() {
  const k = makeKabplayCtx();

  k.load(
    new Promise((resolve) => {
      k.scene("level_0", LevelDev(k))
      k.scene("level_1", Level_1(k))
      k.scene("town", Town(k))
      k.scene("camp", Camp(k))
      loadTownAssets(k)
     // loadCampAssets(k)

      resolve("ok");
    })
  );

  k.onLoading(() => {
    console.log("here", k.loadProgress());
  });
  
  k.onLoad(() => {
    console.log('loaded')
    k.go('town')

  })
}