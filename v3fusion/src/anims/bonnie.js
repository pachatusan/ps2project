import { pos, levels } from "../global.js"
import { sounds } from "../sounds.js"
import { Game } from "../game.js"
import { oLights } from "../ofi/lights.js"
import { oDoors } from "../ofi/doors.js"
import { oDisplay } from "../ofi/display.js"
import { oCams } from "../ofi/cams.js"
import { oDebug } from "../debug.js"

export const Bonnie = {
	init  : function (level=0) {
		this.pos      = pos.Bonnie
		this.prev     = ''
		this.time     = 4970/oDebug.nightspeed
		this.level    = levels[Game.night].Bonnie
		this.light    = false
		this.A        = 1
		this.D        = 1
		Game.movewho  = 0
	},
	think : function () {
		let rnd = Math.floor(Math.random() * 20) + 1 //nums 1 a 20
		if (rnd <= this.level) {
			Game.movewho = 1
		}
	},
	move : function () {
		Game.movewho = 0
		this.prev    = this.pos
		switch (this.pos) {
			case "cam1A":
				this.pos = (this.A == 1)?"cam5":"cam1B";
				break;
			case "cam5":
				this.pos = (this.A == 1)?"cam1B":"cam2A";
				break;
			case "cam1B":
				this.pos = (this.A == 1)?"cam5":"cam2A";
				break;
			case "cam2A":
				this.pos = (this.A == 1)?"cam3":"cam2B";
				break;
			case "cam2B":
				this.pos = (this.A == 1)?"cam3":"RTAL";
				break;
			case "cam3":
				this.pos = (this.A == 1)?"RTAL":"cam2A";
				break;
			case "RTAL":
				if (oLights.state == 'left') {
					oLights.state = 'off'
				}
				if (oDoors.state[0] == 'closed') {
					this.pos = 'cam1B'
				}
				else {
					this.pos = 'GYL'
				}
				/*
					if (is_luzz1 == 1)
						luz = 3;
					end
					if (xis_door1 == 0)
						xbonyPos = "GYL";
						noplay  = 1;
					else
						xbonyPos = "cam1B";
					end
				*/
				break;
			case "GYL":
				break;
		}
		if (this.pos == "RTAL") {
			this.light = true
			if (oLights.state == 'left') {
				oLights.state = 'off'
			}
		}
		else {
			this.light = false
		}

		if (this.pos != 'GYL') {
			sounds.sfxPlay('steps', 15)
			if (this.pos == oCams.current || this.prev == oCams.current) {
				if (oDisplay.state = 'elevated') {
					oCams.inifog = true
				}
			}
			/*
			stop_wav (4);
			set_channel_volume (4, fx_vol);
			snd_canal4 = play_wav(sn_pasos ,3 , 4);//repeticones, canal
			if((bonyPos == current_cam) || (xbonyPos == current_cam))
				if (xis_panel == 1)
					niebla();
				end
			end
			*/
		}
	},
	update: function () {
		// decisiones
		if (Game.movewho == 1) {
			this.move()
		}
	}
}