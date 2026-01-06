import { cfg, sounds } from "../global.js";

export const Xscream = {
    init: function (){
        this.numsprites = {
            freddy2 : 21,
            bonnie  : 11,
            chica   : 16,
            foxy    : 17,
            freddy  : 31
        },
        this.freddy2 = {}
        this.bonnie  = {}
        this.chica   = {}
        this.foxy    = {}
        this.freddy  = {}
        this.ret     = 0
        this.maxspr  = 0
        this.num     = 0
        this.x       = 0
        this.name    = ''
        this.repeat  = false
    },
    free: function () {
        this.freddy2 = {}
        this.bonnie  = {}
        this.chica   = {}
        this.foxy    = {}
        this.freddy  = {}
    },
    loadSprites : function (anim) {
        let max = this.numsprites[anim]
        let ini = 1
        if (anim == 'freddy')
            ini = 4
        for (let ix = ini; ix <= max; ix++) {
            this[anim][ix] = new Image(`${cfg.path.img}jumpscare/${anim}/${ix}.png`)
        }
        this.ended   = false
        this.playing = false
    },
    initOffice : function () {
        this.loadSprites('bonnie')
        this.loadSprites('chica')
        this.loadSprites('foxy')
        this.loadSprites('freddy')
    },
    initDark : function () {
        this.loadSprites('freddy2')
    },
    play : function (anim) {
        if (this.playing == false && this.ended == false) {
            this.playing = true
            this.maxspr  = this.numsprites[anim]
            this.num     = 1
            this.name    = anim
            this.x       = 0
            this.width   = 640
            this.height  = 448
            if (anim == 'bonnie' || anim == 'chica') {
                this.repeat = true
            }
            Sound.setVolume(255, 14)
            sounds.sfxPlay('scream', 14)
        }
    },
    update: function () {
        if (this.playing) {
            this.ret++
            this[this.name][this.num].width  = this.width
            this[this.name][this.num].height = this.height
            this[this.name][this.num].draw(this.x, 0)
            
            if (this.ret == 2) {
                this.ret = 0
                this.num++
                if (this.num > this.maxspr ) {
                    if (this.repeat) {
                        this.num = 1
                        this.repeat = false
                    }
                    else {
                        this.ended   = true
                        this.playing = false
                        Sound.setVolume(0, 14)
                    }
                }
            }
        }
    }
}