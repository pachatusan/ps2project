import { fonts, timers, langcfg } from "../global.js"
import { Game } from "../game.js"
import { scene } from "../classes/scene.js"

export class scnNight extends scene {
    init () {
        fonts.normal.scale = 1.1
		this.durat = 3000000
		Timer.reset(timers.secs)
    }
    update () {
        if (Timer.getTime(timers.secs) >= this.durat) {
			this.nextScene()
		}
    }
    draw () {
        fonts.printc (162, "12:00 AM")
        fonts.printc (204, langcfg.strings.night + " " + Game.night)
    }
}