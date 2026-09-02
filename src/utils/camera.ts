import type { kctx } from "@/kaplay.ctx";
import type { GameObj, PosComp } from "kaplay";

export const focusOnEntity = (k: kctx, entity?: GameObj<PosComp> | null, zoomValue?: number) => {
    if (!entity) return;
    const cameraZoomValue = zoomValue || 5;

    if (k.getCamScale().x !== cameraZoomValue) {
        k.setCamScale(k.vec2(cameraZoomValue));
      }
      if (!k.getCamPos().eq(entity.pos)) {
          k.tween(
            k.getCamPos(),
            entity.pos,
            0.2,
            (newPos) => k.setCamPos(newPos),
            k.easings.linear
          );
        }
}


export const focusOnMouse = (k: kctx, zoomValue?: number) => {
  const cameraZoomValue = zoomValue || 5;

  const direction = k.mousePos().sub(k.getCamPos());

  if (k.getCamScale().x !== cameraZoomValue) {
      k.setCamScale(k.vec2(cameraZoomValue));
    }
    if (!k.getCamPos().eq(direction)) {
        k.tween(
          k.getCamPos(),
          direction,
          0.2,
          (newPos) => k.setCamPos(newPos),
          k.easings.linear
        );
      }
}
