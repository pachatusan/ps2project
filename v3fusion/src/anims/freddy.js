import { timers, pos, levels } from "../global.js"
import { Game } from "../game.js"
import { scnOffice } from "../scn/office.js"
import { Bonnie } from "./bonnie.js"
import { Chica } from "./chica.js"
import { Foxy } from "./foxy.js"
import { oCams } from "../ofi/cams.js"
import { oDoors } from "../ofi/doors.js"
import { oDisplay } from "../ofi/display.js"
import { oLights } from "../ofi/lights.js"
import { oDebug } from "../debug.js"

export const Freddy = {
	init  : function () {
		this.pos   = pos.Freddy
		this.time  = 3020/oDebug.nightspeed
		this.level = levels[Game.night].Freddy
		this.A     = 1
		this.N     = 0
		this.M     = 0
		this.num   = 0
	},
	think : function () {
		let rnd = Math.floor(Math.random() * 20) + 1 //nums 1 a 20
		if (rnd <= this.level && oDisplay.state=='lowered') {
			this.M = 1
		}
		if (this.M == 1) {
			this.N++
			if (this.N >= (1000 - (this.level * 100))) {
				this.N = 0
				this.M = 2
			}
		}
	},
	move : function () {
		let prevPos = this.pos
		switch(this.pos) {
			case 'cam1A':
				if (Bonnie.pos != 'cam1A' && Chica.pos != 'cam1A') {
					this.pos = 'cam1B'
				}
				break
			case 'cam1B':
				this.pos = 'cam7'
				break
			case 'cam7':
				this.pos = 'cam6'
				break
			case 'cam6':
				this.pos = 'cam4A'
				break
			case 'cam4A':
				if (oLights.state != 'right') {
					this.pos = 'cam4B'
				}
				break
			case 'cam4B':
				if (oDisplay.state == 'elevated' && oCams.current != 'cam4B') {
					if (oDoors.state[1] == 'open') {
						this.pos = 'fredyGI'
					}
					else if (oDoors.state[1] == 'closed' && oCams.current != 'cam4A') {
						this.pos = 'cam4A'
					}
				}
				break
		}
		if (prevPos != this.pos) {
			this.M = 0
			/*
			// play risas
			// snd_canal7 = play_wav(sn_risa,0, 7);
			if (fredyPos == "cam6" && unavez == 0)
				unavez = 1;
				//play musicbox
			end

			if (current_noche == 5 && fredyPos == "cam4A")
				fred_sipaso = 1;
			end
			*/
			if (fredyPos == "fredyGI") {
				//play whispering
				//snd_canal7 = play_wav(sn_whis,1, 7);
			}
		}
	},
	update : function () {
		if (this.M == 2) {
			this.move()
		}

		if (oDisplay.state == 'elevated' && oCams.current == this.pos) {
			this.N = 0
		}

		if (this.pos == 'fredyGI') {
			if (oDisplay.state == 'lowered' && Foxy.progress < 5) {
				this.num++
				if (this.num == 60) {
					this.num = 0
					let rnd = Math.floor(Math.random() * 1000)%4 + 1
					if (rnd == 1) {
						this.pos = 'SCREAM'
						scnOffice.atacked = true
						oLights.state = 'off' //apagar luces
						// TODO: verificar ventilador, puertas, botones
						//XSCREAM
					}
				}
			}
			else {
				this.num = 0
			}
		}
	}
}