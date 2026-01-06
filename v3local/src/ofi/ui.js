import { cfg, colors, fonts } from "../global.js";
import { langcfg } from "../../lang/es.js";
import { oCams } from "./cams.js";

export const oUI = {
	init : function () {
		//carga las imagenes

		this.sprites = {
			map     : new Image(cfg.path.img + "ui/map.png"),
			you     : new Image(cfg.path.img + langcfg.sprites.you)
		}
		
		//inicializar las variables

		this.coords = {
		    cam1A: {x:66,  y:2},
		    cam1B: {x:56,  y:37},
		    cam1C: {x:40,  y:86},
		    cam2A: {x:66,  y:158},
		    cam2B: {x:66,  y:183},
		    cam3 : {x:24,  y:136},
		    cam4A: {x:119, y:158},
		    cam4B: {x:119, y:183},
		    cam5 : {x:2,   y:53},
		    cam6 : {x:169, y:135},
		    cam7 : {x:172, y:54}
		}
		this.mapx = 414;
		this.mapy = 209;
		this.show = false

		this.alter = true; //para circulo rojo
	},
	free : function () {
		//quita recursos ofi
		this.sprites = null;
		//--- 
	},
	update: function () {
		if (this.show) {
			//mapa rectangulos
			for (let coord in this.coords) {
				Draw.rect(this.mapx + this.coords[coord].x, this.mapy + this.coords[coord].y, 26, 20, colors.grey);
			}
			Draw.rect(this.mapx + this.coords[oCams.current].x, this.mapy + this.coords[oCams.current].y, 26, 20, colors.green);
		
			//mapa
			this.sprites.map.draw(this.mapx,this.mapy);
			//you
			this.sprites.you.draw(this.mapx + 95, this.mapy + 188);
			//indicador you
			Draw.rect(this.mapx + 98, this.mapy + 199, 5, 6, colors.white);

			//titulo del mapa
			fonts.small.print(416, 172, langcfg.strings.cams[oCams.current]);

			//marco visor de camaras
			Draw.line(8, 9, 632, 9, colors.white);
			Draw.line(8, 439, 632, 439, colors.white);
			Draw.line(8, 9, 8, 439, colors.white);
			Draw.line(632, 9, 632, 439, colors.white);
			//indicador de grabacion
			if (this.alter)
				Draw.circle(48, 48, 12, colors.red);
		}	
	}
}