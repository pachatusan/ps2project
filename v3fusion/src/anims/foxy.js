import { timers, pos, levels } from "../global.js"
import { Game } from "../game.js"
import { oDebug } from "../debug.js"

export const Foxy = {
	init  : function () {
		this.pos      = pos.Foxy
		this.time     = 5010/oDebug.nightspeed
		this.level    = levels[Game.night].Foxy
		this.progress = 0
	},
	think : function () {
		/* BennuGD
		//if (is_panel == 1) // evento original osea retrasa si veo cualquier camara
		if ((xis_panel == 1) && (current_cam == "cam1C"))
			tmp    = (rand(0,1000)%1000);
			bony_M = 50 + tmp;
		end
		*/
	},
	move : function () {

	}
}