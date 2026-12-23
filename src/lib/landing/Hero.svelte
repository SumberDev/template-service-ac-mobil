<script>
	import { onMount } from 'svelte';
	import ArrowRight from '@lucide/svelte/icons/arrow-right';
	import ThreeCanvas from '$lib/three/ThreeCanvas.svelte';
	import { ASPECT, STATIONS, svgFaces, toPercent } from '$lib/three/diorama.js';
	import Button from '$lib/components/Button.svelte';
	import Photo from './Photo.svelte';
	import Art from './Art.svelte';
	import NotaArt from './NotaArt.svelte';
	import { booking } from '$lib/stores/booking.svelte.js';
	import { t } from '$lib/i18n/index.svelte.js';

	let active = $state('bay');
	/** garis ukur ala gambar teknis, dari proyeksi yang sama dengan diorama */
	const W = 740;
	const Hh = 740 / ASPECT;
	/** @param {number} x @param {number} z */
	const dp = (x, z) => {
		const q = toPercent(x, 0, z);
		return [(q.left * W) / 100, (q.top * Hh) / 100];
	};
	const dimA = [dp(-6, 4.7), dp(6, 4.7)];
	const dimB = [dp(6.8, -4), dp(6.8, 4)];
	/** @param {number[][]} d */
	const mid = (d) => [(d[0][0] + d[1][0]) / 2, (d[0][1] + d[1][1]) / 2];
	let show3d = $state(false);
	const faces = svgFaces();
	/** posisi tag relatif terhadap benda (persen kanvas), dijauhkan dari benda supaya garis anotasi terbaca */
	const OFF = { tunggu: [3, -19], bay: [-4, -27], kabin: [17, -22], freon: [-11, 13], rak: [-13, -6], kasir: [-3, 20] };
	const spots = STATIONS.map((s) => ({ ...s, pos: toPercent(...s.at), off: /** @type {[number, number]} */ (OFF[/** @type {keyof typeof OFF} */ (s.id)]) }));
	const current = $derived(STATIONS.find((s) => s.id === active) ?? STATIONS[1]);

	onMount(() => {
		show3d = window.matchMedia('(min-width: 768px)').matches;
	});
</script>

<section class="relative mx-auto max-w-[88rem] px-3 pt-6 pb-10 sm:px-6 lg:pt-8 lg:pb-16" aria-labelledby="hero-title">
	<div class="grid grid-cols-1 gap-x-6 gap-y-6 lg:grid-cols-12 lg:gap-y-8">
		<!-- judul terbuka di atas kertas, bukan kotak -->
		<div class="border-t-[3px] border-ink pt-3 lg:col-span-8 lg:col-start-1 lg:row-start-1">
			<p class="lbl text-muted">{t('landing.hero.label')}</p>
			<h1 id="hero-title" class="mt-3 font-display text-[clamp(2rem,1.1rem+2.4vw,3.15rem)] leading-[1.04] font-semibold text-balance">
				{t('landing.hero.title')}
			</h1>
		</div>
		<div class="lg:col-span-4 lg:col-start-9 lg:row-start-1 lg:self-end lg:border-l-[1.5px] lg:border-ink lg:pl-5">
			<p class="max-w-[48ch] text-[1.02rem] leading-relaxed text-muted">{t('landing.hero.lead')}</p>
			<div class="mt-5 flex flex-wrap items-center gap-3">
				<Button size="lg" onclick={() => booking.show()}>{t('landing.hero.book')}</Button>
				<Button size="lg" variant="outline" href="#tarif">{t('landing.hero.tarif')}</Button>
			</div>
			<p class="lbl mt-4 border-t border-dashed border-line pt-3 text-muted">{t('landing.hero.note')}</p>
		</div>

		<!-- denah bengkel -->
		<div class="relative hidden md:block lg:col-span-8 lg:col-start-1 lg:row-start-2">
			<figure class="crop m-0 border-[1.5px] border-ink bg-page/40" aria-label={t('landing.diorama.title')}>
				<figcaption class="lbl flex items-center justify-between gap-3 border-b-[1.5px] border-ink bg-surface px-3 py-2 text-fg">
					<span>{t('landing.diorama.title')}</span>
					<span class="hidden text-muted sm:inline">{t('landing.diorama.hint')}</span>
				</figcaption>
				<div class="relative w-full overflow-hidden" style="aspect-ratio: {ASPECT}">
					{#if show3d}
						<div class="absolute inset-0">
							<ThreeCanvas class="size-full" load={() => import('$lib/three/scenes/diorama.js')} label={t('landing.diorama.alt')}>
								{#snippet fallback()}
									{@render flat()}
								{/snippet}
							</ThreeCanvas>
						</div>
					{:else}
						{@render flat()}
					{/if}
					<svg viewBox="0 0 {W} {Hh}" class="pointer-events-none absolute inset-0 z-[5] size-full text-accent" aria-hidden="true" focusable="false">
						{#each [dimA, dimB] as d, i (i)}
							{@const m = mid(d)}
							<g stroke="currentColor" stroke-width="1.4" fill="none">
								<line x1={d[0][0]} y1={d[0][1]} x2={d[1][0]} y2={d[1][1]} />
								<line x1={d[0][0] - 5} y1={d[0][1] - 5} x2={d[0][0] + 5} y2={d[0][1] + 5} />
								<line x1={d[1][0] - 5} y1={d[1][1] - 5} x2={d[1][0] + 5} y2={d[1][1] + 5} />
							</g>
							<text x={m[0]} y={m[1] + 15} text-anchor="middle" font-size="11" letter-spacing="1.5" fill="currentColor" font-family="ui-monospace, monospace" transform={i ? `rotate(-30 ${m[0]} ${m[1]})` : `rotate(30 ${m[0]} ${m[1]})`}>{t(i ? 'landing.diorama.dimD' : 'landing.diorama.dimW')}</text>
						{/each}
						<!-- garis anotasi dari benda ke tag stasiun -->
						{#each spots as s (s.id)}
							<g stroke="var(--ink)" stroke-width={active === s.id ? 2 : 1.2} fill="none">
								<line x1={(s.pos.left * W) / 100} y1={(s.pos.top * Hh) / 100} x2={((s.pos.left + s.off[0]) * W) / 100} y2={((s.pos.top + s.off[1]) * Hh) / 100} />
								<circle cx={(s.pos.left * W) / 100} cy={(s.pos.top * Hh) / 100} r="5" fill={active === s.id ? 'var(--primary)' : 'var(--surface)'} />
							</g>
						{/each}
					</svg>
					{#each spots as s (s.id)}
						<button
							type="button"
							class="absolute z-10 flex h-8 -translate-x-1/2 -translate-y-1/2 items-center gap-1.5 rounded-[3px] border-2 border-ink px-2 font-mono text-xs font-bold whitespace-nowrap transition duration-300
								{active === s.id ? 'bg-primary text-primary-fg shadow-[3px_3px_0_0_var(--ink)]' : 'bg-surface text-fg hover:bg-primary hover:text-primary-fg'}"
							style="left: {s.pos.left + s.off[0]}%; top: {s.pos.top + s.off[1]}%"
							aria-label={t(`landing.station.${s.id}.name`)}
							aria-pressed={active === s.id}
							onmouseenter={() => (active = s.id)}
							onfocus={() => (active = s.id)}
							onclick={() => (active = s.id)}
						>
							{s.code}
							{#if active === s.id}<span class="lbl font-semibold tracking-wider">{t(`landing.station.${s.id}.name`)}</span>{/if}
						</button>
					{/each}
				</div>
			</figure>
		</div>

		<!-- daftar stasiun dan kartu aktif -->
		<aside class="hidden md:block lg:col-span-4 lg:col-start-9 lg:row-start-2" aria-label={t('landing.diorama.title')}>
			<ul class="border-[1.5px] border-ink bg-surface">
				{#each STATIONS as s (s.id)}
					<li class="border-b border-line last:border-b-0">
						<button
							type="button"
							class="flex w-full items-center gap-3 px-3 py-2 text-left transition {active === s.id ? 'bg-primary-soft' : 'hover:bg-surface-2'}"
							aria-pressed={active === s.id}
							onmouseenter={() => (active = s.id)}
							onfocus={() => (active = s.id)}
							onclick={() => (active = s.id)}
						>
							<span class="grid size-7 shrink-0 place-items-center rounded-[3px] border-2 border-ink font-mono text-xs font-bold {active === s.id ? 'bg-primary text-primary-fg' : 'bg-surface'}">{s.code}</span>
							<span class="font-display font-semibold">{t(`landing.station.${s.id}.name`)}</span>
						</button>
					</li>
				{/each}
			</ul>
			<div class="mt-4 border-[1.5px] border-ink bg-surface" aria-live="polite">
				<div class="relative aspect-[16/9] border-b-[1.5px] border-ink bg-surface-2">
					<div class="absolute inset-0">
						{#if current.photo}
							<Photo name={/** @type {any} */ (current.photo)} alt={t(`landing.station.${current.id}.alt`)} sizes="(min-width: 1024px) 30vw, 40vw" eager pos="50% 45%" />
						{:else if current.art}
							<Art kind={/** @type {any} */ (current.art)} label={t(`landing.station.${current.id}.alt`)} />
						{:else}
							<div class="grid size-full place-items-center overflow-hidden p-3"><div class="w-full max-w-[16rem] scale-90"><NotaArt /></div></div>
						{/if}
					</div>
				</div>
				<div class="p-4">
					<p class="text-sm leading-relaxed text-muted">{t(`landing.station.${current.id}.desc`)}</p>
					<a href="#tur-{current.id}" class="lbl mt-2 inline-flex items-center gap-1.5 py-1 text-fg underline underline-offset-4 hover:text-muted">
						{t('landing.hero.more')} <ArrowRight class="size-3.5" aria-hidden="true" />
					</a>
				</div>
			</div>
		</aside>

		<!-- HP: daftar stasiun -->
		<div class="md:hidden">
			<p class="lbl mb-2 text-muted">{t('landing.diorama.title')}</p>
			<div class="sheet divide-y divide-line bg-surface">
				{#each STATIONS as s, i (s.id)}
					<details open={i === 1}>
						<summary class="flex min-h-12 cursor-pointer list-none items-center gap-3 px-4 py-3 marker:content-none">
							<span class="lbl grid size-7 shrink-0 place-items-center rounded-full border-2 border-ink bg-primary text-primary-fg">{s.code}</span>
							<span class="flex-1 font-display font-semibold">{t(`landing.station.${s.id}.name`)}</span>
							<span class="lbl text-muted" aria-hidden="true">+</span>
						</summary>
						<div class="px-4 pb-4">
							{#if s.photo || s.art}
								<div class="leaf aspect-[4/3] overflow-hidden">
									{#if s.photo}
										<Photo name={/** @type {any} */ (s.photo)} alt={t(`landing.station.${s.id}.alt`)} sizes="90vw" />
									{:else}
										<Art kind={/** @type {any} */ (s.art)} label={t(`landing.station.${s.id}.alt`)} />
									{/if}
								</div>
							{:else}
								<NotaArt />
							{/if}
							<p class="mt-3 text-sm leading-relaxed text-muted">{t(`landing.station.${s.id}.desc`)}</p>
							<a href="#tur-{s.id}" class="lbl mt-2 inline-block py-2 underline underline-offset-4">{t('landing.hero.more')}</a>
						</div>
					</details>
				{/each}
			</div>
		</div>
	</div>
</section>

{#snippet flat()}
	<svg viewBox="0 0 740 {740 / ASPECT}" class="dio absolute inset-0 size-full" aria-hidden="true" focusable="false">
		{#each faces as f, i (i)}
			<g class="k-{f.c}">
				<polygon class="t" points={f.top} />
				<polygon class="l" points={f.left} />
				<polygon class="r" points={f.right} />
			</g>
		{/each}
	</svg>
{/snippet}

<style>
	.dio {
		--k-floor: #d8ccb2;
		--k-wall: #cfdcc0;
		--k-primary: var(--primary);
		--k-sogan: #6b3f26;
		--k-brick: #b5432a;
		--k-shelf: #9a6a46;
		--k-cream: #f1e8d2;
		--k-rug: #e9d9a8;
		--k-bay: #cbbf9f;
		--k-dark: #2b221c;
		--k-metal: #b9b3a7;
		--k-glass: #a8c0b8;
	}
	:global(.dark) .dio {
		--k-floor: #4a3d31;
		--k-wall: #46553f;
		--k-sogan: #8f5e3c;
		--k-brick: #a8402a;
		--k-shelf: #80593a;
		--k-cream: #cdc1a6;
		--k-rug: #6d5c3b;
		--k-bay: #5b4c3b;
		--k-metal: #9d978b;
		--k-glass: #5d746d;
	}
	.t {
		fill: var(--b);
	}
	.l {
		fill: color-mix(in oklab, var(--b), black 14%);
	}
	.r {
		fill: color-mix(in oklab, var(--b), black 28%);
	}
	.k-floor { --b: var(--k-floor); }
	.k-wall { --b: var(--k-wall); }
	.k-primary { --b: var(--k-primary); }
	.k-sogan { --b: var(--k-sogan); }
	.k-brick { --b: var(--k-brick); }
	.k-shelf { --b: var(--k-shelf); }
	.k-cream { --b: var(--k-cream); }
	.k-rug { --b: var(--k-rug); }
	.k-bay { --b: var(--k-bay); }
	.k-dark { --b: var(--k-dark); }
	.k-metal { --b: var(--k-metal); }
	.k-glass { --b: var(--k-glass); }
	details > summary::-webkit-details-marker {
		display: none;
	}
</style>
