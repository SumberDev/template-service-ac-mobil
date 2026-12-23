import {
	ACESFilmicToneMapping,
	AmbientLight,
	BoxGeometry,
	CanvasTexture,
	CylinderGeometry,
	DirectionalLight,
	Group,
	HemisphereLight,
	Mesh,
	MeshStandardMaterial,
	OrthographicCamera,
	PMREMGenerator,
	PlaneGeometry,
	MeshBasicMaterial,
	SRGBColorSpace,
	Scene,
	WebGLRenderer
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { PARTS, VIEW, ASPECT } from '../diorama.js';

/** Palet bahan per tema. Kunci primary mengikuti token tema. */
function palette(c) {
	const dark = ((c.page >> 16) & 255) < 110;
	return {
		dark,
		floor: dark ? 0x4a3d31 : 0xd8ccb2,
		wall: dark ? 0x46553f : 0xcfdcc0,
		primary: c.primary,
		sogan: dark ? 0x8f5e3c : 0x6b3f26,
		brick: dark ? 0xa8402a : 0xb5432a,
		shelf: dark ? 0x80593a : 0x9a6a46,
		cream: dark ? 0xcdc1a6 : 0xf1e8d2,
		rug: dark ? 0x6d5c3b : 0xe9d9a8,
		bay: dark ? 0x5b4c3b : 0xcbbf9f,
		dark_: 0x2b221c,
		metal: dark ? 0x9d978b : 0xb9b3a7,
		glass: dark ? 0x5d746d : 0xa8c0b8
	};
}

export default function createDiorama(canvas, { context, width, height, dpr, colors }) {
	const renderer = new WebGLRenderer({ canvas, context, antialias: true, alpha: true });
	renderer.setPixelRatio(dpr);
	renderer.setSize(width, height, false);
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = ACESFilmicToneMapping;
	renderer.toneMappingExposure = 1.05;

	const scene = new Scene();
	const pmrem = new PMREMGenerator(renderer);
	const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environment = envTex;
	scene.environmentIntensity = 0.45;

	const key = new DirectionalLight(0xfff1d6, 2.2);
	key.position.set(9, 14, 5);
	scene.add(key);
	const rim = new DirectionalLight(0xffe2b0, 0.7);
	rim.position.set(-8, 6, 10);
	scene.add(rim);
	scene.add(new HemisphereLight(0xfff6e3, 0x5a4636, 0.7));
	scene.add(new AmbientLight(0xffffff, 0.15));

	const camera = new OrthographicCamera(VIEW.u0, VIEW.u1, VIEW.v1, VIEW.v0, 0.1, 120);
	camera.position.set(30, 30, 30);
	camera.lookAt(0, 0, 0);

	/** @type {Record<string, MeshStandardMaterial>} */
	const mats = {};
	const mat = (key) => {
		if (!mats[key]) {
			const m = new MeshStandardMaterial({ roughness: 0.72, metalness: 0.04 });
			if (key === 'metal') {
				m.roughness = 0.35;
				m.metalness = 0.75;
			}
			if (key === 'glass') {
				m.roughness = 0.15;
				m.metalness = 0.1;
			}
			if (key === 'brick') {
				m.roughness = 0.35;
				m.metalness = 0.25;
			}
			mats[key] = m;
		}
		return mats[key];
	};

	const root = new Group();
	scene.add(root);
	const geos = [];
	for (const p of PARTS) {
		const key = p.c === 'dark' ? 'dark_' : p.c;
		let geo;
		let cy;
		if (p.k === 'cyl') {
			geo = new CylinderGeometry(p.r, p.r, p.h, 28);
			cy = p.rx ? p.y : p.y + p.h / 2;
		} else {
			const r = Math.min(p.r ?? 0.04, p.w / 2 - 0.001, p.h / 2 - 0.001, p.d / 2 - 0.001);
			geo = r > 0.012 ? new RoundedBoxGeometry(p.w, p.h, p.d, 3, r) : new BoxGeometry(p.w, p.h, p.d);
			cy = p.y + p.h / 2;
		}
		geos.push(geo);
		const mesh = new Mesh(geo, mat(key));
		mesh.position.set(p.x, cy, p.z);
		if (p.rx) mesh.rotation.x = p.rx;
		if (p.rz) mesh.rotation.z = p.rz;
		root.add(mesh);
	}

	// bayangan kontak lembut di bawah mobil
	const cv = document.createElement('canvas');
	cv.width = cv.height = 128;
	const g = cv.getContext('2d');
	if (g) {
		const grad = g.createRadialGradient(64, 64, 6, 64, 64, 64);
		grad.addColorStop(0, 'rgba(0,0,0,0.5)');
		grad.addColorStop(1, 'rgba(0,0,0,0)');
		g.fillStyle = grad;
		g.fillRect(0, 0, 128, 128);
	}
	const shadowTex = new CanvasTexture(cv);
	const shadowGeo = new PlaneGeometry(6.2, 3.2);
	const shadow = new Mesh(shadowGeo, new MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
	shadow.rotation.x = -Math.PI / 2;
	shadow.position.set(-0.8, 0.045, 0.2);
	root.add(shadow);

	let dirty = true;
	function applyColors(c) {
		const pal = palette(c);
		for (const [k, m] of Object.entries(mats)) {
			m.color.setHex(pal[k] ?? 0x888888);
		}
		scene.environmentIntensity = pal.dark ? 0.3 : 0.45;
		key.intensity = pal.dark ? 1.6 : 2.2;
		dirty = true;
	}
	applyColors(colors);

	function fit(w, h) {
		// jaga seluruh jendela pandang tetap terlihat walau aspek wadah sedikit berbeda
		const a = w / h;
		let u0 = VIEW.u0, u1 = VIEW.u1, v0 = VIEW.v0, v1 = VIEW.v1;
		if (a < ASPECT) {
			const extra = ((u1 - u0) / a - (v1 - v0)) / 2;
			v0 -= extra;
			v1 += extra;
		} else {
			const extra = ((v1 - v0) * a - (u1 - u0)) / 2;
			u0 -= extra;
			u1 += extra;
		}
		camera.left = u0;
		camera.right = u1;
		camera.top = v1;
		camera.bottom = v0;
		camera.updateProjectionMatrix();
	}
	fit(width, height);

	return {
		render() {
			if (!dirty) return;
			dirty = false;
			renderer.render(scene, camera);
		},
		resize(w, h) {
			if (!w || !h) return;
			renderer.setSize(w, h, false);
			fit(w, h);
			dirty = true;
		},
		setColors(c) {
			applyColors(c);
		},
		dispose() {
			for (const geo of geos) geo.dispose();
			shadowGeo.dispose();
			shadowTex.dispose();
			envTex.dispose();
			pmrem.dispose();
			for (const m of Object.values(mats)) m.dispose();
			renderer.dispose();
		}
	};
}
