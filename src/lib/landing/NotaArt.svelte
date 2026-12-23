<script>
	/** Nota servis kecil (HTML) untuk stasiun kasir. Teks dari i18n. */
	import { t } from '$lib/i18n/index.svelte.js';
</script>

<div class="relative mx-auto w-full max-w-[19rem] rotate-[-2deg] border-[1.5px] border-ink bg-surface p-4 font-mono text-[0.72rem] leading-relaxed text-fg shadow-[5px_5px_0_0_var(--ink)]">
	<p class="lbl text-center text-[0.62rem]">{t('brand.name')} · {t('landing.nota.head')}</p>
	<p class="mt-1 text-center text-muted">{t('landing.nota.serial')}</p>
	<div class="my-3 border-y border-dashed border-line py-2">
		{#each [['cek', '75.000'], ['vakum', '225.000'], ['dryer', '95.000'], ['oring', '18.000']] as [k, p] (k)}
			<p class="flex items-baseline gap-2"><span class="min-w-0 flex-1 truncate">{t(`landing.nota.${k}`)}</span><span class="shrink-0 tabular-nums">{p}</span></p>
		{/each}
	</div>
	<p class="flex items-baseline justify-between font-semibold"><span>{t('landing.nota.total')}</span><span class="tabular-nums">{t('landing.nota.sum')}</span></p>
	<p class="mt-2 text-muted">{t('landing.nota.warranty')}</p>
	<span class="lbl absolute top-9 right-3 rotate-[-12deg] rounded border-2 border-[var(--ok)] px-2 py-1 font-bold text-[var(--ok)]">{t('landing.nota.paid')}</span>
</div>
