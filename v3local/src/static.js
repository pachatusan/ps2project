import { cfg } from "./global.js";

export const oStatic = {
    init  : function () {
        this.num = 1;
        this.ret = 0;
        this.offset1 = 150;
        this.offset2 = 300;
        this.transp1 = Color.new(128, 128, 128, 50);
        this.transp2 = Color.new(128, 128, 128, 30);
        this.transp  = this.transp1
        this.sprites = {
            1: new Image(cfg.path.img + "menu/stat1.png", VRAM),
            2: new Image(cfg.path.img + "menu/stat2.png", VRAM),
            3: new Image(cfg.path.img + "menu/stat3.png", VRAM),
        };
        this.pause = false;
        this.show  = true;
    },
    free  : function () {
        
    },
    update : function () {
        if (this.show) {
            if (!this.pause) {
                this.ret++;
                if (this.ret == 5) {
                    this.ret = 0;
                    this.num++;
                    if (this.num == 4) {
                        this.num = 1;
                    }
                }
            }
            //dibujar imagenes de estatica
            this.sprites[this.num].color = this.transp;
            this.sprites[this.num].draw(0, 0);
            this.sprites[this.num].draw(0, this.offset1);
            this.sprites[this.num].draw(0, this.offset2);
        }   
    }
}