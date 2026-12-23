/**
 * Data bentuk diorama bengkel (tanpa import three). Dipakai oleh scene 3D dan oleh fallback SVG,
 * jadi keduanya selalu sama. Sumbu: x ke kanan-bawah layar, z ke kiri-bawah, y ke atas.
 * Bentuk: { k:'box'|'cyl', x, y (dasar), z, w,h,d | r,h, c: kunci warna, r?: radius sudut, rx?, rz? }
 */

const C = 0.70711;
const V = 0.8165;
const D = 0.40825;

/** Jendela pandang (satuan layar ortografis). Aspek kanvas harus sama dengan lebar/tinggi ini. */
export const VIEW = { u0: -8, u1: 7.4, v0: -4.9, v1: 6.2 };
export const ASPECT = (VIEW.u1 - VIEW.u0) / (VIEW.v1 - VIEW.v0);

/** Proyeksi isometrik sejati, identik dengan kamera ortografis di (1,1,1). */
export function project(x, y, z) {
	return { u: (x - z) * C, v: y * V - (x + z) * D };
}

/** Posisi dalam persen terhadap kanvas. */
export function toPercent(x, y, z) {
	const { u, v } = project(x, y, z);
	return {
		left: ((u - VIEW.u0) / (VIEW.u1 - VIEW.u0)) * 100,
		top: ((VIEW.v1 - v) / (VIEW.v1 - VIEW.v0)) * 100
	};
}

/** @typedef {{ id: string, code: string, at: [number, number, number], photo: string | null, art: string | null, w: number, h: number }} Station */
/** Stasiun = penanda area. Teks lewat i18n: landing.station.<id>.* */
export const STATIONS = [
	{ id: 'tunggu', code: 'A', at: [3.6, 1.75, -3.1], photo: null, art: 'tunggu', w: 0, h: 0 },
	{ id: 'bay', code: 'B', at: [-2.0, 1.2, 0.2], photo: null, art: 'bay', w: 0, h: 0 },
	{ id: 'kabin', code: 'C', at: [0.1, 1.75, 0.2], photo: 'foto-03', art: null, w: 1280, h: 853 },
	{ id: 'freon', code: 'D', at: [-4.6, 1.6, 2.6], photo: 'foto-11', art: null, w: 853, h: 1280 },
	{ id: 'rak', code: 'E', at: [-5.5, 2.2, -1.6], photo: null, art: 'rak', w: 0, h: 0 },
	{ id: 'kasir', code: 'F', at: [4.9, 1.5, 1.5], photo: null, art: null, w: 0, h: 0 }
];

/** @param {number} x @param {number} z @param {number} w @param {number} d @param {number} y @param {number} h @param {string} c @param {number} [r] */
const bx = (x, y, z, w, h, d, c, r = 0.04) => ({ k: 'box', x, y, z, w, h, d, c, r });
/** @param {number} x @param {number} y @param {number} z @param {number} r @param {number} h @param {string} c @param {object} [o] */
const cy = (x, y, z, r, h, c, o = {}) => ({ k: 'cyl', x, y, z, r, h, c, ...o });

/** @type {any[]} */
export const PARTS = [
	// lantai dan dinding
	bx(0, -0.5, 0, 12, 0.5, 8, 'floor', 0.02),
	bx(0, 0, -3.85, 12, 2.4, 0.3, 'wall', 0.02),
	bx(-5.85, 0, 0, 0.3, 2.4, 8, 'wall', 0.02),
	bx(0, 0.5, -3.68, 11.8, 0.2, 0.06, 'primary', 0.01),
	bx(-5.68, 0.5, 0, 0.06, 0.2, 7.8, 'primary', 0.01),
	bx(2.2, 1.15, -3.68, 1.7, 0.95, 0.06, 'glass', 0.02),
	bx(4.9, 1.15, -3.68, 1.7, 0.95, 0.06, 'glass', 0.02),
	// marka bay
	bx(-0.8, 0, 0.2, 5.4, 0.03, 3.0, 'bay', 0.01),
	bx(-0.8, 0.03, -1.3, 5.4, 0.02, 0.12, 'primary', 0.005),
	bx(-0.8, 0.03, 1.7, 5.4, 0.02, 0.12, 'primary', 0.005),
	// mobil
	bx(-0.8, 0.3, 0.2, 4.2, 0.45, 1.9, 'brick', 0.18),
	bx(1.15, 0.75, 0.2, 1.1, 0.17, 1.8, 'brick', 0.08),
	bx(-0.1, 0.75, 0.2, 2.1, 0.5, 1.72, 'glass', 0.14),
	bx(-0.05, 1.25, 0.2, 1.8, 0.1, 1.64, 'brick', 0.05),
	bx(-2.15, 0.75, -0.62, 1.5, 0.2, 0.22, 'brick', 0.08),
	bx(-2.15, 0.75, 1.02, 1.5, 0.2, 0.22, 'brick', 0.08),
	cy(-2.05, 0.38, -0.78, 0.38, 0.26, 'dark', { rx: Math.PI / 2 }),
	cy(-2.05, 0.38, 1.18, 0.38, 0.26, 'dark', { rx: Math.PI / 2 }),
	cy(0.55, 0.38, -0.78, 0.38, 0.26, 'dark', { rx: Math.PI / 2 }),
	cy(0.55, 0.38, 1.18, 0.38, 0.26, 'dark', { rx: Math.PI / 2 }),
	// ruang mesin dan kap terbuka
	bx(-2.1, 0.75, 0.2, 1.2, 0.1, 1.2, 'dark', 0.04),
	bx(-2.15, 0.85, 0.2, 0.8, 0.3, 0.7, 'metal', 0.08),
	cy(-2.5, 0.85, -0.2, 0.17, 0.3, 'primary'),
	{ ...bx(-1.46, 1.29, 0.2, 1.5, 0.07, 1.7, 'brick', 0.03), rz: 1.92 },
	// rak komponen
	bx(-5.55, 0.04, -1.6, 0.8, 0.07, 3.6, 'shelf', 0.02),
	bx(-5.55, 0.7, -1.6, 0.8, 0.07, 3.6, 'shelf', 0.02),
	bx(-5.55, 1.36, -1.6, 0.8, 0.07, 3.6, 'shelf', 0.02),
	bx(-5.55, 2.0, -1.6, 0.8, 0.07, 3.6, 'shelf', 0.02),
	bx(-5.55, 0, -3.35, 0.8, 2.07, 0.09, 'shelf', 0.02),
	bx(-5.55, 0, 0.15, 0.8, 2.07, 0.09, 'shelf', 0.02),
	bx(-5.55, 0, -1.6, 0.8, 2.07, 0.05, 'shelf', 0.02),
	cy(-5.4, 0.11, -2.9, 0.22, 0.36, 'metal'),
	cy(-5.4, 0.11, -2.35, 0.22, 0.36, 'metal'),
	bx(-5.35, 0.11, -1.6, 0.5, 0.5, 0.8, 'primary', 0.05),
	bx(-5.35, 0.11, -0.6, 0.5, 0.4, 0.6, 'cream', 0.04),
	cy(-5.4, 0.77, -2.9, 0.2, 0.4, 'primary'),
	bx(-5.35, 0.77, -2.2, 0.5, 0.45, 0.7, 'metal', 0.04),
	bx(-5.35, 0.77, -1.3, 0.5, 0.3, 0.9, 'cream', 0.04),
	cy(-5.4, 0.77, -0.35, 0.2, 0.4, 'metal'),
	bx(-5.35, 1.43, -2.9, 0.5, 0.4, 0.5, 'cream', 0.04),
	bx(-5.35, 1.43, -2.1, 0.5, 0.35, 0.8, 'primary', 0.04),
	cy(-5.4, 1.43, -1.0, 0.18, 0.38, 'metal'),
	cy(-5.4, 1.43, -0.4, 0.18, 0.38, 'metal'),
	// menara manifold: papan dua manometer di samping bay
	bx(-3.9, 0, -2.1, 1.0, 0.1, 0.7, 'dark', 0.03),
	bx(-3.9, 0.1, -2.1, 0.16, 1.1, 0.16, 'metal', 0.03),
	bx(-3.9, 1.1, -2.1, 1.2, 0.8, 0.14, 'sogan', 0.05),
	cy(-4.2, 1.5, -1.98, 0.27, 0.06, 'cream', { rx: Math.PI / 2 }),
	cy(-3.6, 1.5, -1.98, 0.27, 0.06, 'cream', { rx: Math.PI / 2 }),
	cy(-4.2, 1.5, -1.93, 0.14, 0.05, 'primary', { rx: Math.PI / 2 }),
	cy(-3.6, 1.5, -1.93, 0.14, 0.05, 'brick', { rx: Math.PI / 2 }),
	// stasiun freon dan vakum
	bx(-4.5, 0, 2.6, 2.1, 0.035, 1.9, 'bay', 0.01),
	cy(-5.05, 0.035, 2.2, 0.27, 1.2, 'primary'),
	cy(-5.05, 1.235, 2.2, 0.12, 0.14, 'metal'),
	cy(-4.45, 0.035, 2.2, 0.27, 1.2, 'sogan'),
	cy(-4.45, 1.235, 2.2, 0.12, 0.14, 'metal'),
	bx(-3.95, 0.035, 2.45, 0.8, 0.5, 0.6, 'dark', 0.08),
	bx(-4.7, 0.035, 3.15, 1.2, 0.62, 0.55, 'shelf', 0.04),
	cy(-4.95, 0.67, 3.45, 0.2, 0.08, 'cream', { rx: Math.PI / 2 }),
	cy(-4.45, 0.67, 3.45, 0.2, 0.08, 'cream', { rx: Math.PI / 2 }),
	// ruang tunggu
	bx(3.6, 0, -2.4, 3.2, 0.03, 2.4, 'rug', 0.01),
	bx(3.6, 0.04, -3.1, 3.0, 0.42, 1.0, 'sogan', 0.14),
	bx(3.6, 0.46, -3.48, 3.0, 0.75, 0.28, 'sogan', 0.12),
	bx(2.15, 0.04, -3.1, 0.28, 0.65, 1.0, 'sogan', 0.1),
	bx(5.05, 0.04, -3.1, 0.28, 0.65, 1.0, 'sogan', 0.1),
	bx(3.0, 0.46, -3.05, 0.9, 0.18, 0.7, 'primary', 0.08),
	bx(4.2, 0.46, -3.05, 0.9, 0.18, 0.7, 'cream', 0.08),
	bx(3.7, 0.36, -1.6, 1.3, 0.08, 0.8, 'cream', 0.03),
	bx(3.2, 0.03, -1.6, 0.08, 0.34, 0.08, 'dark', 0.01),
	bx(4.2, 0.03, -1.6, 0.08, 0.34, 0.08, 'dark', 0.01),
	// kasir
	bx(4.95, 0.0, 1.5, 1.2, 1.0, 2.2, 'shelf', 0.04),
	bx(4.95, 1.0, 1.5, 1.4, 0.08, 2.4, 'cream', 0.03),
	bx(4.85, 1.08, 0.9, 0.5, 0.32, 0.45, 'dark', 0.05),
	bx(5.2, 1.08, 2.0, 0.08, 0.5, 0.6, 'dark', 0.02),
	bx(4.6, 1.08, 1.5, 0.34, 0.05, 0.26, 'cream', 0.01),
	cy(4.95, 1.08, 1.75, 0.1, 0.12, 'sogan')
];

/** Rakitan SVG untuk fallback: hanya bentuk datar (box/cyl dianggap box), diurutkan dari belakang. */
export function svgFaces() {
	const out = [];
	const items = PARTS.map((p, i) => ({ p, i })).filter(({ p }) => !p.rz).map(({ p, i }) => {
		/** lantai, dinding, dan jendela selalu digambar paling awal */
		const back = i < 7 ? -1000 : 0;
		if (p.k === 'cyl') {
			return p.rx
				? { back, c: p.c, x: p.x, y: p.y - p.r, z: p.z, w: p.r * 2, d: p.h, h: p.r * 2 }
				: { back, c: p.c, x: p.x, y: p.y, z: p.z, w: p.r * 2, d: p.r * 2, h: p.h };
		}
		return { back, c: p.c, x: p.x, y: p.y, z: p.z, w: p.w, d: p.d, h: p.h };
	});
	items.sort((a, b) => a.back + a.x + a.z + (a.y + a.h) * 0.2 - (b.back + b.x + b.z + (b.y + b.h) * 0.2));
	/** @param {number} x @param {number} y @param {number} z */
	const pt = (x, y, z) => {
		const { u, v } = project(x, y, z);
		const px = ((u - VIEW.u0) / (VIEW.u1 - VIEW.u0)) * 740;
		const py = ((VIEW.v1 - v) / (VIEW.v1 - VIEW.v0)) * (740 / ASPECT);
		return `${px.toFixed(1)},${py.toFixed(1)}`;
	};
	for (const b of items) {
		const x0 = b.x - b.w / 2, x1 = b.x + b.w / 2;
		const z0 = b.z - b.d / 2, z1 = b.z + b.d / 2;
		const y0 = b.y, y1 = b.y + b.h;
		out.push({
			c: b.c,
			top: [pt(x0, y1, z0), pt(x1, y1, z0), pt(x1, y1, z1), pt(x0, y1, z1)].join(' '),
			left: [pt(x0, y1, z1), pt(x1, y1, z1), pt(x1, y0, z1), pt(x0, y0, z1)].join(' '),
			right: [pt(x1, y1, z1), pt(x1, y1, z0), pt(x1, y0, z0), pt(x1, y0, z1)].join(' ')
		});
	}
	return out;
}
