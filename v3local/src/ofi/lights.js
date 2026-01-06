import { cfg, sounds, timers } from "../global.js"
import { scnOffice } from "../scn/office.js"
import { oBattery } from "./battery.js"
import { Bonnie } from "../anims/bonnie.js"
import { Chica } from "../anims/chica.js"

export const oLights = {
	init : function () {
		//carga las imagenes
		this.sprites = {
			left   : new Image(cfg.path.img + "ofi/light_l.png"),
			right  : new Image(cfg.path.img + "ofi/light_r.png"),
			bonnie : new Image(cfg.path.img + "ofi/light_b.png"),
			chica  : new Image(cfg.path.img + "ofi/light_x.png"),
		};
		this.show    = true
		this.state   = 'off'
		this.view    = ''
		this.rnd     = 0
		this.offset_x= 0
		this.on      = false
		this.previous= this.on
		this.channel = 5
		this.time    = 4900 //4927
		Timer.reset(timers.light)
		this.mute()
		sounds.sfxPlay('lights', this.channel)
	},
	free : function () {
		//quita recursos ofi
		this.sprites   = null
		//--- 
	},
	swapchannel : function() {
        this.channel = (this.channel==5) ? 6 : 5
    },
	mute : function () {
			Sound.setVolume(0, 5)
			Sound.setVolume(0, 6)
	},
	unmute : function () {
			Sound.setVolume(255, 5)
			Sound.setVolume(255, 6)
	},
	update: function () {
		//sound "loop"
		if (Timer.getTime(timers.light) >= this.time) {
			this.swapchannel()
			sounds.sfxPlay('lights', this.channel)
			Timer.reset(timers.light)
		}
		if (this.state != 'off') {
			this.on = true
			if (this.show) {
				//numero aleatorio para el parpadeo de luces
				this.rnd = Math.floor(Math.random() * 10) + 1; //nums 1 a 10
				this.view = this.state
				if (this.state == 'left') {
					this.offset_x = 46
					if (Bonnie.pos == 'RTAL')
						this.view = 'bonnie'
				}
				else {
					this.offset_x = 523
					if (Chica.pos == 'RTAR')
						this.view = 'chica'
				}
				if (this.rnd != 1)
					this.sprites[this.view].draw(scnOffice.of_x + this.offset_x, 0)
				
			}
			oBattery.indicator++;
		}
		else {
			this.on = false
		}
		if (this.on != this.previous) {
			this.previous = this.on
			if (this.on) {
				this.unmute()
				if (this.view == 'bonnie' && Bonnie.light) {
					Bonnie.light = false
					sounds.sfxPlay('scare', 10)
				}
				if (this.view == 'chica' && Chica.light) {
					Chica.light = false
					sounds.sfxPlay('scare', 10)
				}
			}
			else {
				this.mute()
			}
		}
	}
}