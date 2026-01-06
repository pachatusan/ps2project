import { timers, pos, levels } from "../global.js"
import { Game } from "../game.js"

export const Chica = {
	init  : function () {
		this.pos   = pos.Chica
		this.level = levels[Game.night].Chica
		this.light = true //cambiar luego
		this.A     = 1
		this.D     = 2
	},
	think : function () {

	},
	move : function () {

	}
}