<script>
	import ResourcePage from '$lib/components/ResourcePage.svelte';
	import MiniCard from '$lib/components/MiniCard.svelte';
	import SegBar from '$lib/charts/SegBar.svelte';
	import Gauge from '$lib/charts/Gauge.svelte';
	import HBars from '$lib/charts/HBars.svelte';
	import { makeWarranties } from '$lib/data/bengkel.js';
	import { GARANSI_TONE } from '$lib/config/status.js';
	import { t } from '$lib/i18n/index.svelte.js';

	let rows = $state(makeWarranties());
	let seq = 100;
	const n = (/** @type {string} */ v) => rows.filter((r) => r.status === v).length;
	const soon = $derived(rows.filter((r) => r.status === 'segera').sort((a, b) => a.left - b.left).slice(0, 4));

	const columns = $derived(/** @type {any[]} */ ([
		{ key: 'id', label: t('garansi.col.id'), sortable: true, type: 'mono' },
		{ key: 'nota', label: t('garansi.col.nota'), type: 'mono', hideBelow: '2xl' },
		{ key: 'plate', label: t('garansi.col.plate'), type: 'mono' },
		{ key: 'customer', label: t('garansi.col.customer'), hideBelow: 'md' },
		{ key: 'type', label: t('garansi.col.type'), type: 'i18n', prefix: 'garansi.type', hideBelow: 'sm' },
		{ key: 'end', label: t('garansi.col.end'), sortable: true, type: 'date', hideBelow: 'sm' },
		{ key: 'check', label: t('garansi.col.check'), type: 'i18n', prefix: 'garansi.check', hideBelow: '2xl' },
		{ key: 'status', label: t('garansi.col.status'), sortable: true, type: 'badge', prefix: 'st.garansi', tones: GARANSI_TONE }
	]));
	const fields = $derived(/** @type {any[]} */ ([
		{ key: 'nota', label: t('garansi.col.nota'), required: true, placeholder: 'NT-2612-0001' },
		{ key: 'plate', label: t('garansi.col.plate'), required: true, placeholder: 'D 1234 ABC' },
		{ key: 'customer', label: t('garansi.col.customer'), required: true },
		{ key: 'type', label: t('garansi.col.type'), type: 'select', options: ['kompresor', 'kebocoran'].map((v) => ({ value: v, label: t(`garansi.type.${v}`) })) },
		{ key: 'end', label: t('garansi.col.end'), type: 'date', required: true },
		{ key: 'status', label: t('garansi.col.status'), type: 'select', options: ['aktif', 'segera', 'habis', 'klaim'].map((v) => ({ value: v, label: t(`st.garansi.${v}`) })) },
		{ key: 'check', label: t('garansi.col.check'), type: 'select', options: ['none', 'cocok', 'bukan', 'perlu'].map((v) => ({ value: v, label: t(`garansi.check.${v}`) })) }
	]));
</script>

<ResourcePage
	title={t('garansi.title')}
	code="05"
	bind:rows
	{columns}
	{fields}
	searchKeys={['id', 'nota', 'plate', 'customer']}
	quick={{ key: 'status', label: t('garansi.col.status'), options: [{ value: 'all', label: t('dnav.sub.semua') }, ...['aktif', 'segera', 'klaim', 'habis'].map((v) => ({ value: v, label: t(`st.garansi.${v}`) }))] }}
	blank={() => ({ nota: '', plate: '', customer: '', type: 'kebocoran', start: '2026-12-01', end: '2027-01-01', left: 30, status: 'aktif', check: 'none' })}
	nextId={() => `GR-${String(1000 + ++seq).padStart(4, '0')}`}
	addLabel={t('garansi.add')}
	formTitleNew={t('garansi.formNew')}
	formTitleEdit={t('garansi.formEdit')}
>
	{#snippet strip()}
		<MiniCard label={t('garansi.strip.status')} value={`${n('aktif')} ${t('st.garansi.aktif')}`}>
			<SegBar label={t('garansi.strip.status')} items={[{ label: t('st.garansi.aktif'), value: n('aktif'), color: 'var(--c4)' }, { label: t('st.garansi.segera'), value: n('segera'), color: 'var(--c1)' }, { label: t('st.garansi.klaim'), value: n('klaim'), color: 'var(--c3)' }, { label: t('st.garansi.habis'), value: n('habis'), color: 'var(--c5)' }]} />
		</MiniCard>
		<MiniCard label={t('garansi.strip.soon')} value={`${n('segera')} ${t('garansi.strip.cards')}`} tone="bad">
			<HBars label={t('garansi.strip.soon')} items={soon.map((s) => ({ label: s.plate, value: Math.max(1, 15 - s.left), text: t('garansi.strip.days', { n: s.left }) }))} color="var(--c1)" />
		</MiniCard>
		<MiniCard label={t('garansi.strip.claim')} value={`${n('klaim')} / ${rows.length}`} class="sm:col-span-2 xl:col-span-1">
			<div class="flex items-center gap-3">
				<Gauge value={n('klaim') / Math.max(1, rows.length)} center={`${Math.round((n('klaim') / Math.max(1, rows.length)) * 100)}%`} size={70} label={t('garansi.strip.claim')} color="var(--c3)" />
				<p class="lbl text-muted">{t('garansi.strip.claimNote')}</p>
			</div>
		</MiniCard>
	{/snippet}
</ResourcePage>
