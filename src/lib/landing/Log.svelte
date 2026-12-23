<script>
	import { t, tm } from '$lib/i18n/index.svelte.js';
	const rows = $derived(/** @type {{ no: string, car: string, complaint: string, action: string, quote: string, who: string }[]} */ (tm('landing.log.items')));
</script>

<section id="ulasan" class="border-t-[1.5px] border-ink py-14 sm:py-20" aria-labelledby="log-title">
	<div class="mx-auto max-w-[88rem] px-3 sm:px-6">
		<header class="grid gap-3 lg:grid-cols-12">
			<p class="lbl text-muted lg:col-span-3">{t('landing.log.label')}</p>
			<div class="lg:col-span-6">
				<h2 id="log-title" class="font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] leading-tight font-semibold text-balance">{t('landing.log.title')}</h2>
				<p class="mt-3 max-w-[56ch] leading-relaxed text-muted">{t('landing.log.lead')}</p>
			</div>
		</header>

		<div class="sheet mt-10 overflow-hidden bg-surface">
			<div class="lbl hidden grid-cols-12 gap-6 border-b-[1.5px] border-ink bg-surface-2 px-6 py-3 text-muted lg:grid">
				<span class="col-span-3">{t('landing.log.colCar')}</span>
				<span class="col-span-3">{t('landing.log.colDone')}</span>
				<span class="col-span-6">{t('landing.log.colSaid')}</span>
			</div>
			<ol class="divide-y divide-line">
				{#each rows as r (r.no)}
					<li class="grid grid-cols-1 gap-3 px-5 py-6 sm:px-6 lg:grid-cols-12 lg:gap-6">
						<div class="lg:col-span-3">
							<p class="lbl text-muted">{r.no}</p>
							<p class="mt-1 font-display text-lg font-semibold">{r.car}</p>
							<p class="mt-1 text-sm text-muted">“{r.complaint}”</p>
						</div>
						<p class="text-[0.95rem] leading-relaxed lg:col-span-3">{r.action}</p>
						<blockquote class="m-0 lg:col-span-6">
							<p class="font-display text-[1.1rem] leading-relaxed italic">“{r.quote}”</p>
							<footer class="lbl mt-2 text-muted">{r.who}</footer>
						</blockquote>
					</li>
				{/each}
			</ol>
		</div>
	</div>
</section>
