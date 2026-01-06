import { fonts, langcfg, timers } from "../global.js"
import { sounds } from "../sounds.js"
import { Game } from "../game.js"
import { scene } from "../classes/scene.js"
import { vOffice } from "../vars/office.js"
import { sprite } from "../classes/sprite.js"
import { spritex } from "../classes/spritex.js"
import { go } from "../classes/go.js"
import { goAnim } from "../classes/goanim.js"

export class scnOffice extends scene {
	init () {
		vOffice.init()
		
		this.spr = {
			buttonLeft  : new sprite ("ofi/btn_l", 4),
			buttonRight : new sprite ("ofi/btn_r", 4),
			doorLeft    : new sprite ("ofi/door_l", 7),
			doorRight   : new sprite ("ofi/door_r", 7),
			fan         : new sprite ("ofi/fan", 3),
			eyes        : new sprite ("ofi/fred_eye"),
			display     : new sprite ("ofi/p", 7),
			//energy      : new sprite ("ui/energy", 3),
			lightLeft   : new sprite ("ofi/light_l", 2),
			lightRight  : new sprite ("ofi/light_r", 2),
			background  : new sprite ("ofi/ofi", 2),
			jumpBonnie  : new sprite ("jumpscare/bonnie/", 11),
			jumpChica   : new sprite ("jumpscare/chica/", 16),
			jumpFoxy    : new sprite ("jumpscare/foxy/", 17),
			jumpFreddy  : new sprite ("jumpscare/freddy/", 31, 4),
			foxyRun     : new sprite ("foxyrun/", 31, 3),
			cams        : new sprite ("cams/cam", 42),
			icons       : new spritex (vOffice.icons, "cht/"),
			ui          : new spritex (vOffice.imgui, "ui/"),

		}
		this.gobs = {
			background  : new go (0, 0, this.spr.background),
			fan         : new goAnim (0, 194, this.spr.fan, false, 2),
			buttonLeft  : new go (0, 189, this.spr.buttonLeft),
			buttonRight : new go (0, 195, this.spr.buttonRight),
		}
		this.move_x()
		//tiempo y sobrevivencia
		this.atacked = false
		this.dead    = false
		this.seconds = 0
		this.hours   = 0
		//this.dawn    = false
		this.state   = 'normal'
		
	}
	update () {
		if (this.state == 'normal') { // si todavia no amanecio
			this.stateNormal()
		}
	}
	padL () {
		// ANALOG (L)
		if (Game.pad.lx > 50) {
			vOffice.of_x++
			if (Game.pad.lx > 90)
				vOffice.of_x+=3
			if (vOffice.of_x > 0)
				vOffice.of_x = 0
			this.move_x()
		}
		if (Game.pad.lx < -50) {
			vOffice.of_x--;
			if (Game.pad.lx < -90)
				vOffice.of_x-=3;
			if (vOffice.of_x < vOffice.of_max)
				vOffice.of_x = vOffice.of_max;
			this.move_x()
		}
	}
	move_x () {
		this.gobs.background.move_x(vOffice.of_x)
		this.gobs.fan.move_x(vOffice.of_x+399)
		this.gobs.buttonLeft.move_x(vOffice.of_x+11)
		this.gobs.buttonRight.move_x(vOffice.of_x+763)
	}
	stateNormal () {
		//Bonnie.update() // movimiento bonnie
		//oBattery.indicator = 1

		if (!this.atacked) { //si no esta en un ataque
			//boton (/\) para ver las camaras
			if (Game.pad.justPressed(Pads.TRIANGLE)) {
				/*
				if (oDisplay.state != 'movement') { // estado != moviendo oDisplay
					oDisplay.execEvent()
				}
				*/
			}
			//if (oDisplay.state == 'lowered') {//oDisplay abajo
				/*
				if (Game.pad.justPressed(Pads.SQUARE)) { //boton ([]) para las luces

					if (this.of_x >= -34) {
						oLights.state = (oLights.state=='left')?'off':'left'
					}
					if (this.of_x <= -130) {
						oLights.state = (oLights.state=='right')?'off':'right'             
					}
				}
				if (Game.pad.justPressed(Pads.CROSS)) { //boton (X) para las puertas
					if (this.of_x >= -34 && oDoors.state[0] != 'movement') {
						if (oDoors.state[0] == 'open' && Bonnie.pos == 'GYL') {
							sounds.sfxPlay('error')
						}
						else {
							oDoors.execEvent(0)
						}
					}
					if (this.of_x <= -130 && oDoors.state[1] != 'movement') {
						if (oDoors.state[1] == 'open' && Chica.pos == 'GYR') {
							sounds.sfxPlay('error')
						}
						else {
							oDoors.execEvent(1)
						}
					}
				}
				*/
				if (Game.pad.justPressed(Pads.L3)) {
					sounds.sfxPlay('party')// sonido de la nariz de Fredy
				}
				
				this.padL() //moverse en la oficina
			//}
		}

		/*
		if (oDisplay.state != 'elevated') { //si el Display no esta elevado
			oOffice.show  = true			
			oFan.show     = true
			oButtons.show = true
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
			gStatic.show = true
			oBars.show   = true
			oUI.show     = true
		}

		oIndicators.show = true //indicadores de noche y energia
		*/
	}
}