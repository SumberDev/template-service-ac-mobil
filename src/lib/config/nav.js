/**
 * Navigasi dashboard: modul di bar atas (tab bernomor), sub-menu di sidebar.
 * `label` dan `sub[].label` = KUNCI i18n. Sub-menu berupa filter cepat (?f=nilai) atau anchor (#id).
 */
import LayoutDashboard from '@lucide/svelte/icons/layout-dashboard';
import Car from '@lucide/svelte/icons/car-front';
import ClipboardList from '@lucide/svelte/icons/clipboard-list';
import Package from '@lucide/svelte/icons/package';
import Receipt from '@lucide/svelte/icons/receipt-text';
import ShieldCheck from '@lucide/svelte/icons/shield-check';

/** @typedef {{ label: string, f?: string, hash?: string }} SubItem */
/** @typedef {{ href: string, label: string, code: string, icon: any, sub: SubItem[] }} Module */

/** @type {Module[]} */
export const MODULES = [
	{ href: '/dashboard', label: 'dnav.beranda', code: '00', icon: LayoutDashboard, sub: [{ label: 'dnav.sub.papan', hash: '#papan' }, { label: 'dnav.sub.tren', hash: '#tren' }, { label: 'dnav.sub.jam', hash: '#jam' }] },
	{ href: '/dashboard/kendaraan', label: 'dnav.kendaraan', code: '01', icon: Car, sub: [{ label: 'dnav.sub.semua', f: 'all' }, { label: 'dnav.sub.r134a', f: 'r134a' }, { label: 'dnav.sub.r1234yf', f: 'r1234yf' }] },
	{ href: '/dashboard/work-order', label: 'dnav.workOrder', code: '02', icon: ClipboardList, sub: [{ label: 'dnav.sub.semua', f: 'all' }, { label: 'dnav.sub.masuk', f: 'masuk' }, { label: 'dnav.sub.dikerjakan', f: 'dikerjakan' }, { label: 'dnav.sub.menunggu', f: 'menunggu' }, { label: 'dnav.sub.selesai', f: 'selesai' }] },
	{ href: '/dashboard/stok-komponen', label: 'dnav.stok', code: '03', icon: Package, sub: [{ label: 'dnav.sub.semua', f: 'all' }, { label: 'dnav.sub.habis', f: 'habis' }, { label: 'dnav.sub.menipis', f: 'menipis' }, { label: 'dnav.sub.aman', f: 'aman' }] },
	{ href: '/dashboard/nota-servis', label: 'dnav.nota', code: '04', icon: Receipt, sub: [{ label: 'dnav.sub.semua', f: 'all' }, { label: 'dnav.sub.lunas', f: 'lunas' }, { label: 'dnav.sub.dp', f: 'dp' }, { label: 'dnav.sub.belum', f: 'belum' }] },
	{ href: '/dashboard/garansi-ac', label: 'dnav.garansi', code: '05', icon: ShieldCheck, sub: [{ label: 'dnav.sub.semua', f: 'all' }, { label: 'dnav.sub.aktif', f: 'aktif' }, { label: 'dnav.sub.segera', f: 'segera' }, { label: 'dnav.sub.klaim', f: 'klaim' }, { label: 'dnav.sub.kadaluarsa', f: 'habis' }] }
];

/** Peta href -> kunci label, dipakai breadcrumb. */
export const NAV_LABELS = Object.fromEntries(MODULES.map((m) => [m.href, m.label]));
