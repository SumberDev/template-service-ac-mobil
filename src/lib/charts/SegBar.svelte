<script>
	/** Batang tersegmentasi satu baris + legenda. */
	/** @type {{ items: { label: string, value: number, color: string }[], label: string, fmt?: (n: number) => string }} */
	let { items, label, fmt = (n) => String(n) } = $props();
	const total = $derived(items.reduce((s, i) => s + i.value, 0) || 1);
</script>

<div role="img" aria-label={label}>
	<div class="flex h-3.5 overflow-hidden rounded-[4px] border border-ink">
		{#each items as it (it.label)}
			<span class="block h-full" style="width:{(it.value / total) * 100}%;background:{it.color}" title="{it.label} {fmt(it.value)}"></span>
		{/each}
	</div>
	<ul class="mt-2 flex flex-wrap gap-x-4 gap-y-1">
		{#each items as it (it.label)}
			<li class="lbl flex items-center gap-1.5 text-muted"><span class="size-2.5 rounded-[2px]" style="background:{it.color}"></span>{it.label} <span class="num text-fg">{fmt(it.value)}</span></li>
		{/each}
	</ul>
</div>
