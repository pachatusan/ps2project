import { wrap } from "./wrap.js"
import { web } from "./web.js"

export const wImage = function(path, vram) {
    const imagen = (wrap.os == 'ps2') ? new Image(path, vram) : new ctxImage(path, vram)
    return imagen
}

class ctxImage {
    constructor(path='', vram) {
        if (path == '') {
            console.log('wImage warning: no Image defined')
        }
        else {
            this.img = new Image()
            this.img.src = path
            this.color  = null
            this.width  = null
            this.height = null
        }
    }
    draw(x, y) {
        this.effect(true)
        if (this.width == null || this.height == null) {
            web.ctx.drawImage(this.img, x, y)    
        }
        else {
            web.ctx.drawImage(this.img, x, y, this.width, this.height)
        }
        this.effect(false)
    }
    effect(open=false) {
        if (this.color != null) {
            web.ctx.globalAlpha = (open) ? this.color[3]/128: 1.0
        }
    }
}