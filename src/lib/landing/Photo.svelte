<script>
	/** Foto dengan srcset, ukuran asli (cegah layout shift), dan lazy bila bukan layar pertama. */
	import { base } from '$app/paths';
	import { PHOTOS } from './photos.js';

	/** @type {{ name: keyof typeof PHOTOS, alt: string, sizes?: string, eager?: boolean, class?: string, pos?: string }} */
	let { name, alt, sizes = '(min-width: 1024px) 40vw, 90vw', eager = false, class: klass = '', pos = '50% 50%' } = $props();
	const p = $derived(PHOTOS[name]);
</script>

<img
	src="{base}/photos/{name}.webp"
	srcset="{base}/photos/{name}-800.webp {p.w8}w, {base}/photos/{name}.webp {p.w}w"
	{sizes}
	width={p.w}
	height={p.h}
	{alt}
	loading={eager ? undefined : 'lazy'}
	fetchpriority={eager ? 'high' : undefined}
	decoding="async"
	class="photo block size-full object-cover {klass}"
	style="object-position: {pos}"
/>
