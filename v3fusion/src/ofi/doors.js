import { sounds } from "../sounds.js"
import { oSprites } from "./sprites.js"
import { oBattery } from "./battery.js"
import { scnOffice } from "../scn/office.js"

export const oDoors = {
	init : function () {
		// load images
		this.sprites = oSprites.images.doors
		
		// load vars
		this.show       = true  // obvious
		this.eventLeft  = false // event left
		this.eventRight = false // event right
		this.state = { // door state (open, close, movement)
			0 : 'open',
			1 : 'open'
		}
		this.mov = { // move direction (up, down)
			0 : '', //left
			1 : ''  //right
		}
		this.show  = true		
		this.power = { //power consumption
			0: false, //left
			1: false  //right
		}
		this.spr = { //current sprites
			0: 0, //left
			1: 0  //right
		}
		this.ret = { //animation delay
			0: 0, //l
			1: 0  //r
		}
	},
	execEvent: function (index) { // event for open/close doors
		this.state[index] = 'movement'
		if (this.spr[index] == 0) {
			this.mov[index] = "down"
			sounds.sfxPlay('door')
			this.power[index] = true
		}
		if (this.spr[index] == 7) {
			this.mov[index] = "up"
			sounds.sfxPlay('door')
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
						this.state[index] = 'closed'
					}
				}
				if (this.mov[index] == "up") {
					this.spr[index]--
					if (this.spr[index] == -1) {
						this.spr[index]   = 0
						this.state[index] = 'open'
					}
				}
			}
		}
	},
	update: function () { // for the game loop

		if (this.eventLeft) { // left door event
			this.eventLeft = false
			this.execEvent(0)
		}

		this.drawSpr(0) // draw sprites of left door
		
		if (this.eventRight) { // right door event
			this.eventRight = false
			this.execEvent(1)
		}
		
		this.drawSpr(1) // draw sprites of right door

		if (this.show) { // move x position of doors with the office
			if (this.spr[0] > 0)
				this.sprites.left[this.spr[0]].draw(scnOffice.of_x + 43, 0);
			if (this.spr[1]> 0)
				this.sprites.right[this.spr[1]].draw(scnOffice.of_x + 643, 0);
		}
		
		if (this.power[0]) // power consumption 
			oBattery.indicator++;
		if (this.power[1])
			oBattery.indicator++;
	}
}