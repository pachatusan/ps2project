import { cfg } from "../global.js"

export class sprite {
    constructor (img, num=0, first=1, ext = ".png") {
        this.img = img
        this.num = num
        this.ext = ext
        this.first = first
        this.image = []
        this.init()
    }
    init () {
        if (this.num == 0) {
            this.image[0] = new Image(cfg.path.img + this.img + this.ext)
        }
        else {
            for (let i = (this.first - 1); i < this.num; i++) {
                this.image[i] = new Image(cfg.path.img + this.img + (i+1) + this.ext)
            }
            //this.anim = true
        }
    }
    getImage (idx) {
        return this.image[idx]
    }
}