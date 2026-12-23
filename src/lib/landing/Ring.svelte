<script>
	import ChevronLeft from '@lucide/svelte/icons/chevron-left';
	import ChevronRight from '@lucide/svelte/icons/chevron-right';
	import Photo from './Photo.svelte';
	import Art from './Art.svelte';
	import Button from '$lib/components/Button.svelte';
	import { booking } from '$lib/stores/booking.svelte.js';
	import { t, tm } from '$lib/i18n/index.svelte.js';

	/** foto bila ada yang cocok, kalau tidak ilustrasi */
	const visuals = [{ art: 'gauge' }, { art: 'tabung' }, { art: 'flush' }, { photo: 'foto-03' }, { art: 'relay' }, { art: 'kompresor' }];
	const items = $derived(/** @type {{ n: string, d: string, p: string, c: string }[]} */ (tm('landing.paket.items')));
	const N = 6;
	const STEP = 360 / N;
	let angle = $state(0);
	let dragging = $state(false);
	let startX = 0;
	let startAngle = 0;
	let moved = false;
	/** @type {HTMLDivElement | undefined} */
	let stage = $state();
	let width = $state(900);
	const cardW = $derived(width < 560 ? 210 : 260);
	const radius = $derived(Math.round(cardW / 2 / Math.tan(Math.PI / N)) + 36);
	const front = $derived((((Math.round(-angle / STEP) % N) + N) % N));

	/** @param {number} i */
	function go(i) {
		angle = Math.round(angle / STEP) * STEP - i * STEP;
	}
	/** @param {PointerEvent} e */
	function down(e) {
		dragging = true;
		moved = false;
		startX = e.clientX;
		startAngle = angle;
		stage?.setPointerCapture(e.pointerId);
	}
	/** @param {PointerEvent} e */
	function move(e) {
		if (!dragging) return;
		const dx = e.clientX - startX;
		if (Math.abs(dx) > 4) moved = true;
		angle = startAngle + dx * 0.28;
	}
	function up() {
		if (!dragging) return;
		dragging = false;
		angle = Math.round(angle / STEP) * STEP;
	}
	/** @param {WheelEvent} e */
	function wheel(e) {
		if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 20) {
			e.preventDefault();
			go(front + (e.deltaX > 0 ? 1 : -1));
		}
	}
	/** @param {KeyboardEvent} e */
	function key(e) {
		if (e.key === 'ArrowRight') {
			e.preventDefault();
			go(front + 1);
		} else if (e.key === 'ArrowLeft') {
			e.preventDefault();
			go(front - 1);
		}
	}
</script>

{#snippet visual(/** @type {number} */ i, /** @type {string} */ n, /** @type {string} */ sizes)}
	{@const v = visuals[i]}
	{#if 'photo' in v}
		<Photo name={/** @type {any} */ (v.photo)} alt={t('landing.paket.alt', { n })} {sizes} />
	{:else}
		<Art kind={/** @type {any} */ (v.art)} label={t('landing.paket.alt', { n })} />
	{/if}
{/snippet}

<section id="paket" class="border-t-[1.5px] border-ink py-14 sm:py-20" aria-labelledby="paket-title">
	<div class="mx-auto max-w-[88rem] px-3 sm:px-6">
		<header class="grid gap-3 lg:grid-cols-12">
			<p class="lbl text-muted lg:col-span-3">{t('landing.paket.label')}</p>
			<div class="lg:col-span-6">
				<h2 id="paket-title" class="font-display text-[clamp(1.6rem,1.1rem+1.8vw,2.4rem)] leading-tight font-semibold text-balance">{t('landing.paket.title')}</h2>
				<p class="mt-3 max-w-[56ch] leading-relaxed text-muted">{t('landing.paket.lead')}</p>
			</div>
		</header>

		<!-- cincin 3D (CSS). Gerak dikurangi: daftar yang bisa digeser -->
		<div class="mt-10 motion-reduce:hidden" bind:clientWidth={width}>
			<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
			<div
				bind:this={stage}
				role="group"
				aria-roledescription={t('landing.paket.carousel')}
				aria-label={t('landing.paket.title')}
				tabindex="0"
				class="relative mx-auto h-[26rem] max-w-5xl cursor-grab touch-pan-y overflow-x-clip select-none active:cursor-grabbing sm:h-[27rem]"
				style="perspective: 1500px"
				onpointerdown={down}
				onpointermove={move}
				onpointerup={up}
				onpointercancel={up}
				onwheel={wheel}
				onkeydown={key}
			>
				<div
					class="absolute top-4 left-1/2 h-[22rem] [transform-style:preserve-3d] {dragging ? '' : 'transition-transform duration-500 ease-out'}"
					style="width: {cardW}px; margin-left: -{cardW / 2}px; transform: translateZ(-{radius}px) rotateY({angle}deg)"
				>
					{#each items as it, i (it.n)}
						<article
							class="absolute inset-0 flex flex-col overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-surface transition-opacity duration-500 [backface-visibility:hidden] {i === front ? '' : '[&>div:last-child>p]:opacity-40'}"
							style="transform: rotateY({i * STEP}deg) translateZ({radius}px); opacity: {i === front ? 1 : 0.8}"
							aria-hidden={i !== front}
							inert={i !== front}
						>
							<div class="relative h-40 shrink-0 border-b-[1.5px] border-ink">
								{@render visual(i, it.n, '260px')}
								<span class="lbl absolute top-2 left-2 rounded-full border-2 border-ink bg-primary px-2 py-0.5 text-primary-fg">P-0{i + 1}</span>
							</div>
							<div class="flex flex-1 flex-col p-4">
								<h3 class="font-display text-lg leading-snug font-semibold">{it.n}</h3>
								<p class="mt-1.5 text-sm leading-relaxed text-muted">{it.d}</p>
								<p class="mt-auto flex items-baseline justify-between gap-2 pt-3">
									<span class="lbl text-muted">{it.c}</span>
									<span class="num text-lg font-bold whitespace-nowrap">{it.p}</span>
								</p>
							</div>
						</article>
					{/each}
				</div>
			</div>
			<div class="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
				<button type="button" class="grid size-11 place-items-center rounded-full border-[1.5px] border-ink bg-surface hover:bg-primary hover:text-primary-fg" aria-label={t('landing.paket.prev')} onclick={() => go(front - 1)}>
					<ChevronLeft class="size-5" aria-hidden="true" />
				</button>
				<p class="lbl w-36 text-center text-muted" aria-live="polite">{t('landing.paket.pos', { i: front + 1, n: N })}</p>
				<button type="button" class="grid size-11 place-items-center rounded-full border-[1.5px] border-ink bg-surface hover:bg-primary hover:text-primary-fg" aria-label={t('landing.paket.next')} onclick={() => go(front + 1)}>
					<ChevronRight class="size-5" aria-hidden="true" />
				</button>
				<Button variant="outline" class="ml-2" onclick={() => booking.show()}>{t('landing.paket.book')}</Button>
			</div>
		</div>

		<ul class="mt-10 hidden snap-x snap-mandatory gap-4 overflow-x-auto pb-4 motion-reduce:flex">
			{#each items as it, i (it.n)}
				<li class="w-64 shrink-0 snap-start overflow-hidden rounded-[10px] border-[1.5px] border-ink bg-surface">
					<div class="h-36 border-b-[1.5px] border-ink">
						{@render visual(i, it.n, '256px')}
					</div>
					<div class="p-4">
						<h3 class="font-display text-lg font-semibold">{it.n}</h3>
						<p class="mt-1 text-sm text-muted">{it.d}</p>
						<p class="num mt-3 text-lg font-bold">{it.p}</p>
					</div>
				</li>
			{/each}
		</ul>
	</div>
</section>
