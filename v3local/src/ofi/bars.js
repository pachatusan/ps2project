import { colors } from "../global.js"

export const oBars = {
    init  : function () {
        this.bars = {
            i1: {
                n: 1,
                y1: 0,
                h1: 448,
            },
            i2: {
                n: 2,
                y1: 96,
                h1: 174,
                y2: 272,
                h1: 52,
            },
            i3: {
                n: 2,
                y1: 61,
                h1: 174,
                y2: 354,
                h2: 52,
            },
            i4: {
                n: 2,
                y1: 74,
                h1: 52,
                y2: 150,
                h2: 174,
            },
            i5: {
                n: 2,
                y1: 0,
                h1: 74,
                y2: 310,
                h2: 52,
            },
            i6: {
                n: 2,
                y1: 161,
                h1: 52,
                y2: 236,
                h2: 174,
            },
            i7: {
                n: 1,
                y1: 330,
                h1: 52,
            },
            i8: {
                n: 1,
                y1: 64,
                h1: 52,
            },
            i9: {
                n: 1,
                y1: 269,
                h1: 52
            }
        };
        this.stat = 0;
        this.show = false;
    },
    free  : function () {
        
    },
    update : function () {

        if (this.show) {
            if (this.stat > 0) {
                if (this.stat > 9) {
                    this.stat = 0;
                }
                else {
                    Draw.rect(0, this.bars['i'+this.stat].y1, 640, this.bars['i'+this.stat].h1, colors.white);
                    if (this.bars['i'+this.stat].n > 1)
                        Draw.rect(0, this.bars['i'+this.stat].y2, 640, this.bars['i'+this.stat].h2, colors.white);
                    this.stat++;
                }
            }
        }
        else {
            this.stat = 0
        }
    }
}