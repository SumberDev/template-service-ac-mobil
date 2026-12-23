<script>
	import Plus from '@lucide/svelte/icons/plus';
	import { t, tm } from '$lib/i18n/index.svelte.js';
	const items = $derived(/** @type {{ q: string, a: string }[]} */ (tm('landing.faq.items')));
</script>

<section id="tanya" class="border-t-[1.5px] border-ink py-14 sm:py-20" aria-labelledby="faq-title">
	<div class="mx-auto grid max-w-[88rem] gap-8 px-3 sm:px-6 lg:grid-cols-12">
		<header class="lg:col-span-4">
			<p class="lbl text-muted">{t('landing.faq.label')}</p>
			<h2 id="faq-title" class="mt-2 font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] leading-tight font-semibold text-balance">{t('landing.faq.title')}</h2>
		</header>
		<div class="lg:col-span-7 lg:col-start-6">
			{#each items as it, i (it.q)}
				<details class="group border-b-[1.5px] border-ink first:border-t-[1.5px]" open={i === 0}>
					<summary class="flex min-h-14 cursor-pointer list-none items-center gap-4 py-3 marker:content-none">
						<span class="lbl w-8 shrink-0 text-muted">Q{i + 1}</span>
						<span class="flex-1 font-display text-lg font-semibold">{it.q}</span>
						<Plus class="size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" aria-hidden="true" />
					</summary>
					<p class="pb-5 pl-12 leading-relaxed text-muted">{it.a}</p>
				</details>
			{/each}
		</div>
	</div>
</section>

<style>
	summary::-webkit-details-marker {
		display: none;
	}
</style>
