import { goAnim } from "../classes/goanim.js"

export class goTbackground extends goAnim {
	init () {
		this.type = 'random'
	}
	random () {
		this.rnd = Math.floor(Math.random() * 100)
		if (this.rnd < 97) {
			this.idx = 0
		}
		else {
			this.idx = this.rnd - 96
		}
	}
}