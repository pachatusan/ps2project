import { fonts, timers } from "../global.js"
import { langcfg } from "../../lang/es.js"
import { Game } from "../game.js"

export const scnNight = {
	init : function () {
        fonts.normal.scale = 1.1
        this.durat = 3000
        Timer.reset(timers.secs)
	},
	free : function () {
        Game.scene = 'Office'
	},
	update: function () {
        fonts.normal.print(260, 162, "12:00 AM")
        fonts.normal.print(268, 204, langcfg.strings.night + " " + Game.night)
        if (Timer.getTime(timers.secs) >= this.durat) {
            this.free()
        }
	},
}