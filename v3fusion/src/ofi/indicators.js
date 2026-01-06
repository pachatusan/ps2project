import { fonts, langcfg } from "../global.js";
import { scnOffice } from "../scn/office.js";
import { oSprites } from "./sprites.js";
import { oBattery } from "./battery.js";

export const oIndicators = {
	init : function () {
		//carga las imagenes
		this.sprites = oSprites.images.indicators
		this.show = false
	},
	update : function () {
		if (this.show) {
			//texto grande
			if (scnOffice.hours < 1)
				fonts.normal.print(552, 14, "12");
			else
				fonts.normal.print(552, 14, " " + scnOffice.hours);
			fonts.normal.print(585, 14, "AM");

			//textos pequeños

			//fonts.small.print(416, 172, st_pirate_cove);
			fonts.small.print(545, 34, langcfg.strings.night + " 1");
			fonts.small.print(28, 380, `${langcfg.strings.power}: ${oBattery.viewEnergy()}%`);
			fonts.small.print(28, 402, langcfg.strings.usage + ":");

			//indicador de bateria
			let twidth = fonts.small.getTextSize(langcfg.strings.usage + ":").width;
			this.sprites.green.draw (28 + twidth, 412);
			if (oBattery.indicator > 1)
				this.sprites.green.draw (28 + twidth + 11, 412);
			if (oBattery.indicator > 2)
				this.sprites.yellow.draw(28 + twidth + 11*2, 412);
			if (oBattery.indicator > 3)
				this.sprites.red.draw   (28 + twidth + 11*3, 412);
			if (oBattery.indicator > 5)
				this.sprites.red.draw   (28 + twidth + 11*4, 412);
		}	
	}
}