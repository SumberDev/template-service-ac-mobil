<script>
	import { t, tm } from '$lib/i18n/index.svelte.js';
	const jasa = $derived(/** @type {{ n: string, p: string }[]} */ (tm('landing.tarif.jasa')));
	const freon = $derived(/** @type {{ n: string, p: string }[]} */ (tm('landing.tarif.freon')));
	const groups = $derived(/** @type {{ g: string, ex: string }[]} */ (tm('landing.tarif.groups')));
	const parts = $derived(/** @type {{ n: string, v: string[] }[]} */ (tm('landing.tarif.parts')));
</script>

<section id="tarif" class="border-t-[1.5px] border-ink py-14 sm:py-20" aria-labelledby="tarif-title">
	<div class="mx-auto max-w-[88rem] px-3 sm:px-6">
		<header class="grid gap-3 lg:grid-cols-12">
			<p class="lbl text-muted lg:col-span-3">{t('landing.tarif.label')}</p>
			<div class="lg:col-span-6">
				<h2 id="tarif-title" class="font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] leading-tight font-semibold text-balance">{t('landing.tarif.title')}</h2>
				<p class="mt-3 max-w-[56ch] leading-relaxed text-muted">{t('landing.tarif.lead')}</p>
			</div>
		</header>

		<div class="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-6">
			<div class="sheet bg-surface p-5 sm:p-7 lg:col-span-5">
				<h3 class="lbl mb-4 border-b-[1.5px] border-ink pb-2">{t('landing.tarif.jasaTitle')}</h3>
				<ul class="grid grid-cols-1 gap-3">
					{#each jasa as it (it.n)}
						<li class="flex items-baseline gap-2"><span>{it.n}</span><span class="leader" aria-hidden="true"></span><span class="num shrink-0 font-semibold whitespace-nowrap">{it.p}</span></li>
					{/each}
				</ul>
			</div>
			<div class="sheet bg-surface p-5 sm:p-7 lg:col-span-6 lg:col-start-7 lg:mt-12">
				<h3 class="lbl mb-4 border-b-[1.5px] border-ink pb-2">{t('landing.tarif.freonTitle')}</h3>
				<ul class="grid grid-cols-1 gap-3">
					{#each freon as it (it.n)}
						<li class="flex items-baseline gap-2"><span>{it.n}</span><span class="leader" aria-hidden="true"></span><span class="num shrink-0 font-semibold whitespace-nowrap">{it.p}</span></li>
					{/each}
				</ul>
				<p class="mt-5 border-t border-dashed border-line pt-3 text-sm text-muted">{t('landing.tarif.freonNote')}</p>
			</div>

			<div class="crop sheet min-w-0 bg-surface lg:col-span-10 lg:col-start-3">
				<div class="flex flex-wrap items-baseline justify-between gap-2 border-b-[1.5px] border-ink px-4 py-3 sm:px-6">
					<h3 class="lbl">{t('landing.tarif.partsTitle')}</h3>
					<p class="text-sm text-muted">{t('landing.tarif.partsNote')}</p>
				</div>
				<div class="relative overflow-x-auto">
					<table class="w-full min-w-[34rem] border-collapse text-left text-[0.95rem]">
						<caption class="sr-only">{t('landing.tarif.partsTitle')}</caption>
						<thead>
							<tr class="border-b border-line">
								<th scope="col" class="lbl px-4 py-3 font-medium text-muted sm:px-6">{t('landing.tarif.colPart')}</th>
								{#each groups as g (g.g)}
									<th scope="col" class="px-4 py-3 text-right font-medium"><span class="lbl block">{g.g}</span><span class="block text-xs font-normal text-muted">{g.ex}</span></th>
								{/each}
							</tr>
						</thead>
						<tbody>
							{#each parts as r (r.n)}
								<tr class="border-b border-line last:border-0">
									<th scope="row" class="px-4 py-3 font-medium sm:px-6">{r.n}</th>
									{#each r.v as v, i (i)}
										<td class="num px-4 py-3 text-right whitespace-nowrap">{v}</td>
									{/each}
								</tr>
							{/each}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	</div>
</section>
