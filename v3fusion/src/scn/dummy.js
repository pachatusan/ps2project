import { fonts } from '../global.js'

export const scnDummy = { // Simple Scene Test
	init : function () {
		// nothing :D
	},
	update: function () { // only shows some text
		fonts.normal.scale = 1.1
		fonts.normal.print(230, 162, "Dummy Escene")
	}
}