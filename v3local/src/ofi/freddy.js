import { cfg } from "../global.js";
import { scnOffice } from "../scn/office.js";

export const oFreddy = {
	init : function () {
		this.sprite = new Image(cfg.path.img + "ofi/fred_eye.png")
		this.show = false
		this.num  = 0
		this.rnd  = 0
	},
	free : function () {
		//quita recursos ofi
		this.sprite  = null
		//--- 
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