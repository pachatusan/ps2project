import { cfg, colors } from "../global.js"
import { sounds } from "../sounds.js"
import { scnOffice } from "../scn/office.js"
import { Bonnie } from "../anims/bonnie.js"
import { Chica } from "../anims/chica.js"
import { Xscream } from "../anims/xscream.js"

export const oDisplay = {
	init : function () {
		//carga las imagenes
		this.sprites = {
			1 : {
				img: new Image(cfg.path.img + "ofi/p1.png"),
				x: 92,
				y: 403
			},
			2 : {
				img: new Image(cfg.path.img + "ofi/p2.png"),
				x: 77, y: 352
			},
			3 : {
				img: new Image(cfg.path.img + "ofi/p3.png"),
				x: 51, y: 240
			},
			4 : {
				img: new Image(cfg.path.img + "ofi/p4a.png"),
				img2: new Image(cfg.path.img + "ofi/p4b.png"),
				x: 18, y: 108
			},
			5 : {
				img: new Image(cfg.path.img + "ofi/p5a.png"),
				img2: new Image(cfg.path.img + "ofi/p5b.png"),
				x: 0, y: 50
			},
			6 : {
				img: new Image(cfg.path.img + "ofi/p6a.png"),
				img2: new Image(cfg.path.img + "ofi/p6b.png"),
				x: 0, y: 12
			},
			7 : {
				img: new Image(cfg.path.img + "ofi/p7.png"),
				x: 0, y: 0
			}
		}
		//inicializar las variables
		this.state = 'lowered'
		this.event = false
		this.mov   = ''
		this.ret   = 0
		this.spr   = 0
	},
	free : function () {
		//quita recursos ofi
		this.sprites   = null;
		//--- 
	},
	execEvent : function () {
		this.state = 'movement'; //estado de movimiento
		if (this.spr == 0) {
			this.mov = "up";
			sounds.sfxPlay('put')
		}
		if (this.spr == 8) {
			this.mov = "down";
			sounds.sfxPlay('put')
			if (scnOffice.state == 'normal' && scnOffice.atacked == false) {
				let atack = ''
				if (Bonnie.pos == 'GYL') {
					atack = 'bonnie'
				}
				if (Chica.pos == 'GYR') {
					atack = 'chica'
				}
				if (atack != '') {
					scnOffice.atacked = true
					Xscream.play(atack)
				}
			}
		}
	},
	update: function () {
		//
		if (this.event) {
			this.execEvent()
			this.event = false
		}
		//sprites panel
		if (this.state == 'movement') {
			this.ret++;
			if (this.ret == 2) {
				this.ret = 0;
				if (this.mov == "up") {
					this.spr++;
					if (this.spr == 8) {
						this.state = 'elevated';//elevado
					}
				}
				if (this.mov == "down") {
					this.spr--;
					if (this.spr == 0) {
						this.state = 'lowered';//bajado
					}
				}
			}
		}

		//mostrar pantalla
		if (this.spr > 0 && this.spr < 8) {
			this.sprites[this.spr].img.draw(this.sprites[this.spr].x, this.sprites[this.spr].y);
			if (this.spr > 3 && this.spr < 7)
				this.sprites[this.spr].img2.draw(320, this.sprites[this.spr].y);        
		}
		if (this.spr > 7) {
			Draw.rect (0, 0, 640, 448, colors.black);
		}	
	}
}