import { scnOffice } from "../scn/office.js";
import { oSprites } from "./sprites.js";

export const oOffice = {
	init : function () {
		this.offset_x = 256
		this.sprites = oSprites.images.office
		this.view = 'light'
		this.show = true
	},
	update: function () {
		if (this.show) {
			this.sprites[this.view].draw(scnOffice.of_x, 0)
		}		
	}
}