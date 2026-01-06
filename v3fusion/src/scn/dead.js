import { fonts } from '../global.js'

export const scnDead = {
	init : function () {
		
	},
	update: function () {
		fonts.normal.scale = 1.1
		fonts.normal.print(260, 162, "DEAD Escene")
	}
}