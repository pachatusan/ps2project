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
export const langcfg = {
	strings : null,
	sprites : null,
	sounds  : null,
}
export const colors = {
	white   : Color.new(255, 255, 255),
	black   : Color.new(0, 0, 0),
	red     : Color.new(255, 0, 0),
	grey    : Color.new(62, 62, 62),
	green   : Color.new(116, 176, 0),
	neutral : Color.new(128, 128, 128, 255),
}

export const fonts = {
	debug   : new Font(),
	title   : new Font(),
	footer  : new Font(),
	normal  : new Font(`${cfg.path.fnt}/perfectdos.ttf`),
	small   : new Font(`${cfg.path.fnt}/perfectdos.ttf`),
	init    : function () {
		this.debug.color   = Color.new(128, 0, 255)
		this.debug.scale   = (0.4)
		this.title.color   = colors.white
		this.title.scale   = 1
		this.footer.color  = colors.white
		this.footer.scale  = (0.5)
		this.normal.color  = colors.white
		this.small.color   = colors.white
	},
	printc : function (y, str) {
		this.normal.print (
			320 - this.normal.getTextSize(str).width/2,	y, str
		)
	}
}

export const timers = {
	secs : Timer.new(),
	end  : Timer.new(),
	bony : Timer.new(),
	xica : Timer.new(),
	fred : Timer.new(),
	foxy : Timer.new(),
	foxy2: Timer.new(),
	light: Timer.new(),
	fan  : Timer.new(),
	fog  : Timer.new(),
	atmos: Timer.new(),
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
export const settings = {
	inverseJoy : true,
	allowCalls : true,
	//dont need to be a hacker with this cheats
	uPower     : false,
	fastNight  : false,
	radarMap   : false,
	nerfFoxy   : false,
}