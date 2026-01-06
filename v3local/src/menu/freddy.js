import { cfg } from "../global.js";

export const oMenuFreddy = {
    init  : function () {
        this.offset_x = 256;
        this.sprites = {
            0  : new Image(cfg.path.img + "menu/intro1.png"),
            97 : new Image(cfg.path.img + "menu/intro2.png"),
            98 : new Image(cfg.path.img + "menu/intro3.png"),
            99 : new Image(cfg.path.img + "menu/intro4.png"),
        };
        this.ret  = 0;
        this.rnd  = 0;
        this.pause = false;
        this.show  = true;
    },
    free  : function () {
        this.sprites = null;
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