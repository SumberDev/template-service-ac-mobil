<script>
	/** Logo Kawung Jaya: tanda kawung di kotak sogan. Teks nama dari i18n `brand.name`. */
	import { t } from '$lib/i18n/index.svelte.js';
	import { link } from '$lib/utils/paths.js';

	/** @type {{ href?: string, compact?: boolean, class?: string }} */
	let { href = link('/'), compact = false, class: klass = '' } = $props();
</script>

<a {href} class="flex min-w-0 items-center gap-2 text-fg sm:gap-2.5 {klass}">
	<span class="grid size-9 shrink-0 place-items-center rounded-[10px] bg-[oklch(0.3_0.06_42)] text-[oklch(0.84_0.16_85)]">
		<svg viewBox="0 0 32 32" class="size-6" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
			<ellipse cx="16" cy="9" rx="5" ry="7" />
			<ellipse cx="16" cy="23" rx="5" ry="7" />
			<ellipse cx="9" cy="16" rx="7" ry="5" />
			<ellipse cx="23" cy="16" rx="7" ry="5" />
			<circle cx="16" cy="16" r="1.8" fill="currentColor" stroke="none" />
		</svg>
	</span>
	<span class="min-w-0 truncate font-display text-[0.98rem] leading-none sm:text-[1.05rem] font-semibold tracking-tight {compact ? 'sr-only' : ''}">
		{t('brand.name')}
		<span class="lbl mt-1 hidden text-[0.58rem] font-normal text-muted sm:block">{t('brand.tag')}</span>
	</span>
</a>
