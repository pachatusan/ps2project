import { sounds } from "../sounds.js"
import { scnOffice } from "../scn/office.js"
import { oSprites } from "./sprites.js"
import { oBattery } from "./battery.js"
import { Bonnie } from "../anims/bonnie.js"
import { Chica } from "../anims/chica.js"

export const oLights = {
	init : function () {
		//carga las imagenes
		this.sprites = oSprites.images.lights
		this.show    = true
		this.state   = 'off'
		this.view    = ''
		this.rnd     = 0
		this.offset_x= 0
		this.on      = false
		this.previous= this.on
	},
	update: function () {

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
				sounds.sfxUnmute('lights')
				if (this.view == 'bonnie' && Bonnie.light) {
					Bonnie.light = false
					sounds.sfxPlay('scare')
				}
				if (this.view == 'chica' && Chica.light) {
					Chica.light = false
					sounds.sfxPlay('scare')
				}
			}
			else {
				sounds.sfxMute('lights')
			}
		}
	}
}