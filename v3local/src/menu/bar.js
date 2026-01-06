export const oMenuBar = {
    init  : function () {
        this.y   = -20;
        this.transp = Color.new(128, 128, 128, 30);
        this.show   = true;
    },
    free  : function () {

    },
    update : function () {
        if (this.show) {
            this.y++;
            if (this.y > 448) {
                this.y = -20;
            }
            Draw.rect (0, this.y, 640, 20, this.transp);
        }      
    }
}