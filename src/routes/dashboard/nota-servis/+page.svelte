<script>
	import ResourcePage from '$lib/components/ResourcePage.svelte';
	import MiniCard from '$lib/components/MiniCard.svelte';
	import SegBar from '$lib/charts/SegBar.svelte';
	import Gauge from '$lib/charts/Gauge.svelte';
	import Spark from '$lib/charts/Spark.svelte';
	import { makeNotas } from '$lib/data/bengkel.js';
	import { NOTA_TONE } from '$lib/config/status.js';
	import { formatRupiahShort } from '$lib/utils/format.js';
	import { i18n, t } from '$lib/i18n/index.svelte.js';

	let rows = $state(makeNotas());
	let seq = 100;
	const sum = (/** @type {(r: any) => number} */ f) => rows.reduce((s, r) => s + f(r), 0);
	const method = (/** @type {string} */ m) => rows.filter((r) => r.method === m).length;
	const lunasPct = $derived(rows.length ? rows.filter((r) => r.status === 'lunas').length / rows.length : 0);

	const columns = $derived(/** @type {any[]} */ ([
		{ key: 'id', label: t('nota.col.id'), sortable: true, type: 'mono' },
		{ key: 'customer', label: t('nota.col.customer'), sortable: true, hideBelow: 'sm' },
		{ key: 'plate', label: t('nota.col.plate'), type: 'mono', hideBelow: 'lg' },
		{ key: 'jasa', label: t('nota.col.jasa'), type: 'rupiah', align: 'right', hideBelow: '2xl' },
		{ key: 'part', label: t('nota.col.part'), type: 'rupiah', align: 'right', hideBelow: '2xl' },
		{ key: 'discount', label: t('nota.col.discount'), type: 'rupiah', align: 'right', hideBelow: '2xl' },
		{ key: 'method', label: t('nota.col.method'), type: 'i18n', prefix: 'nota.method', hideBelow: 'md' },
		{ key: 'total', label: t('nota.col.total'), sortable: true, type: 'rupiah', align: 'right' },
		{ key: 'status', label: t('nota.col.status'), sortable: true, type: 'badge', prefix: 'st.nota', tones: NOTA_TONE }
	]));
	const fields = $derived(/** @type {any[]} */ ([
		{ key: 'customer', label: t('nota.col.customer'), required: true },
		{ key: 'plate', label: t('nota.col.plate'), required: true, placeholder: 'D 1234 ABC' },
		{ key: 'jasa', label: t('nota.col.jasa'), type: 'number', min: 0, required: true },
		{ key: 'part', label: t('nota.col.part'), type: 'number', min: 0, required: true },
		{ key: 'discount', label: t('nota.col.discount'), type: 'number', min: 0, required: true },
		{ key: 'method', label: t('nota.col.method'), type: 'select', options: ['tunai', 'transfer', 'qris'].map((v) => ({ value: v, label: t(`nota.method.${v}`) })) },
		{ key: 'status', label: t('nota.col.status'), type: 'select', options: ['lunas', 'dp', 'belum'].map((v) => ({ value: v, label: t(`st.nota.${v}`) })) }
	]));
	/** Total selalu dihitung ulang dari jasa + part - diskon. */
	$effect(() => {
		if (rows.some((r) => r.total !== r.jasa + r.part - r.discount)) rows = rows.map((r) => ({ ...r, total: r.jasa + r.part - r.discount }));
	});
</script>

<ResourcePage
	title={t('nota.title')}
	code="04"
	bind:rows
	{columns}
	{fields}
	searchKeys={['id', 'customer', 'plate', 'wo']}
	quick={{ key: 'status', label: t('nota.col.status'), options: [{ value: 'all', label: t('dnav.sub.semua') }, ...['lunas', 'dp', 'belum'].map((v) => ({ value: v, label: t(`st.nota.${v}`) }))] }}
	blank={() => ({ wo: '', customer: '', plate: '', jasa: 75000, part: 0, discount: 0, total: 75000, method: 'tunai', status: 'belum', paid: 0, date: '2026-12-01' })}
	nextId={() => `NT-2612-${String(1000 + ++seq).padStart(4, '0')}`}
	addLabel={t('nota.add')}
	formTitleNew={t('nota.formNew')}
	formTitleEdit={t('nota.formEdit')}
>
	{#snippet strip()}
		<MiniCard label={t('nota.strip.revenue')} value={formatRupiahShort(sum((r) => r.total), i18n.intl)} delta="+8%" tone="ok">
			<Spark kind="area" data={[8, 11, 9, 14, 12, 17, 15, 19]} label={t('nota.strip.revenue')} color="var(--c2)" />
		</MiniCard>
		<MiniCard label={t('nota.strip.method')} value={`${method('qris')} QRIS`}>
			<SegBar label={t('nota.strip.method')} items={[{ label: t('nota.method.tunai'), value: method('tunai'), color: 'var(--c1)' }, { label: t('nota.method.transfer'), value: method('transfer'), color: 'var(--c2)' }, { label: 'QRIS', value: method('qris'), color: 'var(--c4)' }]} />
		</MiniCard>
		<MiniCard label={t('nota.strip.due')} value={formatRupiahShort(sum((r) => r.total - r.paid), i18n.intl)} tone="bad" class="sm:col-span-2 xl:col-span-1">
			<div class="flex items-center gap-3">
				<Gauge value={lunasPct} center={`${Math.round(lunasPct * 100)}%`} sub={t('st.nota.lunas')} size={74} label={t('nota.strip.paidShare')} color="var(--c4)" />
				<p class="lbl text-muted">{t('nota.strip.paidShare')}</p>
			</div>
		</MiniCard>
	{/snippet}
</ResourcePage>
