import { timers, pos, levels } from "../global.js"
import { Game } from "../game.js"

export const Freddy = {
	init  : function () {
		this.pos   = pos.Freddy
		this.level = levels[Game.night].Freddy
		this.A     = 1
	},
	think : function () {

	},
	move : function () {

	}
}