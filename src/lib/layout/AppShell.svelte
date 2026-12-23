<script>
	/** Kerangka dashboard: navigasi atas + sidebar sub-menu (bisa disembunyikan) + konten lebar penuh. */
	import { afterNavigate } from '$app/navigation';
	import Sidebar from './Sidebar.svelte';
	import Navbar from './Navbar.svelte';
	import { ui } from '$lib/stores/ui.svelte.js';
	import { t } from '$lib/i18n/index.svelte.js';

	/** @type {{ children?: import('svelte').Snippet }} */
	let { children } = $props();

	afterNavigate(() => ui.closeMobile());
</script>

<svelte:window
	onkeydown={(e) => {
		if (e.key === 'Escape' && ui.mobileOpen) ui.closeMobile();
	}}
/>

<a href="#main" class="sr-only z-[60] rounded-lg bg-primary px-4 py-2 text-primary-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">{t('a11y.skipToContent')}</a>

<div class="min-h-dvh">
	<Navbar />
	<div class="flex">
		<Sidebar />
		<main id="main" class="min-w-0 flex-1 px-3 py-5 sm:px-6 lg:px-7 lg:py-6">
			{@render children?.()}
		</main>
	</div>
</div>
