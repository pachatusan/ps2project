import { cfg, fonts, sounds, pos } from "./global.js"
import { Game } from "./game.js"

export const oDebug = {
    init : function () {
        this.ee_info  = System.getCPUInfo()
        this.nightspeed = 4
        this.spc = 30
        this.map = new Image(cfg.path.img + "ui/mapdbg.png")
        this.icons = {
            bonnie : new Image(`${cfg.path.img}icons/bonnie.png`),
            chica  : new Image(`${cfg.path.img}icons/chica.png`),
            foxy   : new Image(`${cfg.path.img}icons/foxy.png`),
            freddy : new Image(`${cfg.path.img}icons/freddy.png`),
        }
        this.posBonnie = {
            cam1A: {x:56,  y:-8},
            cam1B: {x:46,  y:27},
            cam5 : {x:2,   y:43},
            cam3 : {x:24,  y:126},
            cam2A: {x:61,  y:148},
            cam2B: {x:61,  y:173},
            RTAL : {x:81,  y:173},
            GYL  : {x:86,  y:173},
        },
        this.posChica = {
            cam1A: {x:74,  y:-8},
            cam1B: {x:64,  y:27},
            cam7 : {x:172, y:44},
            cam6 : {x:169, y:125},
            cam4A: {x:119, y:148},
            cam4B: {x:119, y:173},
            RTAR : {x:104, y:173},
            GYR  : {x:99,  y:173},
        }
        this.posFreddy = {
            cam1A: {x:92,  y:-8},
            cam1B: {x:82,  y:27},
            cam7 : {x:190, y:44},
            cam6 : {x:187, y:125},
            cam4A: {x:137, y:148},
            cam4B: {x:137, y:173},
        }
        this.posFoxy = {
            cam1C: {x:40,  y:76},
            cam2A: {x:79,  y:148},
            RTAL : {x:66,  y:183},
        }
        this.mapx = 414;
		this.mapy = 209;
    },
    update : function () {
        if (Game.scene == 'Office') {
            this.map.draw(this.mapx,this.mapy);
            this.icons.bonnie.draw(this.mapx+this.posBonnie[pos.Bonnie].x, this.mapy+this.posBonnie[pos.Bonnie].y)
            this.icons.chica.draw(this.mapx+this.posChica[pos.Chica].x, this.mapy+this.posChica[pos.Chica].y)
            this.icons.freddy.draw(this.mapx+this.posFreddy[pos.Freddy].x, this.mapy+this.posFreddy[pos.Freddy].y)
            this.icons.foxy.draw(this.mapx+this.posFoxy[pos.Foxy].x, this.mapy+this.posFoxy[pos.Foxy].y)
        }
        fonts.debug.print(15, 400, `Current Sound: ${sounds.bgCurrent}`);
        fonts.debug.print(15, 430, `RAM Usage: ${System.getMemoryStats().used} / ${this.ee_info.RAMSize}`);
    }
}