export const oMenuBars = {
    init  : function () {
        this.transp = Color.new(128, 128, 128, 30);
        this.bars = {
            1: {
                n: 1,
                y1: 113,
                h1: 22,
            },
            2: {
                n: 1,
                y1: 292,
                h1: 16,
            },
            3: {
                n: 3,
                y1: 22,
                h1: 18,
                y2: 63,
                h2: 4,
                y3: 290,
                h3: 46,
            },
            4: {
                n: 2,
                y1: 128,
                h1: 72,
                y2: 218,
                h2: 8,
            },
            5: {
                n: 3,
                y1: 11,
                h1: 10,
                y2: 121,
                h2: 8,
                y3: 354,
                h3: 12,
            },
            6: {
                n: 1,
                y1: 265,
                h1: 8,
            },
            7: {
                n: 2,
                y1: 120,
                h1: 28,
                y2: 168,
                h2: 6,
            },
            8: {
                n: 1,
                y1: 269,
                h1: 52,
            }
        };
        this.ret  = 0;
        this.stat = 0;
        this.rnd  = 0;
        this.show = true;
    },
    free  : function () {
        
    },
    update : function () {

        if (this.show) {
            this.ret++;

            if (this.ret == 2) {
                this.rnd = Math.floor(Math.random() * 9);
                this.ret = 0;        
            }
                
            //rectangulos de interferencias:
            if (this.rnd == 1) {
                this.stat++;
                if (this.stat > 8) {
                    this.stat = 1;
                }
                Draw.rect (0, this.bars[this.stat].y1, 640, this.bars[this.stat].h1, this.transp);
                if (this.bars[this.stat].n > 1)
                    Draw.rect (0, this.bars[this.stat].y2, 640, this.bars[this.stat].h2, this.transp);
                if (this.bars[this.stat].n > 2)
                    Draw.rect (0, this.bars[this.stat].y3, 640, this.bars[this.stat].h3, this.transp);
            }
        }   
    }
}
