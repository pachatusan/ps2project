import { scnOffice } from "../scn/office.js";
import { oSprites } from "./sprites.js";

export const oFreddy = {
	init : function () {
		this.sprite = oSprites.images.freddy
		this.show = false
		this.num  = 0
		this.rnd  = 0
	},
	update: function () {
		if (this.show) {
			this.num++;
			if (this.num == 6) {
				this.rnd = Math.floor(Math.random() * 4) + 1; //nums 1 a 4
				this.num = 0;
			}
			if (this.rnd == 1)
				this.sprite.draw(scnOffice.of_x + 46, 111);
		}		
	}
}