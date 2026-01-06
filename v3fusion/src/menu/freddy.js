import { mSprites } from "./sprites.js";

export const mFreddy = {
	init  : function () {
		this.offset_x = 256
		this.sprites  = mSprites.images.freddy
		this.ret   = 0
		this.rnd   = 0
		this.pause = false
		this.show  = true
	},
	update : function () {
		if (this.show) {
			if (!this.pause) {
				this.ret++;
				if (this.ret == 2) {
					this.rnd = Math.floor(Math.random() * 100);
					this.ret = 0;
				}
			}
			if (this.rnd < 97) {
				this.sprites[0].draw(this.offset_x, 0);
			}
			else {
				this.sprites[this.rnd].draw(this.offset_x, 0);
			}
		}
	}
}