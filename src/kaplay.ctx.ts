import kaplay from "kaplay";

export type kctx = ReturnType<typeof makeKabplayCtx>;

export default function makeKabplayCtx() {
  return kaplay({
    pixelDensity: 2,
    global: false,
    touchToMouse: true,
    loadingScreen: true,
    debug: true, // TODO: set it to false in prod
    debugKey: "p",
    canvas: document.getElementById("game") as HTMLCanvasElement,
    buttons: {
      left: {
        keyboard: ["q"],
      },
      right: {
        keyboard: ["d"],
      },
      up: {
        keyboard: ["z"],
      },
      down: {
        keyboard: ["s"],
      },
      attack: {
        keyboard: ["space"],
      },
      roll: {
        keyboard: ["a"],
      },
      run: {
        keyboard: ["shift"],
      },
    },
  });
}
