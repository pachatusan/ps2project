import { wrap } from "./wrap.js"

export const web = {
    ctx : undefined,
    canvas: undefined,
    init() {
        if (wrap.os == 'web') {
            this.canvas = document.getElementById('miCanvas');
            this.ctx = this.canvas.getContext('2d');
            console.log('Web Environment Loaded...')
        }
    },
    icolor(color) {
        return "rgba("+color[0]+", "+color[1]+", "+color[2]+", "+color[3]/128+")"
    }
}
