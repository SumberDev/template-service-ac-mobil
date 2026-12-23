<script>
	/** Batang bertumpuk per kategori sumbu-x. series: [{label,color,values[]}]. */
	/** @type {{ cats: string[], series: { label: string, color: string, values: number[] }[], label: string, fmt?: (n: number) => string, height?: number }} */
	let { cats, series, label, fmt = (n) => String(n), height = 240 } = $props();
	let W = $state(640);
	const pad = { t: 10, r: 8, b: 26, l: 46 };
	const totals = $derived(cats.map((_, i) => series.reduce((s, x) => s + x.values[i], 0)));
	const max = $derived.by(() => {
		const m = Math.max(1, ...totals);
		const mag = 10 ** Math.floor(Math.log10(m));
		return Math.ceil((m * 1.08) / mag) * mag;
	});
	const ih = $derived(height - pad.t - pad.b);
	const slot = $derived((W - pad.l - pad.r) / cats.length);
	const bw = $derived(Math.min(46, slot * 0.6));
	const ticks = $derived([0, 0.25, 0.5, 0.75, 1].map((f) => f * max));
</script>

<div bind:clientWidth={W}>
	<ul class="mb-2 flex flex-wrap gap-x-4 gap-y-1">
		{#each series as s (s.label)}
			<li class="lbl flex items-center gap-1.5 text-muted"><span class="size-2.5 rounded-[2px]" style="background:{s.color}"></span>{s.label}</li>
		{/each}
	</ul>
	<svg viewBox="0 0 {W} {height}" width={W} {height} class="block max-w-full" role="img" aria-label={label}>
		{#each ticks as tk (tk)}
			{@const y = pad.t + ih - (tk / max) * ih}
			<line x1={pad.l} x2={W - pad.r} y1={y} y2={y} stroke="var(--line)" stroke-width="1" stroke-dasharray={tk === 0 ? '' : '3 4'} opacity={tk === 0 ? 1 : 0.7} />
			<text x={pad.l - 6} y={y + 3.5} text-anchor="end" font-size="10" fill="var(--muted)" font-family="ui-monospace, monospace">{fmt(tk)}</text>
		{/each}
		{#each cats as c, i (c)}
			{@const x = pad.l + slot * i + (slot - bw) / 2}
			{@const base = pad.t + ih}
			{#each series as s, si (s.label)}
				{@const before = series.slice(0, si).reduce((a, z) => a + z.values[i], 0)}
				{@const h = (s.values[i] / max) * ih}
				<rect {x} y={base - (before / max) * ih - h} width={bw} height={h} fill={s.color} stroke="var(--ink)" stroke-width="0.8">
					<title>{c} · {s.label}: {fmt(s.values[i])}</title>
				</rect>
			{/each}
			<text x={x + bw / 2} y={height - 8} text-anchor="middle" font-size="11" fill="var(--muted)" font-family="ui-monospace, monospace">{c}</text>
		{/each}
	</svg>
</div>
