export const cfg = {
    version : '0.4',
    status  : 'Alpha',
    path    : {
        img : 'assets/img/',
        sfx : 'assets/sfx/',
        bg  : 'assets/bg/',
        fnt : 'assets/font/',
    },
    lang    : 'es',
    debug   : true,
}

export const colors = {
    white   : Color.new(255, 255, 255),
    black   : Color.new(0, 0, 0),
    red     : Color.new(255, 0, 0),
    grey    : Color.new(62, 62, 62),
    green   : Color.new(116, 176, 0),
    neutral : Color.new(128, 128, 128, 255),
}

/*
const trsp0  = Color.new(128, 128, 128, 100);
const trsp1  = Color.new(128, 128, 128, 50);
*/

export const fonts = {
    debug   : new Font(),
    title   : new Font(),
    footer  : new Font(),
    normal  : new Font(`${cfg.path.fnt}/perfectdos.ttf`),
    small   : new Font(`${cfg.path.fnt}/perfectdos.ttf`),
    init    : function () {
        this.debug.color = Color.new(128, 0, 255)
        this.debug.scale = (0.4)
        this.title.color   = colors.white
        this.title.scale   = 1
        this.footer.color  = colors.white
        this.footer.scale  = (0.5)
        this.normal.color  = colors.white
        this.small.color   = colors.white
    }
}

export const sounds = {
    bgFiles : {
        intro     : 'intro/remaster.wav',
        powerdown : 'office/powerdown.wav',
        dawn      : 'end/dawn.wav',
        night     : '',
        //xscream   : 'end/scream.wav',
    },
    //bgSound : null,
    //bgCurrent : '',
    bgLoad : function (iden) {
        if (iden != this.previous) {
            if (this.previous != '') {
                
            }
            this.previous = iden
        }
        this.bgCurrent = this.bgFiles[iden]
        this.bgSound   = Sound.load(cfg.path.bg + this.bgCurrent)
    },
    bgPlay : function (repeat = false) {
        Sound.play(this.bgSound, 1)
        Sound.repeat(repeat)
    },
    bgPause : function() {
        Sound.pause(this.bgSound)
    },
    init : function(){
        this.previous = ''
        this.sfx = {
            blip   : Sound.load(cfg.path.sfx + 'blip.adp'),
            door   : Sound.load(cfg.path.sfx + 'door.adp'),
            error  : Sound.load(cfg.path.sfx + 'error.adp'),
            garble : Sound.load(cfg.path.sfx + 'garble.adp'),
            lights : Sound.load(cfg.path.sfx + 'lights.adp'),
            party  : Sound.load(cfg.path.sfx + 'party.adp'),
            put    : Sound.load(cfg.path.sfx + 'put.adp'),
            scare  : Sound.load(cfg.path.sfx + 'scare.adp'),
            static : Sound.load(cfg.path.sfx + 'static.adp'),
            steps  : Sound.load(cfg.path.sfx + 'steps.adp'),
            scream : Sound.load(cfg.path.sfx + 'xscream.adp'),
        }
    },
    sfxPlay : function (iden, ch) {
        Sound.play(this.sfx[iden], ch)
    }
}

export const timers = {
	secs : Timer.new(),
	end  : Timer.new(),
	bony : Timer.new(),
	xica : Timer.new(),
	fred : Timer.new(),
	foxy : Timer.new(),
    light: Timer.new(),
}
export const pos = {
    Bonnie : 'cam1A',
    Chica  : 'cam1A',
    Foxy   : 'cam1C',
    Freddy : 'cam1A',
}
export const levels = {
    1 : {
        Bonnie : 0,
        Chica  : 0,
        Foxy   : 0,
        Freddy : 0,
    },
    2 : {
        Bonnie : 0,
        Chica  : 0,
        Foxy   : 0,
        Freddy : 0,
    },
    3 : {
        Bonnie : 0,
        Chica  : 0,
        Foxy   : 0,
        Freddy : 0,
    },
    4 : {
        Bonnie : 0,
        Chica  : 0,
        Foxy   : 0,
        Freddy : 0,
    },
    5 : {
        Bonnie : 0,
        Chica  : 0,
        Foxy   : 0,
        Freddy : 0,
    },
    6 : {
        Bonnie : 0,
        Chica  : 0,
        Foxy   : 0,
        Freddy : 0,
    },
    7 : {
        Bonnie : 0,
        Chica  : 0,
        Foxy   : 0,
        Freddy : 0,
    },
}