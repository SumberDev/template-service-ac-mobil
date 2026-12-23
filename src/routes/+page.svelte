<script>
	import Nav from '$lib/landing/Nav.svelte';
	import Hero from '$lib/landing/Hero.svelte';
	import TitleBlock from '$lib/landing/TitleBlock.svelte';
	import Tour from '$lib/landing/Tour.svelte';
	import Ring from '$lib/landing/Ring.svelte';
	import Tarif from '$lib/landing/Tarif.svelte';
	import Crew from '$lib/landing/Crew.svelte';
	import Log from '$lib/landing/Log.svelte';
	import Faq from '$lib/landing/Faq.svelte';
	import Visit from '$lib/landing/Visit.svelte';
	import Footer from '$lib/landing/Footer.svelte';
	import BookingModal from '$lib/landing/BookingModal.svelte';
	import { t } from '$lib/i18n/index.svelte.js';
</script>

<svelte:head>
	<title>{t('landing.meta.title')}</title>
	<meta name="description" content={t('landing.meta.desc')} />
</svelte:head>

<a href="#main" class="sr-only z-[60] rounded-lg bg-primary px-4 py-2 text-primary-fg focus:not-sr-only focus:fixed focus:top-3 focus:left-3">{t('a11y.skipToContent')}</a>
<Nav />
<main id="main">
	<Hero />
	<TitleBlock />
	<Tour />
	<Ring />
	<Tarif />
	<Crew />
	<Log />
	<Faq />
	<Visit />
</main>
<Footer />
<BookingModal />
