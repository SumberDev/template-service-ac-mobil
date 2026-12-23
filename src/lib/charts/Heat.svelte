<script>
	/** Heatmap hari x jam. values[row][col]. */
	/** @type {{ rows: string[], cols: string[], values: number[][], label: string, unit: string }} */
	let { rows, cols, values, label, unit } = $props();
	const max = $derived(Math.max(1, ...values.flat()));
	let W = $state(520);
	const lw = 44;
	const ch = 26;
	const cw = $derived(Math.max(30, (W - lw) / cols.length));
</script>

<div class="overflow-x-auto" bind:clientWidth={W}>
	<svg width={lw + cols.length * cw} height={rows.length * ch + 24} class="block" role="img" aria-label={label}>
		{#each cols as c, j (c)}
			<text x={lw + j * cw + cw / 2} y="12" text-anchor="middle" font-size="10" fill="var(--muted)" font-family="ui-monospace, monospace">{c}</text>
		{/each}
		{#each rows as r, i (r)}
			<text x={lw - 8} y={22 + i * ch + ch / 2 + 1} text-anchor="end" font-size="10.5" fill="var(--muted)" font-family="ui-monospace, monospace">{r}</text>
			{#each cols as c, j (c)}
				{@const v = values[i][j]}
				<rect x={lw + j * cw + 1.5} y={20 + i * ch + 1.5} width={cw - 3} height={ch - 3} rx="3" fill="var(--c1)" fill-opacity={0.1 + (v / max) * 0.9} stroke="var(--ink)" stroke-opacity={v / max > 0.75 ? 0.9 : 0.15} stroke-width="0.8">
					<title>{r} {c}: {v} {unit}</title>
				</rect>
			{/each}
		{/each}
	</svg>
</div>
