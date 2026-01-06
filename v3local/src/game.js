import { cfg, fonts, sounds } from './global.js'
import { scnMenu } from './scn/menu.js'
import { scnNight } from './scn/night.js'
import { scnOffice } from './scn/office.js'
import { scnFScream } from './scn/fscream.js'
import { scnDummy } from './scn/dummy.js'
import { oStatic } from './static.js'
import { Xscream } from './anims/xscream.js'
import { oDebug } from './debug.js'

export const Game = {
    scenes : {
        Menu    : scnMenu,
        Night   : scnNight,
        Office  : scnOffice,
        FScream : scnFScream,
        Dummy   : scnDummy,
    },
    init : function() {
        //this.scene    = 'Menu'
        //this.scene    = 'Office'
        this.scene    = 'FScream'
        this.previous = ''
        this.night    = 1
        this.rndpic   = 0
        this.movewho  = 0
        this.pad      = Pads.get(0)
        Xscream.init()
        oDebug.init()
        fonts.init()
        sounds.init()
        oStatic.init()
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
