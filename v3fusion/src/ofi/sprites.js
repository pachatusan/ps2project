import { cfg, langcfg } from "../global.js";
// for simple sprites or repetitive
export const oSprites = {
	load : function () {
		this.images = {
			buttons : {
				left: {
					1 : new Image(cfg.path.img + "ofi/btn_l1.png"),
					2 : new Image(cfg.path.img + "ofi/btn_l2.png"),
					3 : new Image(cfg.path.img + "ofi/btn_l3.png"),
					4 : new Image(cfg.path.img + "ofi/btn_l4.png"),
				},
				right : {
					1 : new Image(cfg.path.img + "ofi/btn_r1.png"),
					2 : new Image(cfg.path.img + "ofi/btn_r2.png"),
					3 : new Image(cfg.path.img + "ofi/btn_r3.png"),
					4 : new Image(cfg.path.img + "ofi/btn_r4.png"),
				}
			},
			doors : {
				left: {
					1 : new Image(cfg.path.img + "ofi/door_l1.png"),
					2 : new Image(cfg.path.img + "ofi/door_l2.png"),
					3 : new Image(cfg.path.img + "ofi/door_l3.png"),
					4 : new Image(cfg.path.img + "ofi/door_l4.png"),
					5 : new Image(cfg.path.img + "ofi/door_l5.png"),
					6 : new Image(cfg.path.img + "ofi/door_l6.png"),
					7 : new Image(cfg.path.img + "ofi/door_l7.png")
				},
				right: {
					1 : new Image(cfg.path.img + "ofi/door_r1.png"),
					2 : new Image(cfg.path.img + "ofi/door_r2.png"),
					3 : new Image(cfg.path.img + "ofi/door_r3.png"),
					4 : new Image(cfg.path.img + "ofi/door_r4.png"),
					5 : new Image(cfg.path.img + "ofi/door_r5.png"),
					6 : new Image(cfg.path.img + "ofi/door_r6.png"),
					7 : new Image(cfg.path.img + "ofi/door_r7.png")
				}
			},
			fan : {
				1 : new Image(cfg.path.img + "ofi/fan1.png"),
				2 : new Image(cfg.path.img + "ofi/fan2.png"),
				3 : new Image(cfg.path.img + "ofi/fan3.png")
			},
			freddy : new Image(cfg.path.img + "ofi/fred_eye.png"),
			indicators : {
				green : new Image(cfg.path.img + "ui/b_green.png"),
				yellow: new Image(cfg.path.img + "ui/b_yellow.png"),
				red   : new Image(cfg.path.img + "ui/b_red.png"),
			},
			lights : {
				left   : new Image(cfg.path.img + "ofi/light_l.png"),
				right  : new Image(cfg.path.img + "ofi/light_r.png"),
				bonnie : new Image(cfg.path.img + "ofi/light_b.png"),
				chica  : new Image(cfg.path.img + "ofi/light_x.png"),
			},
			office : {
				light  :new Image(cfg.path.img + "ofi/ofi.png"),
				dark   :new Image(cfg.path.img + "ofi/ofi_dark.png"),
			},
			ui : {
				map     : new Image(cfg.path.img + "ui/map.png"),
				you     : new Image(cfg.path.img + langcfg.sprites.you)
			}
		}
	},
	unload : function () {
		this.images = null
	}
}