<script>
	import { t } from '$lib/i18n/index.svelte.js';
	const cells = ['place', 'open', 'phone', 'since', 'sheet'];
</script>

<div class="mx-auto max-w-[88rem] px-3 sm:px-6" aria-label={t('landing.block.aria')}>
	<dl class="grid grid-cols-2 border-[1.5px] border-ink bg-surface sm:grid-cols-3 lg:grid-cols-5">
		{#each cells as c (c)}
			<div class="border-b border-r border-line px-4 py-3 last:border-r-0 sm:[&:nth-child(3n)]:border-r-0 lg:border-b-0 lg:[&:nth-child(3n)]:border-r lg:last:border-r-0">
				<dt class="lbl text-muted">{t(`landing.block.${c}.k`)}</dt>
				<dd class="mt-1 text-sm font-medium">{t(`landing.block.${c}.v`)}</dd>
			</div>
		{/each}
	</dl>
</div>
