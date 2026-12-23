<script>
	/**
	 * Sidebar = sub-menu modul aktif (filter cepat). Desktop: bisa disembunyikan. < 1024px: drawer
	 * yang juga memuat daftar modul. data-testid="sidebar" + data-state WAJIB (dipakai QA).
	 */
	import { page } from '$app/state';
	import X from '@lucide/svelte/icons/x';
	import ExternalLink from '@lucide/svelte/icons/panel-top';
	import LogOut from '@lucide/svelte/icons/log-out';
	import { MODULES } from '$lib/config/nav.js';
	import { ui } from '$lib/stores/ui.svelte.js';
	import { t } from '$lib/i18n/index.svelte.js';
	import { link, stripBase } from '$lib/utils/paths.js';

	const current = $derived(stripBase(page.url.pathname));
	const active = $derived(MODULES.find((m) => (m.href === '/dashboard' ? current === m.href : current.startsWith(m.href))) ?? MODULES[0]);
	let f = $state('all');
	let hash = $state('');
	$effect(() => {
		f = new URLSearchParams(page.url.search).get('f') ?? 'all';
		hash = page.url.hash;
	});
	/** @param {string} href */
	const isModule = (href) => (href === '/dashboard' ? current === href : current.startsWith(href));
</script>

{#if ui.mobileOpen && !ui.desktop}
	<button type="button" class="fixed inset-0 z-40 bg-black/50 lg:hidden" aria-label={t('a11y.closeMenu')} onclick={() => ui.closeMobile()}></button>
{/if}

<aside
	id="app-sidebar"
	data-testid="sidebar"
	data-state={ui.sidebarState}
	inert={ui.desktop ? ui.collapsed : !ui.mobileOpen}
	aria-label={t('a11y.sidebar')}
	class="fixed inset-y-0 left-0 z-50 flex w-72 max-w-[85vw] flex-col border-r-[1.5px] border-ink bg-surface transition-[translate,width] duration-300 ease-out
		{ui.mobileOpen ? 'translate-x-0' : '-translate-x-full'}
		lg:sticky lg:top-[6.5rem] lg:z-20 lg:h-[calc(100dvh-6.5rem)] lg:shrink-0 lg:translate-x-0 {ui.collapsed ? 'lg:w-0 lg:overflow-hidden lg:border-r-0' : 'lg:w-60'}"
>
	<div class="flex h-14 shrink-0 items-center justify-between border-b border-line px-4 lg:hidden">
		<span class="lbl">{t('dnav.modules')}</span>
		<button type="button" class="grid size-10 place-items-center rounded-lg text-muted hover:bg-surface-2" aria-label={t('a11y.closeMenu')} onclick={() => ui.closeMobile()}>
			<X class="size-5" aria-hidden="true" />
		</button>
	</div>

	<nav class="flex-1 overflow-y-auto px-3 py-4" aria-label={t('a11y.mainNav')}>
		<ul class="mb-5 grid grid-cols-1 gap-1 lg:hidden">
			{#each MODULES as m (m.href)}
				<li>
					<a href={link(m.href)} aria-current={isModule(m.href) ? 'page' : undefined} class="flex h-11 items-center gap-3 rounded-[8px] px-3 text-sm font-medium {isModule(m.href) ? 'border-[1.5px] border-ink bg-primary text-primary-fg' : 'text-fg hover:bg-surface-2'}">
						<span class="lbl w-5">{m.code}</span>{t(m.label)}
					</a>
				</li>
			{/each}
		</ul>

		<p class="lbl mb-2 flex items-center gap-2 px-2 text-muted"><span class="rounded-[3px] border border-ink px-1.5 py-0.5 text-fg">{active.code}</span>{t(active.label)}</p>
		<ul class="grid grid-cols-1 gap-0.5 border-l-[1.5px] border-ink pl-2">
			{#each active.sub as s (s.label)}
				{@const href = s.hash ? link(active.href) + s.hash : link(active.href + (s.f && s.f !== 'all' ? `?f=${s.f}` : ''))}
				{@const on = s.hash ? hash === s.hash : (s.f ?? 'all') === f}
				<li>
					<a {href} aria-current={on ? 'true' : undefined} onclick={() => ui.closeMobile()} class="flex min-h-10 items-center rounded-[6px] px-3 text-sm {on ? 'bg-primary-soft font-semibold text-primary-soft-fg' : 'text-muted hover:bg-surface-2 hover:text-fg'}">
						{t(s.label)}
					</a>
				</li>
			{/each}
		</ul>
	</nav>

	<div class="shrink-0 border-t border-line p-3">
		<a href={link('/')} class="flex h-10 items-center gap-2 rounded-[8px] px-3 text-sm text-muted hover:bg-surface-2 hover:text-fg"><ExternalLink class="size-4" aria-hidden="true" />{t('dnav.site')}</a>
		<a href={link('/login')} class="flex h-10 items-center gap-2 rounded-[8px] px-3 text-sm text-muted hover:bg-surface-2 hover:text-fg"><LogOut class="size-4" aria-hidden="true" />{t('navbar.logout')}</a>
	</div>
</aside>
