// wrapper.js

export const wrap = {
	os: 'web',
	init() {
		if (typeof os !== 'undefined') {
			this.os = os.platform; // Detecta 'ps2' desde AthenaEnv
		}
		if (this.os === 'web') {
			web.init();
		}
	}
};

const web = {
	ctx: undefined,
	canvas: undefined,
	init() {
		this.canvas = document.getElementById('miCanvas');
		this.ctx = this.canvas.getContext('2d');
		// Evita el suavizado para que el pixel-art se vea real al estirar
		this.ctx.imageSmoothingEnabled = false;
		console.log('Web Simulator Ready');
	},
	icolor(color) {
		// color[3] en PS2 es 0-128, en Web es 0-1
		return `rgba(${color[0]}, ${color[1]}, ${color[2]}, ${color[3] / 128})`;
	}
};

// --- CLASE DE IMAGEN UNIFICADA ---
export class wImage {
	constructor(path, asyncList = null) {
		this.path = path;
		this.color = [255, 255, 255, 128];
		this.width = null;
		this.height = null;

		if (wrap.os === 'ps2') {
			// Athena usa el segundo parámetro para ImageList (asíncrono)
			this.instance = new Image(path, asyncList);
		} else {
			this.instance = new globalThis.Image();
			this.instance.src = path;
		}
	}

	draw(x, y) {
		if (wrap.os === 'ps2') {
			// Si hay color (alpha), lo aplicamos antes de dibujar
			if (this.color[3] < 128) this.instance.color(Color.new(...this.color));
			
			if (this.width && this.height) {
				this.instance.draw(x, y, this.width, this.height);
			} else {
				this.instance.draw(x, y);
			}
		} else {
			web.ctx.globalAlpha = this.color[3] / 128;
			const targetW = this.width || this.instance.width;
			const targetH = this.height || this.instance.height;
			web.ctx.drawImage(this.instance, x, y, targetW, targetH);
			web.ctx.globalAlpha = 1.0;
		}
	}
}

// --- CLASE DE FUENTE UNIFICADA ---
export class wFont {
	constructor(path = 'default') {
		if (wrap.os === 'ps2') {
			this.instance = new Font(path);
		} else {
			this.name = path.split('/').pop().split('.')[0];
			const myFont = new FontFace(this.name, `url('${path}')`);
			myFont.load().then(f => document.fonts.add(f));
			this.scale = 1;
			this.color = [255, 255, 255, 128];
		}
	}

	print(x, y, text) {
		if (wrap.os === 'ps2') {
			this.instance.scale = this.scale;
			this.instance.print(x, y, text);
		} else {
			web.ctx.font = `${this.scale * 20}px ${this.name}`; // Ajuste de escala aprox
			web.ctx.fillStyle = web.icolor(this.color);
			web.ctx.fillText(text, x, y + 20); // Offset base
		}
	}
}

// --- GESTOR DE PANTALLA Y LOOP ---
export const wScreen = {
	clear() {
		if (wrap.os === 'ps2') {
			Screen.clear();
		} else {
			web.ctx.clearRect(0, 0, web.canvas.width, web.canvas.height);
		}
	},
	flip() {
		if (wrap.os === 'ps2') Screen.flip();
	}
};

export const looper = {
	fun: null,
	setLoop(f) { this.fun = f; },
	run() {
		if (wrap.os === 'ps2') {
			while (true) {
				wScreen.clear();
				this.fun();
				wScreen.flip();
			}
		} else {
			const webLoop = () => {
				wScreen.clear();
				this.fun();
				requestAnimationFrame(webLoop);
			};
			webLoop();
		}
	}
};