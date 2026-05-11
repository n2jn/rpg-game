import type { kctx } from "../kaplay.ctx";

export const areAnyOfTheseKeysPressed = (
    k: kctx,
    keysToCheck: ("left" | "right" | "up" | "down" | "attack" | "roll")[]
  ) => {
    for (const key of keysToCheck) {
      if (k.isButtonDown(key)) return true;
    }
    return false;
  };