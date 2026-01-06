import { cfg } from "./global.js"
// sound manager
// abstracts many parts related to sound, simplifying the code in the other modules
export const sounds = {
	//background configs
	bgFiles : {
		intro     : {
			file: 'intro/remaster.wav',
			loop: true
		},
		powerdown : {
			file: 'office/powerdown.wav',
			loop: false
		},
		dawn      : {
			file: 'end/dawn.wav',
			loop: false
		},
		night     : {},
		ambient   : {
			file: 'office/ambient.wav',
			loop  : true
		},
		pirate    : {},
		circus    : {},
		musicbox  : {},
		darkness  : {}
	},
	//fx configs
	cfx : {
		blip   : {
			type    : '3',
			channels: [11, 12, 13],
			current : 0
		},
		door   : {
			type    : '3',
			channels: [11, 12, 13],
			current : 0
		},
		error  : {
			type    : '1',
			channel : 18
		},
		fan    : {
			type    : '2',
			channels: [3, 4] ,
			current : 0,
			time    : 4900 //4927
		},
		garble : {
			type   : '1',
			channel: 16
		},
		lights : {
			type    : '2',
			channels: [5, 6] ,
			current : 0,
			time    : 4900 //4927
		},
		party  : {
			type    : '7',
			channel : 18
		},
		put    : {
			type    : '2',
			channels: [8, 9] ,
			current : 0
		},
		scare  : {
			type   : '1',
			channel: 10
		},
		scream : {
			type   : '1',
			channel: 14
		},
		static : {
			type   : '1',
			channel: 2
		},
		steps  : {},
	},
	//fx sounds
	sfx : {},
	// background functions
	bgLoad : function (iden) {
		this.current   = iden
		this.bgCurrent = this.bgFiles[iden].file
		this.bgSound   = Sound.load(cfg.path.bg + this.bgCurrent)
	},
	bgPlay : function () {
		Sound.play(this.bgSound, 1)
		Sound.repeat(this.bgFiles[this.current].loop)
	},
	bgLoadPlay: function (iden) {
		this.bgLoad(iden)
		this.bgPlay()
	},
	bgPause : function() {
		Sound.pause(this.bgSound)
	},
	init : function(){
		for (var clave in this.cfx) {
			this.sfx[clave] = Sound.load(cfg.path.sfx + clave + '.adp')
		}
	},
	//fx functions
	sfxPlay : function (iden) {
		var ch = 0
		switch(this.cfx[iden].type) {
			case '3':
				this.cfx[iden].current++
				if (this.cfx[iden].current > 2) {
					this.cfx[iden].current = 0
				}
				ch = this.cfx[iden].channels[this.cfx[iden].current]
				break
			case '2':
				this.cfx[iden].current = (this.cfx[iden].current==0) ? 1 : 0
				ch = this.cfx[iden].channels[this.cfx[iden].current]
				break
			default:
				ch = this.cfx[iden].channel
		}
		Sound.play(this.sfx[iden], ch)
	},
	sfxMute : function (iden) {
		this.sfxVol(iden, 0)
	},
	sfxUnmute : function (iden) {
		this.sfxVol(iden, 255)
	},
	sfxInit: function(iden) {
		Timer.reset(timers[iden])
		sounds.sfxPlay(iden)
	},
	sfxLoop: function(iden) {
		if (Timer.getTime(timers[iden]) >= this.cfx[iden].time) {
			sounds.sfxPlay(iden)
			Timer.reset(timers[iden])
		}
	},
	
	sfxVol : function (iden, vol) {
		if(this.cfx[iden].type == '1') {
			Sound.setVolume(vol, this.cfx[iden].channel)
		}
		else {
			this.cfx[iden].channels.forEach(element => {
				Sound.setVolume(vol, element)
			});
		}
	},
	oldsfxPlay : function (iden, ch) {
		Sound.play(this.sfx[iden], ch)
	}
}