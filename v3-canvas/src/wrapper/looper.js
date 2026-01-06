import { wrap } from "./wrap.js"
import { web } from "./web.js"

export const looper = {
    loopPs2 () {
        while (true) {
            Screen.clear()
            looper.fun()
            Screen.flip()
        }
    },
    loopWeb () {
        web.ctx.clearRect(0,0,web.canvas.width, web.canvas.height)
        looper.fun()
        requestAnimationFrame(looper.loopWeb)
    },
    setLoop (fun) {
        this.fun = fun
    },
    loop () {
        if (wrap.os == 'web') {
            this.loopWeb()
        }
        else if (wrap.os == 'ps2') {
            this.loopPs2()
        }
    }
}
