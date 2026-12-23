<script>
	import Plus from '@lucide/svelte/icons/plus';
	import Clock from '@lucide/svelte/icons/clock';
	import PageHeader from '$lib/components/PageHeader.svelte';
	import MiniCard from '$lib/components/MiniCard.svelte';
	import Badge from '$lib/components/Badge.svelte';
	import Button from '$lib/components/Button.svelte';
	import Drawer from '$lib/components/Drawer.svelte';
	import Spark from '$lib/charts/Spark.svelte';
	import Gauge from '$lib/charts/Gauge.svelte';
	import StackedBars from '$lib/charts/StackedBars.svelte';
	import Donut from '$lib/charts/Donut.svelte';
	import Heat from '$lib/charts/Heat.svelte';
	import HBars from '$lib/charts/HBars.svelte';
	import Trend from '$lib/charts/Trend.svelte';
	import { makeWorkOrders, makeSeries, WO_STATUS, TECHS } from '$lib/data/bengkel.js';
	import { WO_TONE } from '$lib/config/status.js';
	import { formatRupiah } from '$lib/utils/format.js';
	import { toast } from '$lib/stores/toast.svelte.js';
	import { link } from '$lib/utils/paths.js';
	import { i18n, t } from '$lib/i18n/index.svelte.js';

	const S = makeSeries();
	let cards = $state(makeWorkOrders().filter((w) => w.date === '2026-12-01').slice(0, 14));
	let sel = $state(/** @type {any} */ (null));
	let open = $state(false);
	const col = (/** @type {string} */ s) => cards.filter((c) => c.status === s);
	const done = $derived(col('selesai').length);
	const target = 6;
	const mil = (/** @type {number} */ n) => (n >= 1e6 ? `${new Intl.NumberFormat(i18n.intl, { maximumFractionDigits: 1 }).format(n / 1e6)}${i18n.locale === 'id' ? ' jt' : 'M'}` : String(n));
	const total = S.jasa.reduce((a, b) => a + b, 0) + S.part.reduce((a, b) => a + b, 0);
	const dayLabels = $derived(S.days.map((d) => t(`dnav.${d}`)));

	/** @param {any} c */
	function pick(c) {
		sel = c;
		open = true;
	}
	/** @param {string} s */
	function move(s) {
		cards = cards.map((c) => (c.id === sel.id ? { ...c, status: s } : c));
		sel = { ...sel, status: s };
		toast.success(t('berandaPage.moved', { s: t(`st.wo.${s}`) }));
	}
	const stripe = { masuk: 'var(--c5)', dikerjakan: 'var(--c1)', menunggu: 'var(--c3)', selesai: 'var(--c4)' };
</script>

<svelte:head><title>{t('berandaPage.title')} · {t('brand.name')}</title></svelte:head>

<PageHeader title={t('berandaPage.title')} code="00">
	{#snippet actions()}
		<Button href={link('/dashboard/work-order')}><Plus class="size-4" aria-hidden="true" />{t('wo.add')}</Button>
	{/snippet}
</PageHeader>

<div class="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
	<MiniCard label={t('berandaPage.inbound')} value="34" delta="+6 {t('berandaPage.vsLast')}" tone="ok">
		<Spark kind="bar" data={S.inbound} marks={S.hours} highlight={1} label={t('berandaPage.inbound')} color="var(--c1)" />
	</MiniCard>
	<MiniCard label={t('berandaPage.wait')} value="41 {t('berandaPage.min')}" delta="-5 {t('berandaPage.min')}" tone="ok">
		<Spark kind="line" data={S.wait} label={t('berandaPage.wait')} color="var(--c3)" />
	</MiniCard>
	<MiniCard label={t('berandaPage.target')} value="{done} / {target}">
		<div class="flex items-center gap-3">
			<Gauge value={done / target} center={`${Math.round((done / target) * 100)}%`} sub={t('berandaPage.today')} size={72} label={t('berandaPage.target')} color="var(--c4)" />
			<p class="lbl text-muted">{t('berandaPage.targetNote', { n: target - done })}</p>
		</div>
	</MiniCard>
	<MiniCard label={t('berandaPage.value')} value={formatRupiah(Math.round(total / 7 / 5000) * 5000)} delta="+9%" tone="ok">
		<Spark kind="area" data={S.tx} label={t('berandaPage.value')} color="var(--c2)" />
	</MiniCard>
</div>

<section id="papan" aria-label={t('berandaPage.board')} class="mb-6">
	<h2 class="lbl mb-2 flex items-center gap-2 text-muted"><Clock class="size-3.5" aria-hidden="true" />{t('berandaPage.board')}</h2>
	<div class="-mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-3 sm:-mx-6 sm:px-6 lg:-mx-6 lg:px-6 xl:mx-0 xl:grid xl:grid-cols-4 xl:overflow-visible xl:px-0">
		{#each WO_STATUS as s (s)}
			{@const list = col(s)}
			<section class="min-w-[16.5rem] flex-1 snap-start rounded-[10px] border-[1.5px] border-ink bg-surface-2/70" aria-label={t(`st.wo.${s}`)}>
				<header class="flex items-center justify-between border-b-[1.5px] border-ink px-3 py-2.5" style="box-shadow: inset 0 4px 0 {stripe[s]}">
					<h3 class="lbl pt-1.5">{t(`st.wo.${s}`)}</h3>
					<span class="num pt-1.5 text-sm font-semibold">{list.length}</span>
				</header>
				<ul class="grid grid-cols-1 gap-2.5 p-2.5">
					{#each list as c (c.id)}
						<li>
							<button type="button" class="block w-full rounded-[8px] border-[1.5px] border-ink bg-surface p-3 text-left transition hover:-translate-y-0.5 hover:shadow-[3px_3px_0_0_var(--ink)]" onclick={() => pick(c)}>
								<span class="flex items-center justify-between gap-2">
									<span class="num text-[0.95rem] font-bold">{c.plate}</span>
									<span class="lbl rounded-[3px] border border-ink px-1.5 py-0.5">B{c.bay}</span>
								</span>
								<span class="mt-1 block truncate text-sm text-muted">{c.car}</span>
								<span class="mt-2 flex flex-wrap items-center justify-between gap-1.5">
									<Badge tone="neutral">{t(`wo.complaint.${c.complaint}`)}</Badge>
									<span class="lbl text-muted">{c.tech.split(' ')[1]} · {c.minutes} {t('berandaPage.min')}</span>
								</span>
							</button>
						</li>
					{:else}
						<li class="lbl px-2 py-6 text-center text-muted">{t('berandaPage.emptyCol')}</li>
					{/each}
				</ul>
			</section>
		{/each}
	</div>
</section>

<div id="tren" class="grid grid-cols-1 gap-4 lg:grid-cols-12">
	<section class="rounded-[10px] border-[1.5px] border-ink bg-surface p-4 sm:p-5 lg:col-span-8" aria-label={t('berandaPage.revenue')}>
		<h2 class="lbl mb-3 text-muted">{t('berandaPage.revenue')}</h2>
		<StackedBars cats={dayLabels} label={t('berandaPage.revenue')} fmt={mil} series={[{ label: t('berandaPage.labour'), color: 'var(--c1)', values: S.jasa }, { label: t('berandaPage.parts'), color: 'var(--c2)', values: S.part }]} />
	</section>
	<section class="rounded-[10px] border-[1.5px] border-ink bg-surface p-4 sm:p-5 lg:col-span-4" aria-label={t('berandaPage.mix')}>
		<h2 class="lbl mb-3 text-muted">{t('berandaPage.mix')}</h2>
		<Donut label={t('berandaPage.mix')} center="48" sub={t('berandaPage.jobs')} items={[{ label: t('wo.action.isi'), value: 38, color: 'var(--c1)' }, { label: t('wo.action.flushing'), value: 22, color: 'var(--c2)' }, { label: t('wo.action.evaporator'), value: 16, color: 'var(--c4)' }, { label: t('wo.action.kompresor'), value: 12, color: 'var(--c3)' }, { label: t('wo.action.cek'), value: 12, color: 'var(--c5)' }]} />
	</section>

	<section id="jam" class="rounded-[10px] border-[1.5px] border-ink bg-surface p-4 sm:p-5 lg:col-span-7" aria-label={t('berandaPage.busy')}>
		<h2 class="lbl mb-3 text-muted">{t('berandaPage.busy')}</h2>
		<Heat label={t('berandaPage.busy')} unit={t('berandaPage.cars')} rows={dayLabels} cols={S.hours} values={S.heat} />
	</section>
	<section class="rounded-[10px] border-[1.5px] border-ink bg-surface p-4 sm:p-5 lg:col-span-5" aria-label={t('berandaPage.techs')}>
		<h2 class="lbl mb-3 text-muted">{t('berandaPage.techs')}</h2>
		<HBars label={t('berandaPage.techs')} color="var(--c2)" items={TECHS.slice(0, 6).map((n, i) => ({ label: n, value: 14 - i * 2 + (i % 2), text: `${14 - i * 2 + (i % 2)}` }))} />
		<h2 class="lbl mt-6 mb-3 text-muted">{t('berandaPage.funnel')}</h2>
		<HBars label={t('berandaPage.funnel')} color="var(--c1)" items={[{ label: t('berandaPage.fBook'), value: 62, text: '62' }, { label: t('berandaPage.fCame'), value: 54, text: '54' }, { label: t('berandaPage.fWork'), value: 52, text: '52' }, { label: t('berandaPage.fPaid'), value: 49, text: '49' }]} />
	</section>

	<section class="rounded-[10px] border-[1.5px] border-ink bg-surface p-4 sm:p-5 lg:col-span-12" aria-label={t('berandaPage.week')}>
		<h2 class="lbl mb-3 text-muted">{t('berandaPage.week')}</h2>
		<Trend cats={dayLabels} now={S.jasa.map((v, i) => v + S.part[i])} prev={S.prevWeek} nowLabel={t('berandaPage.thisWeek')} prevLabel={t('berandaPage.lastWeek')} label={t('berandaPage.week')} fmt={mil} />
	</section>
</div>

<Drawer bind:open title={sel ? sel.plate : ''} code={sel ? sel.id : ''}>
	{#if sel}
		<div class="grid gap-5">
			<p class="flex flex-wrap items-center gap-2"><Badge tone={WO_TONE[sel.status]} dot>{t(`st.wo.${sel.status}`)}</Badge><span class="text-sm text-muted">{sel.car} · B{sel.bay} · {sel.tech}</span></p>
			<div class="flex gap-5">
				<Gauge value={sel.low / 60} center={String(sel.low)} sub="LOW PSI" size={96} label={t('berandaPage.low')} color="var(--c4)" />
				<Gauge value={sel.high / 300} center={String(sel.high)} sub="HIGH PSI" size={96} label={t('berandaPage.high')} color="var(--c3)" />
			</div>
			<dl class="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2 text-sm">
				<dt class="lbl text-muted">{t('wo.col.complaint')}</dt><dd>{t(`wo.complaint.${sel.complaint}`)}</dd>
				<dt class="lbl text-muted">{t('wo.col.action')}</dt><dd>{t(`wo.action.${sel.action}`)}</dd>
				<dt class="lbl text-muted">{t('wo.col.gram')}</dt><dd class="num">{sel.gram} g</dd>
				<dt class="lbl text-muted">{t('berandaPage.elapsed')}</dt><dd class="num">{sel.minutes} {t('berandaPage.min')}</dd>
			</dl>
			<div>
				<p class="lbl mb-2 text-muted">{t('berandaPage.moveTo')}</p>
				<div class="flex flex-wrap gap-2">
					{#each WO_STATUS.filter((s) => s !== sel.status) as s (s)}
						<Button variant="outline" size="sm" onclick={() => move(s)}>{t(`st.wo.${s}`)}</Button>
					{/each}
				</div>
			</div>
		</div>
	{/if}
</Drawer>
