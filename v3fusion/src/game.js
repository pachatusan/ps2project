import { cfg, langcfg, fonts } from './global.js'
import { sounds } from './sounds.js'
import { es } from '../lang/es.js'
import { scnMenu } from './scn/menu.js'
import { scnNight } from './scn/night.js'
import { scnOffice } from './scn/office.js'
import { scnFScream } from './scn/fscream.js'
import { scnDawn } from './scn/dawn.js'
import { scnDead } from './scn/dead.js'
import { scnDummy } from './scn/dummy.js'
import { gStatic } from './static.js'
import { Xscream } from './anims/xscream.js'
import { oDebug } from './debug.js'

export const Game = {
	scenes : {
		Menu    : scnMenu,
		Night   : scnNight,
		//Office  : scnOffice,
		FScream : scnFScream,
		Dawn    : scnDawn,
		Dead    : scnDead,
		Dummy   : scnDummy,
	},
	init : function() {
		//this.scene    = 'Dummy'
		//this.scene    = 'Office'
		this.scene    = 'Menu'
		this.previous = ''
		this.night    = 1
		this.rndpic   = 0
		this.movewho  = 0
		this.pad      = Pads.get(0)
		// TEMPORAL
		langcfg.strings = es.strings
		langcfg.sprites = es.sprites
		langcfg.sounds  = es.sounds
		//
		Xscream.init()
		oDebug.init()
		fonts.init()
		sounds.init()
		gStatic.init()
	},
	loop : function () {
		while(true){
			this.pad.update()
			if (this.scene != this.previous) {
				this.previous = this.scene
				this.scenes[this.scene].init()
			}
			Screen.clear()
			
			this.scenes[this.scene].update()
		
			if (cfg.debug) {
				oDebug.update()
			}
			Screen.flip()
		}
	}
}
