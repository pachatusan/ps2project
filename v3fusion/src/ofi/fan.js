import { scnOffice } from "../scn/office.js";
import { oSprites } from "./sprites.js";

export const oFan = {
	init : function () {
		//carga las imagenes
		this.sprites = oSprites.images.fan
		
		//inicializar las variables
		this.show = true;
		this.curr = 1;
		this.ret  = 0;
	},
	update: function () {
		if (this.show) {
			this.ret++;
			if (this.ret == 2) {
				this.ret = 0;
				this.curr++;
				if (this.curr > 3)
					this.curr = 1;
			}
			this.sprites[this.curr].draw(scnOffice.of_x + 399, 194); //ventiladores
		}
	}
}