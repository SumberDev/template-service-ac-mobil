<script>
	import { STATIONS } from '$lib/three/diorama.js';
	import Photo from './Photo.svelte';
	import Art from './Art.svelte';
	import NotaArt from './NotaArt.svelte';
	import Kawung from './Kawung.svelte';
	import { t, tm } from '$lib/i18n/index.svelte.js';

	/** Komposisi tiap stasiun dibuat berbeda: kolom, tumpang tindih, bentuk bingkai. */
	const layout = {
		tunggu: { photo: 'lg:col-span-5 lg:col-start-1', text: 'lg:col-span-5 lg:col-start-7 lg:self-center', frame: 'leaf aspect-[4/3]', pos: '50% 40%' },
		bay: { photo: 'lg:col-span-8 lg:col-start-5 lg:row-start-1', text: 'lg:col-span-5 lg:col-start-1 lg:row-start-1 lg:self-end lg:-mr-20 lg:mb-[-2.5rem] z-10 sheet slab bg-surface p-5 sm:p-7', frame: 'leaf-r aspect-[16/10]', pos: '50% 50%' },
		kabin: { photo: 'lg:col-span-7 lg:col-start-1', text: 'lg:col-span-4 lg:col-start-9 lg:self-center', frame: 'aspect-[16/9] rounded-[10px]', pos: '50% 50%' },
		freon: { photo: 'lg:col-span-5 lg:col-start-8 lg:row-start-1', text: 'lg:col-span-6 lg:col-start-1 lg:row-start-1 lg:self-center', frame: 'leaf aspect-[1/1]', pos: '50% 55%' },
		rak: { photo: 'lg:col-span-5 lg:col-start-2', text: 'lg:col-span-5 lg:col-start-8 lg:mt-24', frame: 'leaf-r aspect-[4/3]', pos: '50% 50%' },
		kasir: { photo: 'lg:col-span-5 lg:col-start-7 lg:row-start-1 lg:mt-6', text: 'lg:col-span-5 lg:col-start-1 lg:row-start-1', frame: '', pos: '' }
	};
</script>

<section id="tur" class="relative border-t-[1.5px] border-ink py-14 sm:py-20" aria-labelledby="tur-title">
	<div class="mx-auto max-w-[88rem] px-3 sm:px-6">
		<header class="grid gap-3 lg:grid-cols-12">
			<p class="lbl text-muted lg:col-span-3">{t('landing.tur.label')}</p>
			<div class="lg:col-span-7">
				<h2 id="tur-title" class="font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] leading-tight font-semibold text-balance">{t('landing.tur.title')}</h2>
				<p class="mt-3 max-w-[58ch] leading-relaxed text-muted">{t('landing.tur.lead')}</p>
			</div>
		</header>

		<div class="mt-12 flex flex-col gap-16 sm:gap-24">
			{#each STATIONS as s (s.id)}
				{@const L = layout[/** @type {keyof typeof layout} */ (s.id)]}
				{@const items = tm(`landing.station.${s.id}.items`)}
				<article id="tur-{s.id}" class="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-x-6">
					<div class="{L.photo} relative">
						{#if s.photo || s.art}
							<div class="{L.frame} relative overflow-hidden border-[1.5px] border-ink bg-surface-2">
								{#if s.photo}
									<Photo name={/** @type {any} */ (s.photo)} alt={t(`landing.station.${s.id}.alt`)} sizes="(min-width: 1024px) 55vw, 94vw" pos={L.pos} />
								{:else}
									<Art kind={/** @type {any} */ (s.art)} label={t(`landing.station.${s.id}.alt`)} />
								{/if}
							</div>
							<span class="lbl absolute -top-3 left-4 rounded-full border-2 border-ink bg-primary px-3 py-1 text-primary-fg">{t('landing.tur.station')} {s.code}</span>
						{:else}
							<div class="relative overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-surface-2 px-4 py-10 text-accent">
								<Kawung class="opacity-25" />
								<div class="relative text-fg"><NotaArt /></div>
							</div>
							<span class="lbl absolute -top-3 left-4 rounded-full border-2 border-ink bg-primary px-3 py-1 text-primary-fg">{t('landing.tur.station')} {s.code}</span>
						{/if}
					</div>
					<div class="{L.text}">
						<p class="lbl text-muted">{t('landing.tur.station')} {s.code}</p>
						<h3 class="mt-1.5 font-display text-2xl font-semibold">{t(`landing.station.${s.id}.name`)}</h3>
						<p class="mt-3 max-w-[52ch] leading-relaxed text-muted">{t(`landing.station.${s.id}.long`)}</p>
						<ul class="mt-5 grid max-w-md grid-cols-1 gap-2.5">
							{#each items as it (it.n)}
								<li class="flex items-baseline gap-2">
									<span class="text-[0.95rem]">{it.n}</span>
									<span class="leader" aria-hidden="true"></span>
									<span class="num shrink-0 text-sm font-semibold whitespace-nowrap">{it.p}</span>
								</li>
							{/each}
						</ul>
						{#if s.id === 'freon'}
							<div class="mt-6 flex items-end gap-5">
								{#each [['L', 'var(--c4)', -40], ['H', 'var(--c3)', 28]] as [lab, col, ang] (lab)}
									<figure class="m-0 text-center">
										<svg viewBox="-48 -48 96 96" class="size-28 text-fg" role="img" aria-label={t(`landing.tur.gauge${lab}`)}>
											<circle r="44" fill="var(--surface)" stroke="var(--ink)" stroke-width="3" />
											<circle r="35" fill="none" stroke={col} stroke-width="5" stroke-dasharray="3 5" />
											<path d="M-30 14 A33 33 0 0 1 0 -33" fill="none" stroke={col} stroke-width="4" />
											<line x1="0" y1="0" x2="0" y2="-28" stroke="var(--ink)" stroke-width="3.5" stroke-linecap="round" transform="rotate({ang})" />
											<circle r="4.5" fill="var(--ink)" />
										</svg>
										<figcaption class="lbl mt-1 text-muted">{t(`landing.tur.gauge${lab}`)}</figcaption>
									</figure>
								{/each}
							</div>
						{/if}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>
