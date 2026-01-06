import { scnOffice } from '../scn/office.js';
import { oSprites } from './sprites.js';
import { oLights } from './lights.js';
import { oDoors } from './doors.js';

export const oButtons = {
	init : function () {
		//carga las imagenes
		this.sprites = oSprites.images.buttons
		
		//inicializar las variables

		this.show = true;

		this.cont1 = 0;
		this.cont2 = 0;
		this.cont3 = 1;
		this.contp = 0;
		this.num_r = 0;
		this.paso  = 0;

		this.sprLeft = 1;
		this.sprRight = 1;
		
	},
	update: function () {
		if (this.show) {
			//sprites de botones:
			//botones izquierda
			if (oLights.state!='left' && !oDoors.power[0])
				this.sprLeft = 1;
			if (oLights.state!='left' && oDoors.power[0])
				this.sprLeft = 2;
			if (oLights.state=='left'  && !oDoors.power[0])
				this.sprLeft = 3;
			if (oLights.state=='left'  && oDoors.power[0])
				this.sprLeft = 4;
			//botones derecha
			if (oLights.state!='right' && !oDoors.power[1])
				this.sprRight = 1;
			if (oLights.state!='right' && oDoors.power[1])
				this.sprRight = 2;
			if (oLights.state=='right' && !oDoors.power[1])
				this.sprRight = 3;
			if (oLights.state=='right' && oDoors.power[1])
				this.sprRight = 4;
			//dibuja los botones correspondientes
			this.sprites.left[this.sprLeft].draw(scnOffice.of_x + 8, 186);
			this.sprites.right[this.sprRight].draw(scnOffice.of_x + 759, 192);
		}
	}
}