<script>
	/** Tata letak auth: latar kertas, kartu kontrol servis di tengah. Tampilan saja, tanpa backend. */
	import ArrowLeft from '@lucide/svelte/icons/arrow-left';
	import Logo from '$lib/layout/Logo.svelte';
	import ThemeToggle from '$lib/layout/ThemeToggle.svelte';
	import LangToggle from '$lib/layout/LangToggle.svelte';
	import { t } from '$lib/i18n/index.svelte.js';
	import { link } from '$lib/utils/paths.js';

	let { children } = $props();
</script>

<div class="flex min-h-dvh flex-col px-3 py-4 sm:px-8">
	<header class="mx-auto flex w-full max-w-5xl items-center justify-between gap-3">
		<Logo />
		<div class="flex items-center gap-0.5">
			<a href={link('/')} class="lbl mr-2 hidden items-center gap-1.5 px-2 py-3 text-muted hover:text-fg sm:inline-flex"><ArrowLeft class="size-3.5" aria-hidden="true" />{t('auth.back')}</a>
			<LangToggle />
			<ThemeToggle />
		</div>
	</header>
	<main id="main" class="flex flex-1 flex-col justify-center py-8">
		{@render children()}
		<p class="mt-5 text-center sm:hidden"><a href={link('/')} class="lbl inline-flex items-center gap-1.5 py-3 text-muted underline underline-offset-4">{t('auth.back')}</a></p>
	</main>
	<p class="lbl text-center text-muted">{t('auth.demoNote')}</p>
</div>
