<script>
	/** Kartu kontrol servis (dokumen fisik): sobekan kiri berlubang + badan form kanan. */
	import Kawung from '$lib/landing/Kawung.svelte';
	import { t } from '$lib/i18n/index.svelte.js';

	/** @type {{ kind: string, serial: string, children?: import('svelte').Snippet }} */
	let { kind, serial, children } = $props();
	const bars = [3, 1, 2, 1, 4, 1, 1, 3, 2, 1, 3, 1, 2, 4, 1, 2];
</script>

<div class="relative mx-auto w-full max-w-3xl">
	<div class="sheet slab flex flex-col bg-surface md:flex-row">
		<aside class="relative shrink-0 border-b-[1.5px] border-dashed border-ink bg-primary-soft text-accent md:w-60 md:border-r-[1.5px] md:border-b-0">
			<div class="absolute inset-0 overflow-hidden rounded-t-[8px] md:rounded-l-[8px] md:rounded-tr-none"><Kawung class="opacity-20" size={44} /></div>
			<span class="absolute -bottom-3 -left-3 z-10 size-6 rounded-full border-[1.5px] border-ink bg-page md:top-[-0.8rem] md:right-[-0.8rem] md:bottom-auto md:left-auto"></span>
			<span class="absolute -right-3 -bottom-3 z-10 size-6 rounded-full border-[1.5px] border-ink bg-page md:right-[-0.8rem] md:bottom-[-0.8rem]"></span>
			<div class="relative flex h-full flex-col gap-3 p-5 text-primary-soft-fg">
				<p class="lbl">{t('brand.name')}</p>
				<p class="font-display text-lg leading-snug font-semibold">{kind}</p>
				<p class="lbl hidden md:block">{t('auth.serial')}</p>
				<p class="num text-xl font-bold">{serial}</p>
				<div class="mt-auto hidden items-end justify-between gap-3 md:flex">
					<svg viewBox="0 0 64 28" class="h-7 w-16" aria-hidden="true">
						{#each bars as b, i (i)}<rect x={i * 4} y="0" width={b} height="28" fill="currentColor" />{/each}
					</svg>
					<span class="lbl -rotate-6 rounded-[4px] border-2 border-current px-2 py-1">{t('auth.stamp')}</span>
				</div>
			</div>
		</aside>
		<div class="min-w-0 flex-1 p-5 sm:p-8">{@render children?.()}</div>
	</div>
</div>
