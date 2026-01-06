import { go } from "../classes/go.js"

export class goTsinglebar extends go {
	init () {
		this.y     = -20
		this.kolor = Color.new(128, 128, 128, 40)
		this.ret   = 2
	}
	update () {
		this.count++;
		if (this.count == this.ret) {
			this.count = 0
			this.y++;
			if (this.y > 448) {
				this.y = -20;
			}
		}
	}
	draw () {
		Draw.rect (0, this.y, 640, 20, this.kolor);
	}
}