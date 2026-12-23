<script>
	/** Cincin progres. value 0..1. Teks tengah dari pemanggil (sudah diterjemahkan/diformat). */
	/** @type {{ value: number, center: string, sub?: string, color?: string, size?: number, label: string }} */
	let { value, center, sub = '', color = 'var(--c1)', size = 92, label } = $props();
	const r = 38;
	const c = 2 * Math.PI * r;
	const v = $derived(Math.min(1, Math.max(0, value)));
</script>

<svg viewBox="0 0 100 100" width={size} height={size} role="img" aria-label={label} class="shrink-0">
	<circle cx="50" cy="50" r={r} fill="none" stroke="var(--surface-2)" stroke-width="11" />
	<circle cx="50" cy="50" r={r} fill="none" stroke={color} stroke-width="11" stroke-linecap="butt" stroke-dasharray="{c * v} {c}" transform="rotate(-90 50 50)" />
	<circle cx="50" cy="50" r={r + 6.5} fill="none" stroke="var(--ink)" stroke-width="0.8" stroke-dasharray="1.2 4.8" opacity="0.5" />
	<text x="50" y={sub ? 49 : 55} text-anchor="middle" font-size="19" font-weight="700" fill="var(--fg)" font-family="ui-monospace, monospace">{center}</text>
	{#if sub}<text x="50" y="64" text-anchor="middle" font-size="9" fill="var(--muted)" font-family="ui-monospace, monospace">{sub}</text>{/if}
</svg>
