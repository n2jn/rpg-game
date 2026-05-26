import type { kctx } from "./kaplay.ctx";
import { PALETTE } from "./utils/constants";


export const loadAssets = async (k: kctx) => {
  k.setBackground(k.Color.fromHex(PALETTE.color1));

  /**
    * Hero
    */

  k.loadSprite("hero", "./sprites/hero/hero-without-sword.png", {
    sliceX: 13,
    sliceY: 13,
    anims: {
      "down-idle": { from: 0, to: 11, loop: true, speed: 10 },
      "down-walk": { from: 13, to: 20, speed: 10 },
      "down-run": { from: 26, to: 33, speed: 15 },
      "down-roll": { from: 39, to: 46, speed: 10 },

      "right-idle": { from: 52, to: 63, loop: true, speed: 10 },
      "right-walk": { from: 65, to: 72, speed: 10 },
      "right-run": { from: 78, to: 85, speed: 15 },
      "right-roll": { from: 91, to: 96, speed: 10 },

      "left-idle": { from: 52, to: 63, loop: true, speed: 10 },
      "left-walk": { from: 65, to: 72, speed: 10 },
      "left-run": { from: 78, to: 85, speed: 15 },
      "left-roll": { from: 91, to: 96, speed: 10 },

      "up-idle": { from: 104, to: 115, loop: true, speed: 10 },
      "up-walk": { from: 117, to: 124, speed: 10 },
      "up-run": { from: 130, to: 137, speed: 15 },
      "up-roll": { from: 143, to: 150, speed: 10 },

      "death": { from: 156, to: 168, speed: 10 },
    },
  });

  k.loadSprite("hero-with-sword", "./sprites/hero/hero-with-sword.png", {
    sliceX: 13,
    sliceY: 19,
    anims: {
      "down-idle": { from: 0, to: 11, loop: true, speed: 10 },
      "down-walk": { from: 13, to: 20, speed: 10 },
      "down-run": { from: 26, to: 33, speed: 15 },
      "down-attack-1": { from: 39, to: 42, speed: 10 },
      "down-attack-2": { from: 52, to: 58, speed: 10 },
      "down-roll": { from: 65, to: 72, speed: 10 },

      "right-idle": { from: 78, to: 89, loop: true, speed: 10 },
      "right-walk": { from: 91, to: 98, speed: 10 },
      "right-run": { from: 104, to: 111, speed: 15 },
      "right-roll": { from: 117, to: 122, speed: 10 },
      "right-attack-1": { from: 130, to: 133, speed: 10 },
      "right-attack-2": { from: 143, to: 147, speed: 10 },

      "up-idle": { from: 156, to: 167, loop: true, speed: 10 },
      "up-walk": { from: 169, to: 176, speed: 10 },
      "up-run": { from: 182, to: 189, speed: 15 },
      "up-attack-1": { from: 195, to: 198, speed: 10 },
      "up-attack-2": { from: 208, to: 214, speed: 10 },
      "up-roll": { from: 221, to: 228, speed: 10 },

      "left-idle": { from: 78, to: 89, loop: true, speed: 10 },
      "left-walk": { from: 91, to: 98, speed: 10 },
      "left-run": { from: 104, to: 111, speed: 15 },
      "left-roll": { from: 117, to: 122, speed: 10 },
      "left-attack-1": { from: 130, to: 133, speed: 10 },
      "left-attack-2": { from: 143, to: 147, speed: 10 },

      "death": { from: 234, to: 246, speed: 10 },
    },
  });

  /**
  * Guns
  */

  k.loadSprite("bullet", "./sprites/hero/bullet.png", {
    sliceX: 8,
    sliceY: 2,
    anims: {
      "bullet-blink": { from: 0, to: 1, loop: true },
      "bullet-burst": { from: 8, to: 15 },
    },
  });

  k.loadSprite("gun1", "./sprites/hero/gun1.png");


  /**
   * Enemies
   */


  k.loadSprite("warrior", "./sprites/enemies/warrior.png", {
    sliceX: 13,
    sliceY: 9,
    anims: {
      "anim1": { from: 0, to: 11, loop: true, speed: 10 },
      "anim2": { from: 13, to: 20, loop: true, speed: 10 },
      "anim3": { from: 26, to: 28, loop: true, speed: 10 },
      "anim4": { from: 39, to: 46, loop: true, speed: 10 },

      "anim5": { from: 52, to: 59, speed: 10 },
      "anim6": { from: 65, to: 68, speed: 10 },
      "anim7": { from: 78, to: 81, speed: 10 },
      "anim8": { from: 91, to: 99, speed: 10 },
      "anim9": { from: 104, to: 116, speed: 5 },

      "idle": { from: 0, to: 11, loop: true, speed: 10 },
      "walk": { from: 13, to: 20, loop: true, speed: 10 },

      "attack-start": { from: 26, to: 28, speed: 10 },
      "attack-charge": { from: 39, to: 46, speed: 10 },
      "attack": { from: 52, to: 59, speed: 10 },

      "spin-start": { from: 65, to: 68, speed: 10 },
      "spin": { from: 78, to: 81, speed: 10 },
      "spin-end": { from: 91, to: 99, speed: 10 },
      "death": { from: 104, to: 116, speed: 10 },
    },
  });


  /**
   * VFX
   */

  k.loadSprite("warrior-slam-vfx", "./sprites/enemies/Slam-Attack-VFX.png", {
    sliceX: 8,
    sliceY: 1,
    anims: {
      "start": { from: 0, to: 7, speed: 10 },
    }
  })
  k.loadSprite("warrior-spin-vfx", "./sprites/enemies/Spin-End-Attack-VFX.png", {
    sliceX: 9,
    sliceY: 1,
    anims: {
      "start": { from: 0, to: 8, speed: 10 },
    }
  })


  /**
   * Town map tileset
   */

  k.loadSprite("town-spritesheet", "./maps/town-spritesheet.png", {
    sliceX: 28,
    sliceY: 27
  });


  /**
   * Villager
   */

  k.loadSprite('axe-man', "./sprites/villagers/axe-man-tileset.png", {
    sliceX: 8,
    sliceY: 2,
    anims: {
      idle: { from: 0, to: 7, loop: true, speed: 10 },
      walk: { from: 8, to: 14, speed: 10 }
    }
  })

  k.loadSprite('book-man', "./sprites/villagers/book-man-tileset.png", {
    sliceX: 8,
    sliceY: 2,
    anims: {
      idle: { from: 0, to: 7, loop: true, speed: 10 },
      walk: { from: 8, to: 14, speed: 10 }
    }
  })
  k.loadSprite('fruitbasket-man', "./sprites/villagers/fruitbasket-man-tileset.png", {
    sliceX: 8,
    sliceY: 2,
    anims: {
      idle: { from: 0, to: 7, loop: true, speed: 10 },
      walk: { from: 8, to: 14, speed: 10 }
    }
  })
  k.loadSprite('headphone-man', "./sprites/villagers/headphone-man-tileset.png", {
    sliceX: 8,
    sliceY: 2,
    anims: {
      idle: { from: 0, to: 7, loop: true, speed: 10 },
      walk: { from: 8, to: 14, speed: 10 }
    }
  })
  k.loadSprite('leader-man', "./sprites/villagers/leader-man-tileset.png", {
    sliceX: 24,
    sliceY: 2,
    anims: {
      idle: { from: 0, to: 23, loop: true, speed: 10 },
      walk: { from: 24, to: 30, speed: 10 }
    }
  })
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

  // k.loadJSON('map-small', "./maps/small-map.json")

}