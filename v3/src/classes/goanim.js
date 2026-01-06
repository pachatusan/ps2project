import { go } from "./go.js"

export class goAnim extends go {
    afterDraw () {
        this.animate()
    }
    animate () {
        if (!this.pause) {
            this.count++
            if (this.count >= this.ret) {
                this.count = 0
                if (this.type == 'plus') {
                    this.next()
                }
                if (this.type == 'minus') {
                    this.prev()
                }
                if (this.type == 'random') {
                    this.random()
                }
            }
        }
    }
    random () {

    }
    next () {
        this.idx ++
        if (this.idx >= this.spr.num) {
            this.idx = 0
        }
    }
    prev () {
        this.idx --
        if (this.idx < 0) {
            this.idx = this.spr.num-1
        }
    }
}