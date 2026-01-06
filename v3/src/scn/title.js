import { langcfg, timers } from "../global.js"
import { sounds } from "../sounds.js"
import { Game } from "../game.js"
import { scene } from "../classes/scene.js"
import { sprite } from "../classes/sprite.js"
import { go } from "../classes/go.js"
import { goAnim } from "../classes/goanim.js"
import { goTbackground } from "../go/tbackground.js"
import { goTsinglebar } from "../go/tsinglebar.js"
import { goTbars } from "../go/tbars.js"
import { goTtexts } from "../go/ttexts.js"
import { oDebug } from "../debug.js"
import { vTitle } from "../vars/title.js"

export class scnTitle extends scene {
	init () {
		this.spr  = {
			daily : new sprite (langcfg.sprites.daily),
			back  : new sprite ("title/intro", 4),
			stat  : new sprite ("title/stat", 3)
		}
		this.gobs = {
			backg : new goTbackground(256, 0, this.spr.back, false, 3),
			stat1 : new goAnim (0, 0, this.spr.stat, true, 3),
			stat2 : new goAnim (0, 150, this.spr.stat, true, 3),
			stat3 : new goAnim (0, 300, this.spr.stat, true, 3),
			bar   : new goTsinglebar(),
			bars  : new goTbars(),
			texts : new goTtexts(),
			daily : new go (0, 0, this.spr.daily)
		}

		this.gobs.daily.show = false
		this.gobs.daily.hidden()
		
		sounds.bgLoadPlay('intro')
		sounds.sfxPlay('static')
		this.step    = 1
		this.next    = "Night"
		vTitle.init()
	
	}
	update () {
		if (this.step == 1) {    
			if (Game.pad.justPressed(Pads.UP)) {
				vTitle.current--
				sounds.sfxPlay('blip')
			}
			if (Game.pad.justPressed(Pads.DOWN)) {
				vTitle.current++
				sounds.sfxPlay('blip')
			}
			if (vTitle.current < 0) {
				vTitle.current = 1
			}
			if (vTitle.current > 1) {
				vTitle.current = 0
			}
			if (Game.pad.justPressed(Pads.CROSS) || Game.pad.justPressed(Pads.START)) {
				this.step=2;
				this.gobs.stat1.pause = true
				this.gobs.stat2.pause = true
				this.gobs.stat3.pause = true
				this.gobs.backg.pause = true
				this.gobs.bar.show    = false
				this.gobs.bars.show   = false
				this.gobs.daily.show  = true
				this.gobs.daily.fade()
			}
		}
		if (this.step == 2) {
			if (!this.gobs.daily.fad) {
				this.step = 3;
				this.gobs.backg.show = false
				this.gobs.texts.show = false
				this.gobs.stat1.show = false
				this.gobs.stat2.show = false
				this.gobs.stat3.show = false
				Timer.reset(timers.secs)
			}
		}
		if (this.step == 3) {
			if (Timer.getTime(timers.secs) >= 6000000) {
				this.step = 4
				this.gobs.daily.fade()
			}
		}
		if (this.step == 4) {
			if (!this.gobs.daily.fad) {
				this.nextScene()
			}
		}
	}
	afterDraw () {
		oDebug.msg1 = "daily fad: " + this.gobs.daily.fad + " Timer secs: " + Timer.getTime(timers.secs)
	}
}