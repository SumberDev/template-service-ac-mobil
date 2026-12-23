<script>
	import Logo from '$lib/layout/Logo.svelte';
	import { t } from '$lib/i18n/index.svelte.js';
	import { link } from '$lib/utils/paths.js';
</script>

<footer class="border-t-[1.5px] border-ink bg-surface">
	<div class="mx-auto grid max-w-[88rem] gap-8 px-3 py-10 sm:px-6 md:grid-cols-12">
		<div class="md:col-span-4">
			<Logo />
			<p class="mt-4 max-w-[34ch] text-sm leading-relaxed text-muted">{t('landing.footer.about')}</p>
		</div>
		<div class="md:col-span-3">
			<p class="lbl text-muted">{t('landing.visit.addrTitle')}</p>
			<p class="mt-2 text-sm leading-relaxed">{t('landing.visit.addr')}</p>
			<p class="num mt-2 text-sm">0812-5550-0147</p>
			<p class="mt-1 text-sm text-muted">{t('landing.footer.social')}</p>
		</div>
		<div class="md:col-span-3">
			<p class="lbl text-muted">{t('landing.visit.hoursTitle')}</p>
			<p class="mt-2 text-sm leading-relaxed">{t('landing.footer.hours')}</p>
		</div>
		<div class="md:col-span-2">
			<p class="lbl text-muted">{t('landing.footer.staff')}</p>
			<a href={link('/login')} class="mt-2 inline-block py-2 text-sm underline underline-offset-4 hover:text-muted">{t('nav.staff')}</a>
		</div>
	</div>
	<div class="border-t border-line">
		<p class="lbl mx-auto flex max-w-[88rem] flex-wrap justify-between gap-2 px-3 py-4 text-muted sm:px-6">
			<span>© 2026 {t('brand.name')}</span>
			<a href="https://sumberdev.com" class="underline underline-offset-4 hover:text-fg">{t('landing.footer.credit')}</a>
		</p>
	</div>
</footer>
