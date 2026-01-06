import { Game } from "../game.js"
import { Xscream } from "../anims/xscream.js"

export const scnFScream = {
    init : function () {
        Xscream.initDark()
        Xscream.initOffice()
    },
    free : function () {
        Xscream.free()
    },
    update : function () {
        Xscream.play('bonnie')
        Xscream.update()
        if (Xscream.ended) {
            this.free()
			Game.scene = 'Dummy'
        }
    }
}