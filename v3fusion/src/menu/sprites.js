import { cfg, langcfg } from "../global.js";

export const mSprites = {
	load : function () {
		this.images = {
			daily  : new Image(cfg.path.img + langcfg.sprites.daily),
			freddy : {
				0  : new Image(cfg.path.img + "menu/intro1.png"),
				97 : new Image(cfg.path.img + "menu/intro2.png"),
				98 : new Image(cfg.path.img + "menu/intro3.png"),
				99 : new Image(cfg.path.img + "menu/intro4.png"),
			},
		}	
	},
	unload : function () {
		this.images = null
	}
}