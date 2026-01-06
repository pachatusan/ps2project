import { cfg, langcfg, fonts, timers, colors } from "../global.js"
import { sounds } from "../sounds.js"
import { Game } from "../game.js"
import { oBars } from "./bars.js"
import { Bonnie } from "../anims/bonnie.js"
import { Chica } from "../anims/chica.js"
import { Foxy } from "../anims/foxy.js"
import { Freddy } from "../anims/freddy.js"
import { scnOffice } from "../scn/office.js"
import { gStatic } from "../static.js"

export const oCams= {
	init : function () {
		//carga las imagenes
		this.layer1 = {
			cam1A  : new Image(cfg.path.img + "cams/cam1A.png"),
			cam1B  : new Image(cfg.path.img + "cams/cam1B.png"),
			cam1C  : new Image(cfg.path.img + "cams/cam1C.png"),
			cam2A  : new Image(cfg.path.img + "cams/cam2A.png"),
			cam2Al : new Image(cfg.path.img + "cams/cam2A_light.png"),
			cam2Ab : new Image(cfg.path.img + "cams/cam2A_bony.png"),
			cam2B  : new Image(cfg.path.img + "cams/cam2B.png"),
			cam3   : new Image(cfg.path.img + "cams/cam3.png"),
			cam4A  : new Image(cfg.path.img + "cams/cam4A.png"),
			cam4B  : new Image(cfg.path.img + "cams/cam4B.png"),
			cam4BF : new Image(cfg.path.img + "cams/cam4B_fred.png"),
			cam4BC : new Image(cfg.path.img + "cams/cam4B_xica.png"),
			cam5   : new Image(cfg.path.img + "cams/cam5.png"),
			cam7   : new Image(cfg.path.img + "cams/cam7.png"),
			cam0   : null
		}
		//cams layer 2
		this.layer2 = {
			cam1B : {
				1 :{ // bony 1
					img: new Image(cfg.path.img + "cams/cam1B_bony1.png"),
					x: 265, y: 18*2,
					w: 211,	h: 206*2
				},
				2 :{ // bony 2
					img: new Image(cfg.path.img + "cams/cam1B_bony2.png"),
					x: 196,	y: 52*2,
					w: 224,	h: 172*2
				},
				3 :{ // xica 1
					img: new Image(cfg.path.img + "cams/cam1B_xica1.png"),
					x: 50, y: 0,
					w: 181,	h: 224*2
				},
				4 :{ // xica 2
					img: new Image(cfg.path.img + "cams/cam1B_xica2.png"),
					x: 54, y: 27*2,
					w: 272,	h: 197*2 
				},
				5 :{ // fredy
					img: new Image(cfg.path.img + "cams/cam1B_fred.png"),
					x: 237,	y: 9*2,
					w: 76,	h: 82*2 
				},
			},
			cam2B : {
				1 :{ // bony 1
					img: new Image(cfg.path.img + "cams/cam2B_bony1.png"),
					x: 0, y: 0,
					w: 306,	h: 224*2
				},
				2 :{ // bony 2
					img: new Image(cfg.path.img + "cams/cam2B_bony2.png"),
					x: 0, y: 0,
					w: 306,	h: 224*2
				},
				3 :{ // bony 3
					img: new Image(cfg.path.img + "cams/cam2B_bony3.png"),
					x: 0, y: 0,
					w: 386,	h: 224*2
				}
			},
			cam3 : {
				1 :{ // bony
					img: new Image(cfg.path.img + "cams/cam3_bony.png"),
					x: 0, y: 0,
					w: 298, h: 207*2
				}
			},
			cam4A : {
				1 :{ // chica 1
					img: new Image(cfg.path.img + "cams/cam4A_xica1.png"),
					x: 158,	y: 25*2,
					w: 178,	h: 199*2
				},
				2 :{ // chica 2
					img: new Image(cfg.path.img + "cams/cam4A_xica2.png"),
					x: 164,	y: 21*2,
					w: 373,	h: 203*2
				},
				3 :{ // freddy
					img: new Image(cfg.path.img + "cams/cam4A_fred.png"),
					x: 124,	y: 18*2,
					w: 169,	h: 206*2
				}
			},
			cam5 : {
				1 :{ // bony 1
					img: new Image(cfg.path.img + "cams/cam5_bony1.png"),
					x: 360,	y: 0,
					w: 229,	h: 224*2
				},
				2 :{ // bony 2
					img: new Image(cfg.path.img + "cams/cam5_bony2.png"),
					x: 111,	y: 0,
					w: 448,	h: 224*2
				}
			},
			cam7 : {
				1 :{ // chica 1
					img: new Image(cfg.path.img + "cams/cam7_xica1.png"),
					x: 387,	y: 0,
					w: 200,	h: 145*2
				},
				2 :{ // chica 2
					img: new Image(cfg.path.img + "cams/cam7_xica2.png"),
					x: 135,	y: 16*2,
					w: 451,	h: 208*2
				},
				3 :{ // freddy
					img: new Image(cfg.path.img + "cams/cam7_fred.png"),
					x: 0, y: 0,
					w: 191,	h: 224*2
				}
			}
		}

		this.movs = {
		    cam1A: {u: 'cam1A', d: 'cam1B', l: 'cam1A', r: 'cam1A' },
		    cam1B: {u: 'cam1A', d: 'cam1C', l: 'cam5' , r: 'cam7'  },
		    cam1C: {u: 'cam1B', d: 'cam3' , l: 'cam5' , r: 'cam7'  },
		    cam2A: {u: 'cam3' , d: 'cam2B', l: 'cam3' , r: 'cam4A' },
		    cam2B: {u: 'cam2A', d: 'cam2B', l: 'cam2B', r: 'cam4B' },
		    cam3 : {u: 'cam1C', d: 'cam2A', l: 'cam3' , r: 'cam2A' },
		    cam4A: {u: 'cam6' , d: 'cam4B', l: 'cam2A', r: 'cam6'  },
		    cam4B: {u: 'cam4A', d: 'cam4B', l: 'cam2B', r: 'cam4B' },
		    cam5 : {u: 'cam1B', d: 'cam1C', l: 'cam5' , r: 'cam1B' },
		    cam6 : {u: 'cam7' , d: 'cam4A', l: 'cam4A', r: 'cam6'  },
		    cam7 : {u: 'cam1B', d: 'cam6',  l: 'cam1B', r: 'cam7'  }
		}

		this.current = 'cam1A'
		this.view1A  = 'cam1A'

		//variables para capa 2
		this.view2A = 'cam2Al'
		this.view4B = 'cam4B'
		this.view = {
			cam1B : 0,
			cam2B : 0,
			cam3  : 0,
			cam5  : 0,
			cam1C : 0,
			cam4A : 0,
			cam4B : 0,
			cam7  : 0,	
		}
		
		this.rnd   = 0;

		this.flick = false //para camara parpadeante
		this.show  = false
		this.disabled  = false  //para mostrar capa1 (oculta la cocina)

		this.rnd   = 0
		this.paso  = 0

		this.current = "cam1A"
		this.old_cam = ""
		this.new_cam = ""
		this.dif_cam = ""
		this.fog     = false
		this.inifog  = false
		this.timefog = 5000

		this.foxrun  = {}
		for (let ix = 3; ix <= 31; ix++) {
			this.foxrun[ix] = new Image(`${cfg.path.img}run/${ix}.png`)
		}
		/*
		bol_luz = true;
		rep_luz = 0;
		*/

	},
	free : function () {
		//quita recursos ofi
		this.layer1 = null
		this.layer2 = null
		//--- 
	},
	change : function (direction) {
		this.dif_cam = this.current
		this.current = this.movs[this.current][direction]
		if (this.dif_cam != this.current) {
			sounds.sfxPlay('blip')
			oBars.stat = 1
		}
	},
	update: function () {
		if (this.inifog) {
			if (!this.fog) {
				this.fog = true
				gStatic.transp = colors.neutral
				sounds.sfxPlay('garble')
				Timer.reset(timers.fog)
			}
			this.inifog = false
		}
		if (this.show) {
			if (this.fog) {
				if (timers.fog >= this.timefog) {
					this.fog = false
					gStatic.transp = gStatic.transp2
				}
			}
			else {
				this.disabled = false
				this.flick    = false
				//evaluar cambio de camaras y posicion de animatronicos
				
				//CAM1A
				if (this.current == 'cam1A') {
					this.old_cam = this.view1A
					this.new_cam = this.old_cam
					if (Bonnie.pos == 'cam1A' && Chica.pos == 'cam1A' && Freddy.pos == 'cam1A') {
						if (scnOffice.hours >= 2) {
							this.new_cam = 'cam1A_alt'
						}
					}
					if (Bonnie.pos != 'cam1A' && Chica.pos == 'cam1A' && Freddy.pos == 'cam1A') {
						this.new_cam = 'cam1A_CF'
					}
					if (Bonnie.pos == 'cam1A' && Chica.pos != 'cam1A' && Freddy.pos == 'cam1A') {
						this.new_cam = 'cam1A_BF'
					}
					if (Bonnie.pos != 'cam1A' && Chica.pos != 'cam1A' && Freddy.pos == 'cam1A') {
						this.new_cam = 'cam1A_F1'
					}
					if (Bonnie.pos != 'cam1A' && Chica.pos != 'cam1A' && Freddy.pos != 'cam1A') {
						this.new_cam = 'cam1A_N'
					}
					//cargando a la nueva imagen si se ha cambiado algo
					if (this.old_cam != this.new_cam) {
						this.view1A = this.new_cam
						this.layer1[this.current] = null
						this.layer1[this.current] = new Image (`${cfg.path.img}cams/${this.new_cam}.png`)
					}
				}
				if (this.current == 'cam1B') {
					this.view.cam1B = 0
					if (Bonnie.pos != 'cam1B' && Chica.pos != 'cam1B' && Freddy.pos == 'cam1B') {
						this.view.cam1B = 5 // fredy
					}
					if (Chica.pos == 'cam1B') {
						if (Chica.D == 1) {
							this.view.cam1B = 3 // chica 1
						}
						else {
							this.view.cam1B = 4 // chica 2
						}
					}
					if (Bonnie.pos == 'cam1B' && Chica.pos != 'cam1B') {
						if (Bonnie.D == 1) {
							this.view.cam1B = 1 // bony 1
						}
						else {
							this.view.cam1B = 2 // bony 2
						}
					}
				}
				if (this.current == 'cam2A') {
					this.flick = true;
					this.view2A   = "cam2Al"
					if (Bonnie.pos == 'cam2A') {
						this.view2A   = "cam2Ab"
					}
				}
				if (this.current == 'cam2B') {
					if (Bonnie.pos == 'cam2B') {
						if (Game.night >= 4) {
							this.view.cam2B= 3 // bony 3
						}
						else {
							this.view.cam2B= 1 // bony 1
						}
					}
					else {
						this.view.cam2B= 0//analizar eventos posters
					}
				}
				if (this.current == 'cam3') {
					if (Bonnie.pos == "cam3") {
						this.view.cam3 = 1 // bony
					}
					else {
						this.view.cam3 = 0
					}
				}
				if (this.current == 'cam5') {
					if (Bonnie.pos == 'cam5') {
						if (Game.rndpic > 10) {
						//if (Game.rndpic < 10) { //for test
							this.view.cam5 = 1 // bony sombra
						}
						else {
							this.view.cam5 = 2 // bony mira cerca
						}
					}
					else {
						this.view.cam5 = 0
					}
				}
				if (this.current == 'cam1C') {

				}
				if (this.current == 'cam4A') {
					this.view.cam4A = 0;
					if (Chica.pos != 'cam4A' && Freddy.pos == 'cam4A') {
						this.view.cam4A = 3; // fredy
					}
					if (Chica.pos == 'cam4A') {
						if (Chica.D == 1) {
							this.view.cam4A = 1 // chica 1
						}
						else {
							this.view.cam4A = 2 // chica 2
						}
					}
				}
				if (this.current == 'cam4B') {
					this.view4B = 'cam4B'
					if (Chica.pos != 'cam4B' && Freddy.pos == 'cam4B') {
						this.view4B = 'cam4BF' // fredy
					}
					if (Chica.pos == 'cam4B') {
						this.view4B = 'cam4BC' // chica
					}
				}
				if (this.current == 'cam6') {
					this.disabled = true;
				}
				if (this.current == 'cam7') {
					this.view.cam7 = 0
					if (Chica.pos != 'cam7' && Freddy.pos == 'cam7') {
						this.view.cam7 = 3 // fredy
					}
					if (Chica.pos == 'cam7') {
						if (Chica.D == 1) {
							this.view.cam7 = 1 // chica 1
						}
						else {
							this.view.cam7 = 2 // chica 2
						}
					}
				}
				
						
				
				if (!this.disabled) {
					//vista de camara actual CAPA 1
					let imgLayer1
					if (this.current == 'cam4B') {
						imgLayer1 = this.layer1[this.view4B]
					}
					else {
						imgLayer1 = this.layer1[this.current]
					}
					imgLayer1.width  = 640
					imgLayer1.height = 448
					imgLayer1.filter = LINEAR
					imgLayer1.draw(0, 0)
					//vista de camara actual CAPA 2
					if (this.current == "cam2A") {
						this.rnd = Math.floor(Math.random() * 10) + 1 //nums 1 a 10
						if (this.rnd < 4) {
							this.layer1[this.view2A].width  = 240
							this.layer1[this.view2A].height = 382
							this.layer1[this.view2A].draw(276, 0)
						}
					}
					else {
						if (this.view[this.current] > 0) {
							let imgLayer2 = this.layer2[this.current][this.view[this.current]]
							imgLayer2.img.width  = imgLayer2.w
							imgLayer2.img.height = imgLayer2.h
							imgLayer2.img.draw (imgLayer2.x, imgLayer2.y)
						}
					}
				}
				else {
					fonts.printc(40, "-"+ langcfg.strings.disabled +"-")
					fonts.printc(60, langcfg.strings.audionly)
				}
			}
		}
		else {
			if (this.fog) {
				this.fog = false
				gStatic.transp = gStatic.transp2
			}
		}
				
	}
}