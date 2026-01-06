import { langcfg, timers } from "../global.js"
import { sounds } from "../sounds.js"
import { Bonnie } from "../anims/bonnie.js"
import { Chica} from "../anims/chica.js"
import { Freddy } from "../anims/freddy.js"
import { Game } from "../game.js"

//Ambiental and Background Sound manager
export const oAtmos = {
	init: function() {
		this.incall = true
		sounds.bgFiles.night = langcfg.sounds.bg['night'+Game.night]
		this.previous = ''
		this.current  = ''
		this.setCurrent('night')
		this.darkness = false
		sounds.sfxInit('fan')
		sounds.sfxMute('lights')
		sounds.sfxInit('lights')
		this.enabled = true
	},
	setCurrent: function(iden) {
		if (iden != this.current) {
			this.previous = this.current
			this.current  = iden 
			if (this.previous != '') {
				sounds.bgPause()
			}
			if ('time' in sounds.bgFiles[iden]) {
				this.crono = sounds.bgFiles[iden].time
				Timer.reset(timers.atmos)
			}
			else {
				this.crono = 0
			}
			sounds.bgLoadPlay(iden)
		}
	},
	isDarkness: function(pos) {
		this.darkness = false
		if (pos == 'cam2A' || pos == 'cam2B' || pos == 'RTAL' || pos =='GYL') {
			this.darkness = true
		}
	},
	stop: function() {
		this.enabled = false
		sounds.bgPause()
		sounds.sfxMute('fan')
		sounds.sfxMute('lights')
	},
	update: function() {
		//sound "loops"
		if (this.enabled) {
			sounds.sfxLoop('fan')
			sounds.sfxLoop('lights')
			if (this.call) {
				if (Game.pad.justPressed(Pads.L2)) {
					this.call = false
					this.setCurrent('ambient')
				}
			}
			else {
				this.isDarkness(Bonnie.pos)
				this.isDarkness(Chica.pos)
				this.isDarkness(Freddy.pos)
				if (this.isDarkness) {
					this.setCurrent('darkness')
				}
				else {
					this.setCurrent('ambient')
				}
			}
		}
	}
}