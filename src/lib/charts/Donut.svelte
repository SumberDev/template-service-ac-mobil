<script>
	/** Donat dengan teks tengah dan legenda. */
	/** @type {{ items: { label: string, value: number, color: string }[], center: string, sub: string, label: string }} */
	let { items, center, sub, label } = $props();
	const total = $derived(items.reduce((s, i) => s + i.value, 0) || 1);
	const r = 42;
	const C = 2 * Math.PI * r;
	const arcs = $derived.by(() => {
		let acc = 0;
		return items.map((it) => {
			const len = (it.value / total) * C;
			const a = { ...it, len, off: -acc };
			acc += len;
			return a;
		});
	});
</script>

<div class="flex flex-wrap items-center gap-5">
	<svg viewBox="0 0 120 120" class="size-36 shrink-0" role="img" aria-label={label}>
		<g transform="rotate(-90 60 60)">
			{#each arcs as a (a.label)}
				<circle cx="60" cy="60" r={r} fill="none" stroke={a.color} stroke-width="20" stroke-dasharray="{Math.max(0, a.len - 1.5)} {C}" stroke-dashoffset={a.off}>
					<title>{a.label}: {a.value}</title>
				</circle>
			{/each}
		</g>
		<text x="60" y="60" text-anchor="middle" font-size="19" font-weight="700" fill="var(--fg)" font-family="ui-monospace, monospace">{center}</text>
		<text x="60" y="75" text-anchor="middle" font-size="8.5" fill="var(--muted)" font-family="ui-monospace, monospace">{sub}</text>
	</svg>
	<ul class="grid min-w-0 flex-1 grid-cols-1 gap-1.5 text-sm">
		{#each items as it (it.label)}
			<li class="flex items-center gap-2"><span class="size-3 shrink-0 rounded-[3px] border border-ink" style="background:{it.color}"></span><span class="min-w-0 flex-1 truncate">{it.label}</span><span class="num">{Math.round((it.value / total) * 100)}%</span></li>
		{/each}
	</ul>
</div>
