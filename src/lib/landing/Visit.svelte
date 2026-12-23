<script>
	import Phone from '@lucide/svelte/icons/phone';
	import Button from '$lib/components/Button.svelte';
	import { booking } from '$lib/stores/booking.svelte.js';
	import { t, tm } from '$lib/i18n/index.svelte.js';
	const hours = $derived(/** @type {{ d: string, h: string }[]} */ (tm('landing.visit.hours')));
</script>

<section id="lokasi" class="border-t-[1.5px] border-ink py-14 sm:py-20" aria-labelledby="visit-title">
	<div class="mx-auto grid max-w-[88rem] gap-8 px-3 sm:px-6 lg:grid-cols-12 lg:gap-6">
		<div class="lg:col-span-7">
			<p class="lbl text-muted">{t('landing.visit.label')}</p>
			<h2 id="visit-title" class="mt-2 font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] leading-tight font-semibold text-balance">{t('landing.visit.title')}</h2>
			<figure class="crop m-0 mt-6 border-[1.5px] border-ink bg-surface">
				<svg viewBox="0 0 640 400" class="block h-auto w-full" role="img" aria-label={t('landing.visit.mapAlt')}>
					<rect width="640" height="400" fill="var(--surface)" />
					<g fill="var(--surface-2)" stroke="var(--line)" stroke-width="1.5">
						<rect x="20" y="20" width="170" height="110" rx="6" />
						<rect x="215" y="20" width="150" height="110" rx="6" />
						<rect x="390" y="20" width="230" height="110" rx="6" />
						<rect x="20" y="250" width="170" height="130" rx="6" />
						<rect x="390" y="250" width="230" height="130" rx="6" />
					</g>
					<g stroke="var(--c5)" stroke-width="26" stroke-linecap="round" fill="none" opacity="0.55">
						<path d="M0 190 H640" />
						<path d="M290 0 V400" />
					</g>
					<g stroke="var(--surface)" stroke-width="2" stroke-dasharray="14 12" fill="none">
						<path d="M0 190 H640" />
						<path d="M290 0 V400" />
					</g>
					<rect x="215" y="250" width="150" height="130" rx="6" fill="var(--primary-soft)" stroke="var(--ink)" stroke-width="2" />
					<rect x="240" y="270" width="100" height="70" fill="var(--primary)" stroke="var(--ink)" stroke-width="2" />
					<path d="M290 232 l-12 -22 h24 z" fill="var(--ink)" />
					<g font-family="ui-monospace, monospace" font-size="12" fill="var(--fg)" letter-spacing="1.2">
						<text x="40" y="180">{t('landing.visit.map.road')}</text>
						<text x="302" y="60" transform="rotate(90 302 60)">{t('landing.visit.map.cross')}</text>
						<text x="236" y="364" font-weight="700">{t('brand.name')}</text>
						<text x="400" y="278">{t('landing.visit.map.park')}</text>
						<text x="34" y="52">{t('landing.visit.map.shop')}</text>
						<text x="34" y="276">{t('landing.visit.map.school')}</text>
					</g>
					<g transform="translate(590 60)" font-family="ui-monospace, monospace" font-size="11" fill="var(--fg)">
						<circle r="20" fill="var(--surface)" stroke="var(--ink)" stroke-width="1.5" />
						<path d="M0 -14 L5 4 L0 0 L-5 4 Z" fill="var(--ink)" />
						<text y="-24" text-anchor="middle">{t('landing.visit.map.north')}</text>
					</g>
				</svg>
				<figcaption class="lbl border-t-[1.5px] border-ink px-3 py-2 text-muted">{t('landing.visit.mapCaption')}</figcaption>
			</figure>
		</div>

		<div class="lg:col-span-4 lg:col-start-9 lg:mt-14">
			<div class="sheet slab bg-surface p-5 sm:p-7">
				<h3 class="lbl border-b-[1.5px] border-ink pb-2">{t('landing.visit.addrTitle')}</h3>
				<address class="mt-3 leading-relaxed not-italic">{t('landing.visit.addr')}</address>
				<p class="mt-3 flex items-center gap-2 text-[0.95rem]"><Phone class="size-4 shrink-0" aria-hidden="true" /><span class="num">0812-5550-0147</span></p>

				<h3 class="lbl mt-6 border-b-[1.5px] border-ink pb-2">{t('landing.visit.hoursTitle')}</h3>
				<table class="mt-2 w-full text-[0.95rem]">
					<caption class="sr-only">{t('landing.visit.hoursTitle')}</caption>
					<tbody>
						{#each hours as h (h.d)}
							<tr class="border-b border-dashed border-line last:border-0">
								<th scope="row" class="py-2 pr-3 text-left font-medium">{h.d}</th>
								<td class="num py-2 text-right whitespace-nowrap">{h.h}</td>
							</tr>
						{/each}
					</tbody>
				</table>
				<p class="mt-3 text-sm text-muted">{t('landing.visit.hoursNote')}</p>
				<Button size="lg" block class="mt-5" onclick={() => booking.show()}>{t('nav.book')}</Button>
			</div>
		</div>
	</div>
</section>
