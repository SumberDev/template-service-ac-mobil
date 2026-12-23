<script>
	import ResourcePage from '$lib/components/ResourcePage.svelte';
	import MiniCard from '$lib/components/MiniCard.svelte';
	import SegBar from '$lib/charts/SegBar.svelte';
	import HBars from '$lib/charts/HBars.svelte';
	import Gauge from '$lib/charts/Gauge.svelte';
	import { makeParts, PART_CATS } from '$lib/data/bengkel.js';
	import { STOCK_TONE } from '$lib/config/status.js';
	import { formatRupiahShort } from '$lib/utils/format.js';
	import { i18n, t } from '$lib/i18n/index.svelte.js';

	let rows = $state(makeParts());
	let seq = 100;
	const level = (/** @type {number} */ stock, /** @type {number} */ min) => (stock === 0 ? 'habis' : stock < min ? 'menipis' : 'aman');
	const n = (/** @type {string} */ v) => rows.filter((r) => r.level === v).length;
	const value = $derived(rows.reduce((s, r) => s + r.stock * r.price, 0));
	const perCat = $derived(PART_CATS.map((c) => ({ label: t(`part.${c}`), value: rows.filter((r) => r.cat === c).reduce((s, r) => s + r.stock, 0) })).sort((a, b) => b.value - a.value).slice(0, 5));

	const groups = ['Mobil kecil', 'MPV', 'SUV dan diesel'];
	const columns = $derived(/** @type {any[]} */ ([
		{ key: 'id', label: t('stok.col.id'), sortable: true, type: 'mono' },
		{ key: 'cat', label: t('stok.col.cat'), sortable: true, type: 'i18n', prefix: 'part' },
		{ key: 'fit', label: t('stok.col.fit'), hideBelow: 'md' },
		{ key: 'rack', label: t('stok.col.rack'), type: 'mono', hideBelow: 'lg' },
		{ key: 'stock', label: t('stok.col.stock'), sortable: true, type: 'num', align: 'right' },
		{ key: 'min', label: t('stok.col.min'), type: 'num', align: 'right', hideBelow: 'lg' },
		{ key: 'price', label: t('stok.col.price'), sortable: true, type: 'rupiah', align: 'right', hideBelow: 'sm' },
		{ key: 'level', label: t('stok.col.level'), sortable: true, type: 'badge', prefix: 'st.stok', tones: STOCK_TONE }
	]));
	const fields = $derived(/** @type {any[]} */ ([
		{ key: 'cat', label: t('stok.col.cat'), type: 'select', options: PART_CATS.map((c) => ({ value: c, label: t(`part.${c}`) })) },
		{ key: 'fit', label: t('stok.col.fit'), type: 'select', options: groups.map((g) => ({ value: g, label: g })) },
		{ key: 'rack', label: t('stok.col.rack'), required: true, placeholder: 'R1-A1' },
		{ key: 'stock', label: t('stok.col.stock'), type: 'number', min: 0, required: true },
		{ key: 'min', label: t('stok.col.min'), type: 'number', min: 0, required: true },
		{ key: 'price', label: t('stok.col.price'), type: 'number', min: 1000, required: true }
	]));
	/** @param {any[]} list */
	const withLevel = (list) => list.map((r) => ({ ...r, level: level(r.stock, r.min) }));
	/** Hitung ulang level setelah tambah/ubah. */
	$effect(() => {
		const next = withLevel(rows);
		if (next.some((r, i) => r.level !== rows[i].level)) rows = next;
	});
</script>

<ResourcePage
	title={t('stok.title')}
	code="03"
	bind:rows
	{columns}
	{fields}
	searchKeys={['id', 'fit', 'rack']}
	quick={{ key: 'level', label: t('stok.col.level'), options: [{ value: 'all', label: t('dnav.sub.semua') }, ...['habis', 'menipis', 'aman'].map((v) => ({ value: v, label: t(`st.stok.${v}`) }))] }}
	blank={() => ({ cat: 'kompresor', fit: groups[0], rack: '', stock: 0, min: 3, price: 100000, level: 'habis' })}
	nextId={() => `PRT-${String(++seq).padStart(3, '0')}`}
	addLabel={t('stok.add')}
	formTitleNew={t('stok.formNew')}
	formTitleEdit={t('stok.formEdit')}
>
	{#snippet strip()}
		<MiniCard label={t('stok.strip.level')} value={`${n('menipis') + n('habis')} ${t('stok.strip.alert')}`} tone="bad">
			<SegBar label={t('stok.strip.level')} items={[{ label: t('st.stok.aman'), value: n('aman'), color: 'var(--c4)' }, { label: t('st.stok.menipis'), value: n('menipis'), color: 'var(--c1)' }, { label: t('st.stok.habis'), value: n('habis'), color: 'var(--c3)' }]} />
		</MiniCard>
		<MiniCard label={t('stok.strip.cat')} value={t('stok.strip.units', { n: rows.reduce((s, r) => s + r.stock, 0) })}>
			<HBars label={t('stok.strip.cat')} items={perCat} color="var(--c2)" />
		</MiniCard>
		<MiniCard label={t('stok.strip.value')} value={formatRupiahShort(value, i18n.intl)} class="sm:col-span-2 xl:col-span-1">
			<div class="flex items-center gap-3">
				<Gauge value={n('aman') / Math.max(1, rows.length)} center={`${Math.round((n('aman') / Math.max(1, rows.length)) * 100)}%`} size={70} label={t('stok.strip.healthy')} color="var(--c4)" />
				<p class="lbl text-muted">{t('stok.strip.healthy')}</p>
			</div>
		</MiniCard>
	{/snippet}
</ResourcePage>
