import { wrap } from "./src/wrapper/wrap.js"
import { web } from "./src/wrapper/web.js"
import { wFont } from "./src/wrapper/wfont.js"
import { wImage } from "./src/wrapper/wimage.js"
import { wColor } from "./src/wrapper/wcolor.js"
import { wRect } from "./src/wrapper/wrect.js"
import { looper } from "./src/wrapper/looper.js"

wrap.init()
web.init()

const fuente  = new wFont(`assets/font/perfectdos.ttf`)
const fuente2 = new wFont(`default`)
const fuente3  = new wFont(`assets/font/perfectdos.ttf`)
fuente.scale = 0.4
fuente2.scale = 1
fuente3.scale = 0.5

const imagen = new wImage('assets/img/title/intro1.png')
imagen.color = wColor(128, 128, 128, 50)
const blanco = wColor(255,255,255,30)
//imagen.width = 640
//imagen.height = 448

function mostrar() {
    imagen.draw(255, 0)
    fuente.print(100, 50, 'Hola FNAF')
    fuente3.print(160, 50, 'Noche 5')
    fuente2.print(100, 80, 'Titulo')
    wRect(500, 200, 50, 50, blanco)
    //console.log('... el bucle ...')
}
looper.setLoop(mostrar)
looper.loop()