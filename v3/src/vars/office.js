import { langcfg } from "../global.js"
import { oDebug } from "../debug.js"

export const vOffice = {
    init: function () {
        this.of_x    = -82
		this.of_max  = -164
		this.durat   =  1000000/oDebug.nightspeed
        this.imgui  = ["e1", "e2", "e3", "map", "mapcht", langcfg.sprites.you]
        this.icons  = ["bonnie", "chica", "foxy", "freddy"]
    }
}