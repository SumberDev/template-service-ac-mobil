<script>
	/** Judul halaman dashboard + breadcrumb + aksi. */
	import Breadcrumb from '$lib/layout/Breadcrumb.svelte';
	/** @type {{ title: string, code?: string, actions?: import('svelte').Snippet }} */
	let { title, code = '', actions } = $props();
</script>

<div class="mb-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
	<div class="min-w-0">
		<Breadcrumb class="mb-2" />
		<h1 class="flex flex-wrap items-baseline gap-3 font-display text-2xl font-semibold text-fg sm:text-[1.75rem]">
			{#if code}<span class="lbl rounded-[4px] border-[1.5px] border-ink bg-primary px-2 py-1 text-primary-fg">{code}</span>{/if}
			{title}
		</h1>
	</div>
	{#if actions}<div class="flex flex-wrap items-center gap-2">{@render actions()}</div>{/if}
</div>
