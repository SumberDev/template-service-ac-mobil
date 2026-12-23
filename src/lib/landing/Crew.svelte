<script>
	import Kawung from './Kawung.svelte';
	import { t, tm } from '$lib/i18n/index.svelte.js';
	const crew = $derived(/** @type {{ code: string, name: string, role: string, note: string, ini: string }[]} */ (tm('landing.crew.items')));
	const offs = ['lg:mt-0', 'lg:mt-14', 'lg:mt-6', 'lg:mt-20'];
</script>

<section id="teknisi" class="border-t-[1.5px] border-ink py-14 sm:py-20" aria-labelledby="crew-title">
	<div class="mx-auto max-w-[88rem] px-3 sm:px-6">
		<header class="grid gap-3 lg:grid-cols-12">
			<p class="lbl text-muted lg:col-span-3">{t('landing.crew.label')}</p>
			<div class="lg:col-span-6">
				<h2 id="crew-title" class="font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] leading-tight font-semibold text-balance">{t('landing.crew.title')}</h2>
				<p class="mt-3 max-w-[56ch] leading-relaxed text-muted">{t('landing.crew.lead')}</p>
			</div>
		</header>
		<ul class="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
			{#each crew as c, i (c.code)}
				<li class="sheet relative overflow-hidden bg-surface p-5 {offs[i]}">
					<span class="absolute top-3 right-3 size-3 rounded-full border-[1.5px] border-ink bg-page" aria-hidden="true"></span>
					<div class="relative grid size-20 place-items-center overflow-hidden leaf bg-primary-soft text-accent">
						<Kawung class="opacity-40" size={28} />
						<span class="relative font-display text-2xl font-semibold text-primary-soft-fg">{c.ini}</span>
					</div>
					<p class="lbl mt-4 text-muted">{c.code}</p>
					<h3 class="mt-1 font-display text-xl font-semibold">{c.name}</h3>
					<p class="mt-0.5 text-sm font-medium">{c.role}</p>
					<p class="mt-3 text-sm leading-relaxed text-muted">{c.note}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>
