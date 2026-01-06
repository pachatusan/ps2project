import { sounds } from "../sounds.js"
import { Game } from "../game.js"
import { fonts } from "../global.js"

export class scene {
	constructor (text = "Dummy Scene") {
		this.spr  = {}
		this.gobs = {}
		this.text = text
		this.next = "Dummy"
	}
	init () {}
	free () {
		this.spr  = null
		this.gobs = null
		this.spr  = {}
		this.gobs = {}
		sounds.bgPause()
	}
	tUpdate() {
		this.update()
		for (const key in this.gobs) {
			this.gobs[key].update()
		}
	}
	update () {}
	draw () {
		let cn = 0
		for (const key in this.gobs) {
			cn++
			this.gobs[key].drawGO()
			this.gobs[key].afterDraw()
		}
		if (cn == 0) {
			fonts.normal.scale = 1.1
			fonts.normal.print (230, 162, this.text)		
		}
	}
	afterDraw() {}
	nextScene() {
		Game.scn = this.next
	}
}