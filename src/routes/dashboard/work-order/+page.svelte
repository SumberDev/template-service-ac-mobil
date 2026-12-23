<script>
	import ResourcePage from '$lib/components/ResourcePage.svelte';
	import MiniCard from '$lib/components/MiniCard.svelte';
	import SegBar from '$lib/charts/SegBar.svelte';
	import HBars from '$lib/charts/HBars.svelte';
	import Spark from '$lib/charts/Spark.svelte';
	import { makeWorkOrders, COMPLAINTS, ACTIONS, TECHS, WO_STATUS } from '$lib/data/bengkel.js';
	import { WO_TONE } from '$lib/config/status.js';
	import { formatNumber } from '$lib/utils/format.js';
	import { i18n, t } from '$lib/i18n/index.svelte.js';

	let rows = $state(makeWorkOrders());
	let seq = 100;
	const n = (/** @type {string} */ k, /** @type {string} */ v) => rows.filter((r) => r[k] === v).length;
	const gram = $derived(rows.filter((r) => r.date === '2026-12-01').reduce((s, r) => s + r.gram, 0));
	const tone = { dingin: 'var(--c1)', macet: 'var(--c3)', berisik: 'var(--c2)', bau: 'var(--c4)', bocor: 'var(--c5)' };

	const columns = $derived(/** @type {any[]} */ ([
		{ key: 'id', label: t('wo.col.id'), sortable: true, type: 'mono' },
		{ key: 'plate', label: t('wo.col.plate'), sortable: true, type: 'mono' },
		{ key: 'complaint', label: t('wo.col.complaint'), type: 'i18n', prefix: 'wo.complaint', hideBelow: 'sm' },
		{ key: 'low', label: t('wo.col.pressure'), type: 'psi', hideBelow: '2xl' },
		{ key: 'action', label: t('wo.col.action'), type: 'i18n', prefix: 'wo.action', hideBelow: 'lg' },
		{ key: 'gram', label: t('wo.col.gram'), sortable: true, type: 'num', align: 'right', suffix: ' g', hideBelow: 'md' },
		{ key: 'tech', label: t('wo.col.tech'), hideBelow: '2xl' },
		{ key: 'bay', label: t('wo.col.bay'), sortable: true, type: 'mono', hideBelow: '2xl' },
		{ key: 'status', label: t('wo.col.status'), sortable: true, type: 'badge', prefix: 'st.wo', tones: WO_TONE }
	]));
	const opts = (/** @type {string[]} */ list, /** @type {string} */ p) => list.map((v) => ({ value: v, label: t(`${p}.${v}`) }));
	const fields = $derived(/** @type {any[]} */ ([
		{ key: 'plate', label: t('wo.col.plate'), required: true, placeholder: 'D 1234 ABC' },
		{ key: 'car', label: t('wo.col.car'), required: true },
		{ key: 'complaint', label: t('wo.col.complaint'), type: 'select', options: opts(COMPLAINTS, 'wo.complaint') },
		{ key: 'action', label: t('wo.col.action'), type: 'select', options: opts(ACTIONS, 'wo.action') },
		{ key: 'low', label: t('wo.form.low'), type: 'number', min: 0, required: true },
		{ key: 'high', label: t('wo.form.high'), type: 'number', min: 0, required: true },
		{ key: 'gram', label: t('wo.col.gram'), type: 'number', min: 0, required: true },
		{ key: 'tech', label: t('wo.col.tech'), type: 'select', options: TECHS.map((v) => ({ value: v, label: v })) },
		{ key: 'bay', label: t('wo.col.bay'), type: 'number', min: 1, required: true },
		{ key: 'status', label: t('wo.col.status'), type: 'select', options: opts(WO_STATUS, 'st.wo') }
	]));
</script>

<ResourcePage
	title={t('wo.title')}
	code="02"
	bind:rows
	{columns}
	{fields}
	searchKeys={['id', 'plate', 'car', 'tech']}
	quick={{ key: 'status', label: t('wo.col.status'), options: [{ value: 'all', label: t('dnav.sub.semua') }, ...opts(WO_STATUS, 'st.wo')] }}
	blank={() => ({ plate: '', car: '', complaint: 'dingin', action: 'cek', low: 30, high: 190, gram: 0, tech: TECHS[0], bay: 1, status: 'masuk', minutes: 0, date: '2026-12-01' })}
	nextId={() => `WO-2612-${String(++seq).padStart(3, '0')}`}
	addLabel={t('wo.add')}
	formTitleNew={t('wo.formNew')}
	formTitleEdit={t('wo.formEdit')}
>
	{#snippet strip()}
		<MiniCard label={t('wo.strip.status')} value={formatNumber(rows.length, i18n.intl)}>
			<SegBar label={t('wo.strip.status')} items={WO_STATUS.map((s, i) => ({ label: t(`st.wo.${s}`), value: n('status', s), color: ['var(--c5)', 'var(--c1)', 'var(--c3)', 'var(--c4)'][i] }))} />
		</MiniCard>
		<MiniCard label={t('wo.strip.complaint')} value={t('wo.strip.top', { c: t(`wo.complaint.${COMPLAINTS.reduce((a, b) => (n('complaint', a) >= n('complaint', b) ? a : b))}`) })}>
			<HBars label={t('wo.strip.complaint')} items={COMPLAINTS.slice(0, 4).map((c) => ({ label: t(`wo.complaint.${c}`), value: n('complaint', c) }))} color={tone.dingin} />
		</MiniCard>
		<MiniCard label={t('wo.strip.freon')} value={`${formatNumber(gram, i18n.intl)} g`} delta="+12%" tone="ok" class="sm:col-span-2 xl:col-span-1">
			<Spark kind="area" data={[150, 300, 250, 450, 400, 550, 500, 650]} label={t('wo.strip.freon')} color="var(--c2)" />
		</MiniCard>
	{/snippet}
</ResourcePage>
