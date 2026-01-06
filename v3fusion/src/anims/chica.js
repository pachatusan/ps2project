import { pos, levels } from "../global.js"
import { sounds } from "../sounds.js"
import { Game } from "../game.js"
import { oLights } from "../ofi/lights.js"
import { oDoors } from "../ofi/doors.js"
import { oDisplay } from "../ofi/display.js"
import { oCams } from "../ofi/cams.js"
import { oDebug } from "../debug.js"

export const Chica = {
	init  : function () {
		this.pos     = pos.Chica
		this.prev    = ''
		this.time    = 4980/oDebug.nightspeed
		this.level   = levels[Game.night].Chica
		this.light   = false
		this.A       = 1
		this.D       = 2
		Game.movewho = 0
	},
	think : function () {
		let rnd = Math.floor(Math.random() * 20) + 1
		if (rnd <= this.level) {
			Game.movewho = 2
		}
	},
	move : function () {
		Game.movewho = 0
		this.prev    = this.pos
		switch (this.pos) {
			case "cam1A":
				this.pos = "cam1B";
				break;
			case "cam1B":
				this.pos = (this.A == 1)?"cam7":"cam6";
				break;
			case "cam7":
				this.pos = (this.A == 1)?"cam7":"cam4A";
				break;
			case "cam6":
				this.pos = (this.A == 1)?"cam7":"cam4A";
				break;
			case "cam4A":
				this.pos = (this.A == 1)?"cam1B":"cam4B";
				break;
			case "cam4B":
				this.pos = (this.A == 1)?"cam4A":"RTAR";
				break;
			case "RTAR":
				if (oLights.state == 'right') {
					oLights.state = 'off'
				}
				if (oDoors.state[1] == 'closed') {
					this.pos = 'cam4A'
				}
				else {
					this.pos = 'GYR'
				}
				break;
			case "GYR":
				break;
		}
		if (this.pos == "RTAR") {
			this.light = true
			if (oLights.state == 'right') {
				oLights.state = 'off'
			}
		}
		else {
			this.light = false
		}

		if (this.pos != 'GYR') {
			sounds.sfxPlay('steps', 15)
			if (this.pos == oCams.current || this.prev == oCams.current) {
				if (oDisplay.state = 'elevated') {
					oCams.inifog = true
				}
			}
		}
	},
	update: function () {
		if (Game.movewho == 2) {
			this.move()
		}
	}
}