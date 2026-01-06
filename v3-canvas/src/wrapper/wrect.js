import { wrap } from "./wrap.js"
import { web } from "./web.js"

export const wRect = function(x, y, w, h, color) {
    if (wrap.os == 'ps2') {
        Draw.rect(x, y, w, h, color)
    }
    else {
        web.ctx.fillStyle = web.icolor(color)
        web.ctx.fillRect(x, y, w, h)
    }
}