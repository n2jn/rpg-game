import type { kctx } from "@/kaplay.ctx";
import type { TextCompOpt, Vec2 } from "kaplay";

export const makeTitle = (k: kctx, text: string, pos: Vec2, opt?: TextCompOpt) => {
    return [
        k.pos(pos),
        k.text(text, {
            size: 16,
            width: 100,
            font: "sans-serif",
            ...opt
        }),
    ]
}