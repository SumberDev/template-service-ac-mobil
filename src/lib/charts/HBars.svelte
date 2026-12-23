<script>
	/** Bar horizontal peringkat. */
	/** @type {{ items: { label: string, value: number, text?: string }[], color?: string, label: string }} */
	let { items, color = 'var(--c1)', label } = $props();
	const max = $derived(Math.max(1, ...items.map((i) => i.value)));
</script>

<ul class="grid grid-cols-1 gap-2.5" aria-label={label}>
	{#each items as it (it.label)}
		<li class="grid grid-cols-[8.5rem_1fr_auto] items-center gap-2 text-sm">
			<span class="truncate">{it.label}</span>
			<span class="h-3 rounded-[3px] bg-surface-2"><span class="block h-full rounded-[3px] border border-ink" style="width:{(it.value / max) * 100}%;background:{color}"></span></span>
			<span class="num w-14 text-right text-xs">{it.text ?? it.value}</span>
		</li>
	{/each}
</ul>
