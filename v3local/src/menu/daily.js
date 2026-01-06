import { cfg } from "../global.js";
import { langcfg } from "../../lang/es.js";

export const oMenuDaily = {
    init  : function () {
        this.sprite = new Image(cfg.path.img + langcfg.sprites.daily);
        this.show   = false;
        this.end    = false;
        
        this.num   = 0;
        this.opac  = 0;
        this.regr  = false;
        this.segs  = 0;
        this.max   = 5;
    },
    free  : function () {
        this.sprite = null;
    },
    update : function () {      
        if (this.show) {
            this.num++;
            if (this.num >= 60) {
                this.num = 0;
                this.segs++;
            }
            if (this.segs >= this.max) {
                this.regr = true;
            }
            if (this.opac >= 128) {
                this.opac = 128;
            }
            
            this.sprite.color = Color.new(128, 128, 128, this.opac);
            this.sprite.draw(0,0);
            if (this.regr == false) {
                this.opac = this.opac + 2;
            }
            else {
                this.opac = this.opac - 1;
                if (this.opac <= 0) {
                    this.end = true;
                }
            }      
        }
    }
}