import { cfg, langcfg, fonts } from "./global.js"
import { sounds } from "./sounds.js"
import { es } from '../lang/es.js'
import { scene } from "./classes/scene.js"
import { scnTitle } from "./scn/title.js"
//import { scnNight } from "./scn/night.js"
//import { scnOffice } from "./scn/office.js"
import { oDebug } from "./debug.js"

export const Game = {
    scenes : {
        Title  : new scnTitle(),
        //Night  : new scnNight(),
        //Office : new scnOffice(),
        Dummy  : new scene(),
    },
    init : function () {
        this.scn   = 'Title'
        this.prev  = ''
        this.night = 1
        this.pad   = Pads.get(0)
        this.tcurr = 0
        // TEMPORAL
		langcfg.strings = es.strings
		langcfg.sprites = es.sprites
		langcfg.sounds  = es.sounds
		//
        oDebug.init()
        fonts.init()
        sounds.init()
    },
    loop : function () {
        while (true) {
            this.pad.update()
            if (this.scn != this.prev) {
                if (this.prev != '') {
                    this.scenes[this.prev].free()
                }
                this.prev = this.scn
                this.scenes[this.scn].init()
            }

            Screen.clear()
            this.scenes[this.scn].tUpdate()
            this.scenes[this.scn].draw()
            this.scenes[this.scn].afterDraw()
            if (cfg.debug) {
				oDebug.update()
			}
            Screen.flip()
        }
    }
}