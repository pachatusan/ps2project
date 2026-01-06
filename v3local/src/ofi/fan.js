import { cfg } from "../global.js";
import { scnOffice } from "../scn/office.js";

export const oFan = {
	init : function () {
		//carga las imagenes
		this.sprites = {
			1 : new Image(cfg.path.img + "ofi/fan1.png"),
			2 : new Image(cfg.path.img + "ofi/fan2.png"),
			3 : new Image(cfg.path.img + "ofi/fan3.png")
		}
		
		//inicializar las variables
		this.show = true;
		this.curr = 1;
		this.ret  = 0;
	},
	free : function () {
		//quita recursos ofi
		this.sprites = null;
		//--- 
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