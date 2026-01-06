import { sounds } from "../sounds.js"
import { Game } from "../game.js"
import { gStatic } from "../static.js"
import { mSprites } from "../menu/sprites.js"
import { mBar } from "../menu/bar.js"
import { mBars } from "../menu/bars.js"
import { mDaily } from "../menu/daily.js"
import { mFreddy } from "../menu/freddy.js"
import { mTexts } from "../menu/texts.js"

export const scnMenu = {
	init  : function () {
		mSprites.load()
		mBar.init()
		mBars.init()
		mFreddy.init()
		mDaily.init()
		mTexts.init()
		gStatic.transp = gStatic.transp1

		sounds.bgLoadPlay('intro')
		sounds.sfxPlay('static')

		this.step    = 1
		this.current = 0
		this.channel = 3

	},
	free  : function () {
		mSprites.unload()
		sounds.bgPause()
		Game.scene = "Night"
	},
	update : function () {
		if (this.step == 1) {    
			if (Game.pad.justPressed(Pads.UP)) {
				this.current--
				sounds.sfxPlay('blip')
			}
			if (Game.pad.justPressed(Pads.DOWN)) {
				this.current++
				sounds.sfxPlay('blip')
			}
			if (this.current < 0) {
				this.current = 1
			}
			if (this.current > 1) {
				this.current = 0
			}
			if (Game.pad.justPressed(Pads.CROSS) || Game.pad.justPressed(Pads.START)) {
				this.step=2;
				gStatic.pause = true
				mFreddy.pause = true
				mBar.show   = false
				mBars.show  = false
				mDaily.show = true
			}
		}
		if (this.step == 2) {
			if (mDaily.regr) {
				this.step = 3;
				mFreddy.show = false
				mTexts.show  = false
				gStatic.show = false
			}
		}
		if (mDaily.end) {
			this.free();
		}
		else {
			mFreddy.update()
			gStatic.update()
			mBar.update()
			mBars.update()
			mTexts.update()
			mDaily.update()
		}
	}
}