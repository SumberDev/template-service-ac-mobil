<script>
	/** Bar atas: baris 1 (toggle, logo, status, bahasa, tema, profil) + baris 2 (tab modul bernomor). */
	import { page } from '$app/state';
	import Menu from '@lucide/svelte/icons/menu';
	import PanelLeftClose from '@lucide/svelte/icons/panel-left-close';
	import PanelLeftOpen from '@lucide/svelte/icons/panel-left-open';
	import Logo from './Logo.svelte';
	import ThemeToggle from './ThemeToggle.svelte';
	import LangToggle from './LangToggle.svelte';
	import { MODULES } from '$lib/config/nav.js';
	import { ui } from '$lib/stores/ui.svelte.js';
	import { t } from '$lib/i18n/index.svelte.js';
	import { link, stripBase } from '$lib/utils/paths.js';
	import { initials } from '$lib/utils/format.js';

	const current = $derived(stripBase(page.url.pathname));
	/** @param {string} href */
	const isModule = (href) => (href === '/dashboard' ? current === href : current.startsWith(href));
	const userName = 'Marlina Sutanto';
</script>

<header class="sticky top-0 z-30 border-b-[1.5px] border-ink bg-page/95 backdrop-blur-md">
	<div class="flex h-14 items-center gap-1 px-2 sm:gap-2 sm:px-5">
		<button
			type="button"
			data-testid="sidebar-toggle"
			class="grid size-10 shrink-0 place-items-center rounded-[8px] border-[1.5px] border-ink bg-surface text-fg transition hover:bg-primary"
			aria-controls="app-sidebar"
			aria-expanded={ui.desktop ? !ui.collapsed : ui.mobileOpen}
			aria-label={t('a11y.toggleSidebar')}
			onclick={() => ui.toggleSidebar()}
		>
			<Menu class="size-5 lg:hidden" aria-hidden="true" />
			{#if ui.collapsed}<PanelLeftOpen class="hidden size-5 lg:block" aria-hidden="true" />{:else}<PanelLeftClose class="hidden size-5 lg:block" aria-hidden="true" />{/if}
		</button>
		<Logo href={link('/dashboard')} class="ml-1 min-w-0" />
		<p class="lbl ml-4 hidden min-w-0 flex-1 truncate text-muted xl:block">{t('dnav.status')}</p>
		<span class="flex-1 xl:hidden"></span>
		<LangToggle />
		<ThemeToggle />
		<div class="ml-1 hidden items-center gap-2 border-l border-line pl-3 sm:flex">
			<span class="grid size-9 place-items-center rounded-full border-[1.5px] border-ink bg-primary-soft text-xs font-bold text-primary-soft-fg" aria-hidden="true">{initials(userName)}</span>
			<div class="hidden min-w-0 leading-tight md:block">
				<p class="truncate text-sm font-semibold">{userName}</p>
				<p class="lbl text-[0.6rem] text-muted">{t('dnav.role')}</p>
			</div>
		</div>
	</div>
	<nav class="hidden border-t border-line px-5 lg:block" aria-label={t('a11y.mainNav')}>
		<ul class="flex gap-1 overflow-x-auto">
			{#each MODULES as m (m.href)}
				{@const on = isModule(m.href)}
				<li>
					<a
						href={link(m.href)}
						aria-current={on ? 'page' : undefined}
						class="flex h-11 items-center gap-2 border-x-[1.5px] border-b-[1.5px] px-4 text-sm font-medium whitespace-nowrap transition {on ? 'border-ink bg-primary text-primary-fg' : 'border-transparent text-muted hover:bg-surface-2 hover:text-fg'}"
					>
						<span class="lbl text-[0.62rem] opacity-80">{m.code}</span>{t(m.label)}
					</a>
				</li>
			{/each}
		</ul>
	</nav>
</header>
