import { cfg } from "../global.js"

export class spritex {
    constructor (arrimg, prefix="", ext = ".png") {
        this.imgs  = arrimg
        this.prefx = prefix
        this.ext   = ext
        this.image = {}
        this.init()
    }
    init () {
        this.imgs.forEach(img => {
            this.image[img] = new Image(cfg.path.img + this.prefx + img + this.ext)
        });
    }
    getimage (idx) {
        return this.image[idx]
    }
}