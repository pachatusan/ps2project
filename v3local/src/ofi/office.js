import { cfg } from "../global.js";
import { scnOffice } from "../scn/office.js";

export const oOffice = {
	init : function () {
		this.offset_x = 256
		//carga las imagenes
		this.sprites = {
			light  :new Image(cfg.path.img + "ofi/ofi.png"),
			dark   :new Image(cfg.path.img + "ofi/ofi_dark.png"),
		}
		this.view = 'light'
		this.show = true;
	},
	free : function () {
		//quita recursos ofi
		this.sprites   = null
		//--- 
	},
	update: function () {
		if (this.show) {
			this.sprites[this.view].draw(scnOffice.of_x, 0)
		}		
	}
}