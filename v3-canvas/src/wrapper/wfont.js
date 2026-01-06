import { wrap } from "./wrap.js"
import { web } from "./web.js"

export const wFont = function(param) {
    const fuente = (wrap.os == 'ps2')? new Font(param):new ctxFont(param)
    return fuente
}

class ctxFont {
    constructor(param='default') {
        if (param == 'default') {
            param = 'src/wrapper/quicksand-regular.ttf'
        }
        this.name = this.fileName(param)
        const myFont = new FontFace(this.name, "url('"+param+"')")
        myFont.load().then((fuente) => {
            document.fonts.add(fuente);
        })
        this.color = [255, 255, 255, 128]
        this.scale = 1
        this.ofssetY = Number(fontPatch[this.name]['ofssetY'])
    }
    fileName(path) {
        const fileNameExt = path.split('/').pop();
        return fileNameExt.split('.').slice(0, -1).join('.');
    }
    print(x, y, str){
        //web.ctx.font = this.scale*15 + 'px ' + this.name
        web.ctx.font = this.getSize() + 'px ' + this.name
        web.ctx.fillStyle = web.icolor(this.color)
        web.ctx.fillText(str, x, y + this.ofssetY)
    }
    getSize() {
        let multi = fontPatch[this.name]['multi']
        let size = (fontPatch[this.name]['sizes'][this.scale] != undefined)?fontPatch[this.name]['sizes'][this.scale]:this.scale*multi
        return size
    }
}

const fontPatch = {
    'perfectdos': {
        multi: 24,
        sizes: {
            1 : 24
        },
        ofssetY: 24
    },
    'quicksand-regular': {
        multi: 26,
        sizes: {
            1 : 26
        },
        ofssetY: 24
    }
}