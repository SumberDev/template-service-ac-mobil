<script>
	/** Garis dua periode (sekarang vs lalu) dengan sumbu. */
	/** @type {{ cats: string[], now: number[], prev: number[], nowLabel: string, prevLabel: string, label: string, fmt?: (n: number) => string, height?: number }} */
	let { cats, now, prev, nowLabel, prevLabel, label, fmt = (n) => String(n), height = 220 } = $props();
	let W = $state(640);
	const pad = { t: 10, r: 10, b: 26, l: 50 };
	const max = $derived.by(() => {
		const m = Math.max(1, ...now, ...prev);
		const mag = 10 ** Math.floor(Math.log10(m));
		return Math.ceil((m * 1.1) / mag) * mag;
	});
	const ih = $derived(height - pad.t - pad.b);
	const x = (/** @type {number} */ i) => pad.l + (i / Math.max(1, cats.length - 1)) * (W - pad.l - pad.r);
	const y = (/** @type {number} */ v) => pad.t + ih - (v / max) * ih;
	const d = (/** @type {number[]} */ a) => a.map((v, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ');
	const ticks = $derived([0, 0.5, 1].map((f) => f * max));
</script>

<div bind:clientWidth={W}>
	<ul class="mb-2 flex flex-wrap gap-x-4 gap-y-1">
		<li class="lbl flex items-center gap-1.5 text-muted"><span class="h-0.5 w-5 bg-[var(--c2)]"></span>{nowLabel}</li>
		<li class="lbl flex items-center gap-1.5 text-muted"><span class="w-5 border-t-2 border-dashed border-[var(--c5)]"></span>{prevLabel}</li>
	</ul>
	<svg viewBox="0 0 {W} {height}" width={W} {height} class="block max-w-full" role="img" aria-label={label}>
		{#each ticks as tk (tk)}
			<line x1={pad.l} x2={W - pad.r} y1={y(tk)} y2={y(tk)} stroke="var(--line)" stroke-dasharray={tk ? '3 4' : ''} />
			<text x={pad.l - 6} y={y(tk) + 3.5} text-anchor="end" font-size="10" fill="var(--muted)" font-family="ui-monospace, monospace">{fmt(tk)}</text>
		{/each}
		<path d="{d(now)} L{x(cats.length - 1)} {y(0)} L{x(0)} {y(0)} Z" fill="var(--c1)" opacity="0.2" />
		<path d={d(prev)} fill="none" stroke="var(--c5)" stroke-width="2" stroke-dasharray="5 5" />
		<path d={d(now)} fill="none" stroke="var(--c2)" stroke-width="2.6" stroke-linejoin="round" />
		{#each now as v, i (i)}
			<circle cx={x(i)} cy={y(v)} r="3.6" fill="var(--surface)" stroke="var(--c2)" stroke-width="2"><title>{cats[i]}: {fmt(v)} ({prevLabel} {fmt(prev[i])})</title></circle>
			<text x={x(i)} y={height - 8} text-anchor="middle" font-size="11" fill="var(--muted)" font-family="ui-monospace, monospace">{cats[i]}</text>
		{/each}
	</svg>
</div>
