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
			fan    : Sound.load(cfg.path.sfx + 'fan.adp'),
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