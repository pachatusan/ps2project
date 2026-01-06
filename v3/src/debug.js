import { fonts } from "./global.js"
import { sounds } from "./sounds.js"

export const oDebug = {
	init : function () {
		this.ee_info  = System.getCPUInfo()
		this.nightspeed = 4
		this.spc = 30
		this.msg1 = '';
	},
	update : function () {
		fonts.debug.print(15, 370, this.msg1)
		fonts.debug.print(15, 400, `Current Sound: ${sounds.bgCurrent}`)
		fonts.debug.print(15, 430, `RAM Usage: ${System.getMemoryStats().used} / ${this.ee_info.RAMSize}`)
	}
}