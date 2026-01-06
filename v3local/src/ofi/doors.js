import { cfg, sounds } from "../global.js"
import { oBattery } from "./battery.js"
import { scnOffice } from "../scn/office.js"

export const oDoors = {
	init : function () {
		//carga las imagenes
		this.sprites = {
			left: { //left
				1 : new Image(cfg.path.img + "ofi/door_l1.png"),
				2 : new Image(cfg.path.img + "ofi/door_l2.png"),
				3 : new Image(cfg.path.img + "ofi/door_l3.png"),
				4 : new Image(cfg.path.img + "ofi/door_l4.png"),
				5 : new Image(cfg.path.img + "ofi/door_l5.png"),
				6 : new Image(cfg.path.img + "ofi/door_l6.png"),
				7 : new Image(cfg.path.img + "ofi/door_l7.png")
			},
			right: { //right
				1 : new Image(cfg.path.img + "ofi/door_r1.png"),
				2 : new Image(cfg.path.img + "ofi/door_r2.png"),
				3 : new Image(cfg.path.img + "ofi/door_r3.png"),
				4 : new Image(cfg.path.img + "ofi/door_r4.png"),
				5 : new Image(cfg.path.img + "ofi/door_r5.png"),
				6 : new Image(cfg.path.img + "ofi/door_r6.png"),
				7 : new Image(cfg.path.img + "ofi/door_r7.png")
			}
		}
		
		//inicializar las variables
		this.show       = true
		this.eventLeft  = false //left
		this.eventRight = false //right
		//this.state[0]  = 'open' //left
		//this.state[1]  = 'open' //right
		this.state = {
			0 : 'open',
			1 : 'open'
		}
		//this.mov[0]    = '' //left
		//this.mov[1]    = '' //right
		this.mov = {
			0 : '',
			1 : ''
		}
		this.show      = true
		//this.power[0]  = false //si consume energia
		//this.power[1]  = false //si consume energia
		this.power = {
			0: false,
			1: false
		}
		//this.spr[0]    = 0
		//this.spr[1]    = 0
		//this.ret[0]    = 0
		//this.ret[1]    = 0
		this.spr = {
			0: 0,
			1: 0
		}
		this.ret = {
			0: 0,
			1: 0
		}
		this.channel = 11
	},
	free : function () {
		//quita recursos ofi
		this.sprites   = null;
		//--- 
	},
	execEvent: function (index) {
		this.state[index] = 'movement' //estado de movimiento
		if (this.spr[index] == 0) {
			this.mov[index] = "down"
			this.swapchannel()
			sounds.sfxPlay('door', this.channel)
			this.power[index] = true
		}
		if (this.spr[index] == 7) {
			this.mov[index] = "up"
			this.swapchannel()
			sounds.sfxPlay('door', this.channel)
			this.power[index] = false
		}
	},
	drawSpr: function (index) {
		if (this.state[index] == 'movement') {
			this.ret[index]++
			if (this.ret[index] == 3) {
				this.ret[index] = 0
				if (this.mov[index] == "down") {
					this.spr[index]++
					if (this.spr[index] == 8) {
						this.spr[index]   = 7
						this.state[index] = 'closed'//cerrado
					}
				}
				if (this.mov[index] == "up") {
					this.spr[index]--
					if (this.spr[index] == -1) {
						this.spr[index]   = 0
						this.state[index] = 'open'//abierto
					}
				}
			}
		}
	},
	swapchannel : function() {
        //this.channel = (this.channel==3) ? 4 : 3
		this.channel++
		if (this.channel > 13)
			this.channel = 11
    },
	update: function () {

		//evento puerta izquierda
		if (this.eventLeft) {
			this.eventLeft = false
			this.execEvent(0)
		}
		//sprites puerta izquierda
		this.drawSpr(0)
		
		//evento puerta derecha
		if (this.eventRight) {
			this.eventRight = false
			this.execEvent(1)
		}
		//sprites puerta derecha
		this.drawSpr(1)
		//panel

		if (this.show) {
			if (this.spr[0] > 0)
				this.sprites.left[this.spr[0]].draw(scnOffice.of_x + 43, 0);
			if (this.spr[1]> 0)
				this.sprites.right[this.spr[1]].draw(scnOffice.of_x + 643, 0);
		}
		//puertas consumo de bateria
		if (this.power[0])
			oBattery.indicator++;
		if (this.power[1])
			oBattery.indicator++;
	}
}