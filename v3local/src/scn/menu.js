import { sounds } from "../global.js"
import { Game } from "../game.js"
import { oStatic } from "../static.js"
import { oMenuBar } from "../menu/bar.js"
import { oMenuBars } from "../menu/bars.js"
import { oMenuDaily } from "../menu/daily.js"
import { oMenuFreddy } from "../menu/freddy.js"
import { oMenuTexts } from "../menu/texts.js"

export const scnMenu = {
    init  : function () {
        oMenuBar.init()
        oMenuBars.init()
        oMenuDaily.init()
        oMenuFreddy.init()
        oMenuTexts.init()
        oStatic.transp = oStatic.transp1
        
        sounds.bgLoad('intro')
        sounds.sfxPlay('static', 2)
        sounds.bgPlay(true)

        this.step    = 1
        this.current = 0
        this.channel = 3

    },
    free  : function () {
        oMenuBar.free()
        oMenuBars.free()
        oMenuDaily.free()
        oMenuFreddy.free()
        oMenuTexts.free()

        sounds.bgPause()

        Game.scene = "Night"

    },
    swapchannel : function() {
        this.channel = (this.channel==3) ? 4 : 3
    },
    update : function () {
        if (this.step == 1) {    
            if (Game.pad.justPressed(Pads.UP)) {
                this.current--;
                this.swapchannel()
                sounds.sfxPlay('blip', this.channel)
            }
            if (Game.pad.justPressed(Pads.DOWN)) {
                this.current++;
                this.swapchannel()
                sounds.sfxPlay('blip', this.channel)
            }
            if (this.current < 0) {
                this.current = 1;
            }
            if (this.current > 1) {
                this.current = 0;
            }
            if (Game.pad.justPressed(Pads.CROSS) || Game.pad.justPressed(Pads.START)) {
                this.step=2;
                oStatic.pause = true;
                oMenuFreddy.pause = true;
                oMenuBar.show   = false;
                oMenuBars.show  = false;
                oMenuDaily.show = true;
            }    
        }
        if (this.step == 2) {
            if (oMenuDaily.regr) {
                this.step = 3;
                oMenuFreddy.show = false;
                oMenuTexts.show =false;
                oStatic.show = false;
            }
        }
        if (oMenuDaily.end) {
            this.free();
        }
        else {
            oMenuFreddy.update();
            oStatic.update();
            oMenuBar.update();
            oMenuBars.update();
            oMenuTexts.update();
            oMenuDaily.update();
        }
    }
}