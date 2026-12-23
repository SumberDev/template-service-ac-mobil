<script>
	/** Grafik mini: garis, area, atau batang. Warna dari token. */
	/** @type {{ data: number[], kind?: 'line'|'area'|'bar', color?: string, height?: number, label: string, marks?: string[], highlight?: number }} */
	let { data, kind = 'line', color = 'var(--c2)', height = 44, label, marks = [], highlight = -1 } = $props();
	const W = 160;
	const max = $derived(Math.max(1, ...data));
	const min = $derived(kind === 'bar' ? 0 : Math.min(...data) * 0.9);
	const pts = $derived(data.map((v, i) => [(i / Math.max(1, data.length - 1)) * (W - 4) + 2, height - 4 - ((v - min) / (max - min || 1)) * (height - 10)]));
	const path = $derived(pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join(' '));
	const bw = $derived((W / data.length) * 0.66);
</script>

<svg viewBox="0 0 {W} {height}" preserveAspectRatio="none" class="block w-full" style="height:{height}px" role="img" aria-label={label}>
	{#if kind === 'bar'}
		{#each data as v, i (i)}
			{@const h = Math.max(1.5, (v / max) * (height - 4))}
			<rect x={(i + 0.5) * (W / data.length) - bw / 2} y={height - h} width={bw} height={h} rx="1.5" fill={i === highlight ? 'var(--c2)' : color}>
				<title>{marks[i] ?? ''} {v}</title>
			</rect>
		{/each}
	{:else}
		{#if kind === 'area'}
			<path d="{path} L{W - 2} {height} L2 {height} Z" fill={color} opacity="0.22" />
		{/if}
		<path d={path} fill="none" stroke={color} stroke-width="2" stroke-linejoin="round" stroke-linecap="round" vector-effect="non-scaling-stroke" />
		{#if pts.length}<circle cx={pts[pts.length - 1][0]} cy={pts[pts.length - 1][1]} r="3" fill={color} stroke="var(--surface)" stroke-width="1.5" />{/if}
	{/if}
</svg>
