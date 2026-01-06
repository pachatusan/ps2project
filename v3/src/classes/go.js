export class go {
	constructor (x=0, y=0, spr=null, trasp=false, ret = 0) {
		this.x = x
		this.y = y
		this.spr = spr
		this.show = true
		this.pause = false
		this.trasp = trasp
		this.kolor = Color.new(128, 128, 128, 50);
		this.opac  = 0
		this.rnd   = 0
		this.idx   = 0
		this.type  = 'plus'
		this.count = 0
		this.ret   = ret
		this.fad   = false
		this.fstep = 'up'
		this.init()
	}
	init () {}
	update () {}
	draw () {
		if (this.spr != null) {
			if (this.trasp) {
				this.spr.getImage(this.idx).color = this.kolor
			}
			if (this.fad) {
				this.fadeColor()
				this.kolor = Color.new(128, 128, 128, this.opac)
				this.spr.getImage(this.idx).color = this.kolor
			}
			this.spr.getImage(this.idx).draw(this.x, this.y)
		}
	}
	move_x(xj) {
		this.x = xj
	}
	afterDraw () {}
	drawGO () {
		if (this.show) {
			this.draw()
		}
	}
	hidden () {
		this.trasp = true
		this.kolor = Color.new(128, 128, 128, 0)
	}
	fade() {
		this.trasp = false
		this.fad   = true
	}
	fadeColor() {
		if (this.fstep == 'up') {
			this.opac++
			if (this.opac >= 128) {
				this.opac  = 128;
				this.fstep = 'down'
				this.fad   = false
			}
		}
		else {
			this.opac--
			if (this.opac <= 0) {
				this.opac  = 0;
				this.fstep = 'up'
				this.fad   = false
			}
		}
	}
}