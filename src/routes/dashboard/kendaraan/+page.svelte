<script>
	import ResourcePage from '$lib/components/ResourcePage.svelte';
	import MiniCard from '$lib/components/MiniCard.svelte';
	import SegBar from '$lib/charts/SegBar.svelte';
	import Gauge from '$lib/charts/Gauge.svelte';
	import Spark from '$lib/charts/Spark.svelte';
	import { makeVehicles, CAR_TYPES } from '$lib/data/bengkel.js';
	import { FREON_TONE } from '$lib/config/status.js';
	import { formatNumber } from '$lib/utils/format.js';
	import { i18n, t } from '$lib/i18n/index.svelte.js';

	let rows = $state(makeVehicles());
	let seq = 100;
	const n = (/** @type {string} */ k, /** @type {string} */ v) => rows.filter((r) => r[k] === v).length;
	const replacedPct = $derived(rows.length ? n('comp', 'replaced') / rows.length : 0);

	const columns = $derived(/** @type {any[]} */ ([
		{ key: 'plate', label: t('kendaraan.col.plate'), sortable: true, type: 'mono' },
		{ key: 'owner', label: t('kendaraan.col.owner'), sortable: true },
		{ key: 'type', label: t('kendaraan.col.type'), sortable: true, hideBelow: 'xl' },
		{ key: 'year', label: t('kendaraan.col.year'), sortable: true, type: 'mono', hideBelow: '2xl' },
		{ key: 'freon', label: t('kendaraan.col.freon'), type: 'badge', prefix: 'freon', tones: FREON_TONE },
		{ key: 'comp', label: t('kendaraan.col.comp'), type: 'i18n', prefix: 'kendaraan.comp', hideBelow: 'xl' },
		{ key: 'evap', label: t('kendaraan.col.evap'), type: 'i18n', prefix: 'kendaraan.evap', hideBelow: 'xl' },
		{ key: 'last', label: t('kendaraan.col.last'), sortable: true, type: 'date', hideBelow: '2xl' }
	]));
	const typeOpts = $derived(CAR_TYPES.map((c) => ({ value: c.type, label: c.type })));
	const fields = $derived(/** @type {any[]} */ ([
		{ key: 'plate', label: t('kendaraan.col.plate'), required: true, placeholder: 'D 1234 ABC' },
		{ key: 'owner', label: t('kendaraan.col.owner'), required: true },
		{ key: 'phone', label: t('kendaraan.col.phone'), required: true, placeholder: '0812-5550-0000' },
		{ key: 'type', label: t('kendaraan.col.type'), type: 'select', options: typeOpts },
		{ key: 'year', label: t('kendaraan.col.year'), type: 'number', min: 1995, required: true },
		{ key: 'freon', label: t('kendaraan.col.freon'), type: 'select', options: [{ value: 'r134a', label: t('freon.r134a') }, { value: 'r1234yf', label: t('freon.r1234yf') }] },
		{ key: 'comp', label: t('kendaraan.col.comp'), type: 'select', options: [{ value: 'orig', label: t('kendaraan.comp.orig') }, { value: 'replaced', label: t('kendaraan.comp.replaced') }] },
		{ key: 'evap', label: t('kendaraan.col.evap'), type: 'select', options: [{ value: 'orig', label: t('kendaraan.evap.orig') }, { value: 'washed', label: t('kendaraan.evap.washed') }, { value: 'replaced', label: t('kendaraan.evap.replaced') }] }
	]));
</script>

<ResourcePage
	title={t('kendaraan.title')}
	code="01"
	bind:rows
	{columns}
	{fields}
	searchKeys={['plate', 'owner', 'type']}
	quick={{ key: 'freon', label: t('kendaraan.col.freon'), options: [{ value: 'all', label: t('dnav.sub.semua') }, { value: 'r134a', label: t('freon.r134a') }, { value: 'r1234yf', label: t('freon.r1234yf') }] }}
	blank={() => ({ plate: '', owner: '', phone: '', type: CAR_TYPES[0].type, year: 2018, freon: 'r134a', comp: 'orig', compDate: '', evap: 'orig', evapDate: '', visits: 1, last: '2026-12-01' })}
	nextId={() => `KND-${String(++seq).padStart(3, '0')}`}
	addLabel={t('kendaraan.add')}
	formTitleNew={t('kendaraan.formNew')}
	formTitleEdit={t('kendaraan.formEdit')}
>
	{#snippet strip()}
		<MiniCard label={t('kendaraan.strip.total')} value={formatNumber(rows.length, i18n.intl)} delta="+4" tone="ok">
			<Spark kind="bar" data={[2, 3, 1, 4, 3, 5, 2, 4]} label={t('kendaraan.strip.newPerMonth')} highlight={7} />
		</MiniCard>
		<MiniCard label={t('kendaraan.strip.freon')} value={`${n('freon', 'r134a')} / ${n('freon', 'r1234yf')}`}>
			<SegBar label={t('kendaraan.strip.freon')} items={[{ label: t('freon.r134a'), value: n('freon', 'r134a'), color: 'var(--c1)' }, { label: t('freon.r1234yf'), value: n('freon', 'r1234yf'), color: 'var(--c2)' }]} />
		</MiniCard>
		<MiniCard label={t('kendaraan.strip.comp')} value={`${Math.round(replacedPct * 100)}%`}>
			<div class="flex items-center gap-3">
				<Gauge value={replacedPct} center={`${n('comp', 'replaced')}`} sub={`/ ${rows.length}`} size={70} label={t('kendaraan.strip.comp')} color="var(--c2)" />
				<p class="lbl text-muted">{t('kendaraan.strip.compNote')}</p>
			</div>
		</MiniCard>
	{/snippet}
</ResourcePage>
