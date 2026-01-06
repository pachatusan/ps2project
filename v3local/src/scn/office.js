import { fonts, sounds, timers } from "../global.js"
import { Game } from "../game.js"
import { oDebug } from "../debug.js"
import { Xscream } from "../anims/xscream.js"
import { Bonnie } from "../anims/bonnie.js"
import { Chica } from "../anims/chica.js"
import { Foxy } from "../anims/foxy.js"
import { Freddy } from "../anims/freddy.js"
import { goldenFreddy } from "../anims/gfreddy.js"
import { oBattery } from "../ofi/battery.js"
import { oButtons } from "../ofi/buttons.js"
import { oCams } from "../ofi/cams.js"
import { oDisplay } from "../ofi/display.js"
import { oDoors } from "../ofi/doors.js"
import { oFan } from "../ofi/fan.js"
import { oFreddy } from "../ofi/freddy.js"
import { oIndicators } from "../ofi/indicators.js"
import { oLights } from "../ofi/lights.js"
import { oOffice } from "../ofi/office.js"
import { oUI } from "../ofi/ui.js"
import { oStatic } from "../static.js"
import { oBars } from "../ofi/bars.js"
import { langcfg } from "../../lang/es.js"

export const scnOffice = {
	init : function () {
		this.num   = 0
		this.rnd   = 0
		this.step  = 0
		this.ret   = 0
		//para posiciones del sprite de oficina
		this.of_x   = -82
		this.of_max = -164
		this.durat  =  1000/oDebug.nightspeed
	
		fonts.normal.scale = 0.9
		fonts.small.scale = 0.6;

		//tiempo y sobrevivencia
		this.atacked = false
		this.dead    = false
		this.seconds = 0
		this.hours   = 0
		//this.dawn    = false
		this.state   = 'normal'
		
		Xscream.initOffice()
		Bonnie.init()
		Chica.init()
		Foxy.init()
		Freddy.init()
		goldenFreddy.init()
		oBars.init()
		oBattery.init()
		oButtons.init()
		oCams.init()
		oDisplay.init()
		oDoors.init()
		oFan.init()
		oFreddy.init()
		oIndicators.init()
		oLights.init()
		oOffice.init()
		oUI.init()
		oStatic.pause = false
		oStatic.transp = oStatic.transp2
		//timers
		
		Timer.reset(timers.bony)
		Timer.reset(timers.xica)
		Timer.reset(timers.foxy)
		Timer.reset(timers.fre)
		Timer.reset(timers.secs)
		//sonido
		sounds.bgFiles.night = langcfg.sounds.bg.night1
		sounds.bgLoad('night')
		sounds.bgPlay()
	},
	free : function () {
		//quita recursos ofi
		/*Bonnie.free()
		Chica.free()
		Foxy.free()
		Freddy.free()
		goldenFreddy.free()*/
		//oBars.free()
		//oBattery.free()
		oButtons.free()
		oCams.free()
		oDisplay.free()
		oDoors.free()
		oFan.free()
		oFreddy.free()
		oIndicators.free()
		oLights.free()
		oOffice.free()
		oUI.free()
		Xscream.free()
		//--- 
	},
	timeEvents : function () {
		if (Timer.getTime(timers.secs) >= this.durat) {
			oBattery.decrease(); //quitar el consumo de la bateria
			this.seconds++;
			if (this.seconds >= 90) { //las horas duran 90 ciclos
				this.hours++;
				this.seconds = 0
				if (this.hours == 2) {
					Bonnie.level++
				}
				if (this.hours == 3) {
					Bonnie.level++
					Chica.level++
					Foxy.level++
				}
				if (this.hours == 4) {
					Bonnie.level++
					Chica.level++
					Foxy.level++
				}
			}
			
			Bonnie.A = Math.floor(Math.random() * 2) + 1 //nums 1 a 2
			Chica.A  = Math.floor(Math.random() * 2) + 1
			Freddy.A = Math.floor(Math.random() * 2) + 1

			Timer.reset(timers.secs)
			oUI.alter = !oUI.alter //luz roja de la camara
		}
		//** TIMERS ANIMATRONICS */
		if (Timer.getTime(timers.bony) >= this.time) {// timer bonnie
			Bonnie.think();
			Timer.reset(timers.bony);
		}
		if (this.hours >= 6 && oBattery.energy > 0) {
			this.state = 'dawn' //amanece si la hora llega a 6 y hay energia
		}
	},
	initDark () {
		this.state    = 'powerdown'
		oLights.state = 'off' //apagar las luces
		oOffice.view  = 'dark' //cambia la vista de la oficina a oscuro
		//cargar sonido y reproducir
		sounds.bgPause()
		sounds.bgLoad('powerdown')
		sounds.bgPlay(false)
		//iniciar variables
		this.step  = 1
		this.num = 0
		this.rnd = 1
		Timer.reset(timers.end) //inicia timer para fin
	},
	update: function () {
		//todo invisible al iniciar
		oFreddy.show     = false
		oOffice.show     = false
		oDoors.show      = false
		oFan.show        = false
		oButtons.show    = false
		oCams.show       = false
		oStatic.show     = false
		oCams.show       = false
		oUI.show         = false
		oIndicators.show = false

		this.timeEvents()

		if (oBattery.energy <= 0 && this.state == 'normal') { //al irse la energia y no amanecio
			this.initDark()
		}

		if (this.state == 'powerdown') {//ya esta apagado y no amanecio
			if (oDisplay.state == 'elevated') {
				oDisplay.execEvent()
			}
			if (oDoors.state[0] == 'closed') {
				oDoors.execEvent(0)
			}
			if (oDoors.state[1] == 'closed') {
				oDoors.execEvent(1)
			}
			//eventos timer para fin
			if (Timer.getTime(timers.end) >= 19670 && this.step == 1) {
				this.step++; //paso = 2
			}
			if (Timer.getTime(timers.end) >= 39125 && this.step == 2) {
				this.step++; //paso = 3
				this.num = 0;
			}
			if (Timer.getTime(timers.end) >= 39570 && this.step == 3) {
				this.step++; //paso = 4
			}
			if (Timer.getTime(timers.end) >= 59740 && this.step == 4) {
				this.step++; //paso = 5
			}
		}
		if (this.state == 'dawn') {//si amanecio
			sounds.bgPause()
			this.free()
			Game.scene = 'Dummy'
			//Game.scene = 'Dawn'
		}
		else if (this.state == 'powerdown' && this.step == 5) { //si no hay energia y se acabo el tiempo
			sounds.bgPause()
			this.free();
			Game.scene = 'FScream'
			//Game.scene = 'Scream';
		}
		else { // si todavia no amanecio
			Bonnie.update() // movimiento bonnie
			oBattery.indicator = 1
			//boton (/\) para ver las camaras
			if (Game.pad.justPressed(Pads.TRIANGLE) && this.state == 'normal') {
				if (oDisplay.state != 'movement') { // estado != moviendo oDisplay
					oDisplay.execEvent()
				}
			}
			if (oDisplay.state == 'lowered') {//oDisplay abajo
				if (this.state == 'normal') {//si hay energia
					if (oLights.state!='off') {
						// dada la naturaleza de los audios en adp no habra sonido permanente
					}
					if (Game.pad.justPressed(Pads.SQUARE)) { //boton ([]) para las luces
						if (this.of_x >= -34) {
							oLights.state = (oLights.state=='left')?'off':'left'
						}
						if (this.of_x <= -130) {
							oLights.state = (oLights.state=='right')?'off':'right'             
						}
					}
					if (Game.pad.justPressed(Pads.CROSS)) { //boton (X) para las puertas
						if (this.of_x >= -34 && oDoors.state[0] != 'movement') { //estado 1=moviendo puerta
							oDoors.execEvent(0)
						}
						if (this.of_x <= -130 && oDoors.state[1] != 'movement') {
							oDoors.execEvent(1)
						}
					}
					if (Game.pad.justPressed(Pads.L3)) {
						sounds.sfxPlay('party', 7)// sonido de la nariz de Fredy
					}
				}
				//codigos para moverse en la oficina
				// ANALOG (L)
				if (Game.pad.lx > 50) {
					this.of_x++;
					if (Game.pad.lx > 90)
						this.of_x+=3;           
					if (this.of_x > 0)
						this.of_x = 0;
				
				}
				if (Game.pad.lx < -50) {
					this.of_x--;
					if (Game.pad.lx < -90)
						this.of_x-=3;
					if (this.of_x < this.of_max)
						this.of_x = this.of_max;
				}
			}

			if (oDisplay.state != 'elevated') { //si el Display no esta elevado
				oOffice.show  = true
				if (this.state == 'normal') { //si hay energia					
					oFan.show     = true
					oButtons.show = true
					//oLights.show = true
				}
				else if (this.state == 'powerdown'){ //si no hay energia
					if (this.step == 2) { //fredy ojitos
						oFreddy.show = true
					}
					if (this.step == 3) {//parpadeo
						this.num++;
						if (this.num == 4) {         
							this.num = 0;
						}
						if (this.num <= 2) {
							oOffice.show = false
						}
					}
					if (this.step > 3) {
						oOffice.show = false
					}
				}
				oDoors.show = true;
			}

			if (oDisplay.state == 'elevated') { //ver camaras
				oBattery.indicator++ //oDisplay.state consumo de bateria
				oLights.state = 'off' //luces apagadas
				if (Game.pad.justPressed(Pads.DOWN)) {
					oCams.change('d')
				}
				if (Game.pad.justPressed(Pads.UP)) {
					oCams.change('u')
				}
				if (Game.pad.justPressed(Pads.LEFT)) {
					oCams.change('l')
				}
				if (Game.pad.justPressed(Pads.RIGHT)) {
					oCams.change('r')
				}
				
				oCams.show   = true 
				oStatic.show = true
				oCams.show   = true
				oBars.show   = true
				oUI.show     = true
			}

			//ui
			if (this.state = 'normal') { //si hay energia
				oIndicators.show = true
			}
			//mostrar objetos
			oOffice.update()
			oFan.update()
			oButtons.update()
			oLights.update()
			oDoors.update()
			oDisplay.update()
			oCams.update()
			oStatic.update()
			oBars.update()
			oUI.update()
			oIndicators.update()
			oFreddy.update()
		}
	}
}