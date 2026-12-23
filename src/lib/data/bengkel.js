/**
 * Data dummy Kawung Jaya (deterministik, seeded). Tanggal acuan = REF_DATE (1 Des 2026).
 * Nama tipe mobil sengaja generik (bukan merek). Kode status dipetakan ke i18n di halaman.
 */
import { createRng, person, REF_DATE } from './dummy.js';

export const TECHS = ['Pak Sunarto', 'Mas Yoga', 'Teh Rani', 'Kang Asep', 'Kang Ujang', 'Mas Fikri', 'Mas Bagus'];
export const CAR_TYPES = [
	{ type: 'Hatchback 1.2', freon: 'r134a' },
	{ type: 'Citycar 1.0', freon: 'r134a' },
	{ type: 'MPV Kompak 1.3', freon: 'r134a' },
	{ type: 'MPV Kompak 1.5', freon: 'r1234yf' },
	{ type: 'MPV Besar 2.0', freon: 'r134a' },
	{ type: 'SUV Diesel 2.4', freon: 'r134a' },
	{ type: 'SUV Kompak 1.5 Turbo', freon: 'r1234yf' },
	{ type: 'Sedan 1.5', freon: 'r134a' },
	{ type: 'Pikap 1.5', freon: 'r134a' },
	{ type: 'Crossover 1.4', freon: 'r1234yf' }
];
const PLATE_LETTERS = ['KAB', 'KBC', 'PXD', 'RZA', 'TFM', 'UAC', 'VBN', 'ZZK', 'AHL', 'BMT'];
export const COMPLAINTS = ['dingin', 'macet', 'berisik', 'bau', 'bocor'];
export const ACTIONS = ['cek', 'isi', 'flushing', 'dryer', 'evaporator', 'kompresor', 'kopling', 'kebocoran'];
export const PART_CATS = ['kompresor', 'kondensor', 'evaporator', 'extra-valve', 'clutch', 'oli', 'dryer', 'filter'];
export const WO_STATUS = ['masuk', 'dikerjakan', 'menunggu', 'selesai'];

/** @param {Date} d */
const iso = (d) => d.toISOString().slice(0, 10);
/** @param {number} days */
const ago = (days) => new Date(REF_DATE.getTime() - days * 86400000);

export function makeVehicles(count = 38) {
	const rng = createRng(101);
	return Array.from({ length: count }, (_, i) => {
		const c = rng.pick(CAR_TYPES);
		const year = rng.int(2009, 2024);
		const comp = rng.weighted(['orig', 'replaced'], [5, 4]);
		const evap = rng.weighted(['orig', 'washed', 'replaced'], [4, 4, 1]);
		return {
			id: `KND-${String(i + 1).padStart(3, '0')}`,
			plate: `D ${rng.int(1000, 9899)} ${rng.pick(PLATE_LETTERS)}`,
			owner: person(rng).name,
			phone: `0812-${rng.int(1000, 9999)}-${rng.int(1000, 9999)}`,
			type: c.type,
			year,
			freon: year >= 2019 && c.freon === 'r1234yf' ? 'r1234yf' : c.freon,
			comp,
			compDate: comp === 'orig' ? '' : iso(ago(rng.int(40, 900))),
			evap,
			evapDate: evap === 'orig' ? '' : iso(ago(rng.int(20, 700))),
			visits: rng.int(1, 9),
			last: iso(ago(rng.int(1, 240)))
		};
	});
}

export function makeWorkOrders(count = 44) {
	const rng = createRng(202);
	const vehicles = makeVehicles();
	return Array.from({ length: count }, (_, i) => {
		const v = vehicles[i % vehicles.length];
		const complaint = rng.pick(COMPLAINTS);
		const action = rng.pick(ACTIONS);
		const low = rng.int(8, 48);
		const high = rng.int(110, 290);
		return {
			id: `WO-2612-${String(i + 1).padStart(3, '0')}`,
			plate: v.plate,
			car: v.type,
			complaint,
			low,
			high,
			action,
			gram: ['isi', 'flushing', 'dryer', 'kompresor', 'kebocoran'].includes(action) ? rng.int(3, 11) * 50 : 0,
			tech: rng.pick(TECHS.slice(0, 6)),
			bay: rng.int(1, 4),
			status: i < 14 ? WO_STATUS[i % 4] : rng.weighted(WO_STATUS, [1, 2, 1, 8]),
			minutes: rng.int(5, 190),
			date: iso(i < 14 ? ago(0) : ago(rng.int(0, 20)))
		};
	});
}

export function makeParts(count = 30) {
	const rng = createRng(303);
	const groups = ['Mobil kecil', 'MPV', 'SUV dan diesel'];
	const prices = { kompresor: 2400000, kondensor: 850000, evaporator: 950000, 'extra-valve': 130000, clutch: 700000, oli: 45000, dryer: 100000, filter: 65000 };
	return Array.from({ length: count }, (_, i) => {
		const cat = PART_CATS[i % PART_CATS.length];
		const min = cat === 'oli' || cat === 'filter' || cat === 'dryer' ? 10 : 3;
		const stock = rng.weighted([0, rng.int(1, min - 1), rng.int(min, min * 3)], [1, 3, 8]);
		return {
			id: `PRT-${String(i + 1).padStart(3, '0')}`,
			cat,
			fit: groups[(i + (i >> 3)) % 3],
			stock,
			min,
			price: Math.round((prices[cat] * (0.85 + (i % 3) * 0.2)) / 5000) * 5000,
			rack: `R${rng.int(1, 4)}-${rng.pick(['A', 'B', 'C'])}${rng.int(1, 4)}`,
			level: stock === 0 ? 'habis' : stock < min ? 'menipis' : 'aman'
		};
	});
}

export function makeNotas(count = 40) {
	const rng = createRng(404);
	const wos = makeWorkOrders();
	return Array.from({ length: count }, (_, i) => {
		const w = wos[(i * 5 + 3) % wos.length];
		const jasa = rng.money(75000, 650000, 5000);
		const part = rng.weighted([0, rng.money(95000, 3200000, 5000)], [2, 5]);
		const discount = rng.bool(0.2) ? rng.money(10000, 80000, 5000) : 0;
		const total = jasa + part - discount;
		const status = rng.weighted(['lunas', 'dp', 'belum'], [7, 2, 1]);
		return {
			id: `NT-2612-${String(i + 1).padStart(4, '0')}`,
			wo: w.id,
			plate: w.plate,
			customer: person(rng).name,
			jasa,
			part,
			discount,
			total,
			method: rng.weighted(['tunai', 'transfer', 'qris'], [4, 3, 4]),
			status,
			paid: status === 'lunas' ? total : status === 'dp' ? Math.round((total * 0.5) / 5000) * 5000 : 0,
			date: iso(ago(rng.int(0, 28)))
		};
	});
}

export function makeWarranties(count = 30) {
	const rng = createRng(505);
	const notas = makeNotas();
	return Array.from({ length: count }, (_, i) => {
		const n = notas[(i * 3 + 1) % notas.length];
		const type = rng.weighted(['kompresor', 'kebocoran'], [4, 6]);
		const start = ago(rng.int(0, 200));
		const days = type === 'kompresor' ? 180 : 30;
		const end = new Date(start.getTime() + days * 86400000);
		const left = Math.round((end.getTime() - REF_DATE.getTime()) / 86400000);
		const claimed = rng.bool(0.15);
		const status = claimed ? 'klaim' : left < 0 ? 'habis' : left <= 14 ? 'segera' : 'aktif';
		return {
			id: `GR-${String(i + 1).padStart(4, '0')}`,
			nota: n.id,
			plate: n.plate,
			customer: n.customer,
			type,
			start: iso(start),
			end: iso(end),
			left,
			status,
			check: claimed ? rng.pick(['cocok', 'bukan', 'perlu']) : 'none'
		};
	});
}

/** Deret untuk grafik beranda (deterministik). */
export function makeSeries() {
	const rng = createRng(606);
	const hours = ['08', '09', '10', '11', '12', '13', '14', '15', '16'];
	const inbound = [3, 6, 5, 4, 2, 3, 5, 4, 2];
	const days = ['dSen', 'dSel', 'dRab', 'dKam', 'dJum', 'dSab', 'dMin'];
	const jasa = days.map(() => rng.money(900000, 2400000, 50000));
	const part = days.map(() => rng.money(600000, 3800000, 50000));
	const prevWeek = days.map((_, i) => Math.round((jasa[i] + part[i]) * rng.float(0.8, 1.15) / 50000) * 50000);
	const heat = ['dSen', 'dSel', 'dRab', 'dKam', 'dJum', 'dSab', 'dMin'].map((d, r) => hours.map((_, c) => {
		const peak = (r === 5 ? 1.5 : r === 6 ? 0.5 : 1) * (c === 1 || c === 2 || c === 6 ? 1.6 : c === 4 ? 0.5 : 1);
		return Math.round(rng.float(0, 3) * peak);
	}));
	return { hours, inbound, days, jasa, part, prevWeek, heat, wait: [34, 41, 38, 52, 47, 44, 39, 36, 33], tx: [11.2, 12.8, 10.4, 14.1, 13.6, 16.2, 15.4, 17.9, 18.4] };
}
