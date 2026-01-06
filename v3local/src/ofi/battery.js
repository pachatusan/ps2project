export const oBattery = {
	init : function () {
		//carga las imagenes
		this.energy    = 999 //energia verdadera
		this.indicator = 1
	},
	free : function () {
		//quita recursos ofi
		
		//--- 
	},
	viewEnergy: function () {
		//energia = 99; //energia para mostrar
		return Math.trunc(this.energy/10);
	},
	decrease: function () {
		this.energy = this.energy - this.indicator
	}
}