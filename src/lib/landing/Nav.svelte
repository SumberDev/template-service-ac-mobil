<script>
	import Menu from '@lucide/svelte/icons/menu';
	import X from '@lucide/svelte/icons/x';
	import Logo from '$lib/layout/Logo.svelte';
	import ThemeToggle from '$lib/layout/ThemeToggle.svelte';
	import LangToggle from '$lib/layout/LangToggle.svelte';
	import Button from '$lib/components/Button.svelte';
	import { booking } from '$lib/stores/booking.svelte.js';
	import { t } from '$lib/i18n/index.svelte.js';
	import { link } from '$lib/utils/paths.js';

	let open = $state(false);
	const items = ['tur', 'paket', 'tarif', 'teknisi', 'lokasi', 'tanya'];
</script>

<svelte:window onkeydown={(e) => e.key === 'Escape' && (open = false)} />

<header class="sticky top-0 z-40 border-b-[1.5px] border-ink bg-page/92 backdrop-blur-md">
	<div class="mx-auto flex h-16 max-w-[88rem] items-center gap-1 px-3 sm:gap-2 sm:px-6">
		<Logo class="mr-auto lg:mr-6" />
		<nav class="hidden items-center gap-0.5 lg:flex" aria-label={t('a11y.mainNav')}>
			{#each items as it (it)}
				<a href="#{it}" class="lbl rounded-md px-3 py-2.5 text-muted transition hover:bg-surface-2 hover:text-fg">{t(`nav.${it}`)}</a>
			{/each}
		</nav>
		<span class="hidden flex-1 lg:block"></span>
		<a href={link('/login')} class="lbl hidden px-2 py-3 text-muted underline-offset-4 hover:text-fg hover:underline sm:block">{t('nav.staff')}</a>
		<LangToggle />
		<ThemeToggle />
		<Button size="md" class="ml-0.5 px-2.5 sm:ml-1 sm:px-4" onclick={() => booking.show()}><span class="sm:hidden">{t('nav.bookShort')}</span><span class="hidden sm:inline">{t('nav.book')}</span></Button>
		<button
			type="button"
			class="grid size-9 shrink-0 place-items-center rounded-xl text-fg hover:bg-surface-2 sm:size-10 lg:hidden"
			aria-label={open ? t('a11y.closeMenu') : t('a11y.openMenu')}
			aria-expanded={open}
			aria-controls="menu-mobile"
			onclick={() => (open = !open)}
		>
			{#if open}<X class="size-5" aria-hidden="true" />{:else}<Menu class="size-5" aria-hidden="true" />{/if}
		</button>
	</div>
	{#if open}
		<nav id="menu-mobile" class="border-t border-line bg-surface px-4 py-3 lg:hidden" aria-label={t('a11y.mainNav')}>
			<ul class="grid grid-cols-2 gap-x-4">
				{#each items as it (it)}
					<li>
						<a href="#{it}" class="lbl block border-b border-line py-3.5 text-fg" onclick={() => (open = false)}>{t(`nav.${it}`)}</a>
					</li>
				{/each}
				<li>
					<a href={link('/login')} class="lbl block border-b border-line py-3.5 text-muted">{t('nav.staff')}</a>
				</li>
			</ul>
		</nav>
	{/if}
</header>
