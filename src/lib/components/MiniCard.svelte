<script>
	/** Kartu indikator padat untuk strip ringkasan: label kecil, angka, delta opsional, lalu grafik mini. */
	/** @type {{ label: string, value: string, delta?: string, tone?: 'ok'|'bad'|'flat', children?: import('svelte').Snippet, class?: string }} */
	let { label, value, delta = '', tone = 'flat', children, class: klass = '' } = $props();
</script>

<div class="min-w-0 rounded-[10px] border-[1.5px] border-ink bg-surface p-4 {klass}">
	<div class="flex items-start justify-between gap-2">
		<p class="lbl min-w-0 truncate text-muted">{label}</p>
		{#if delta}<span class="num shrink-0 text-xs font-semibold {tone === 'ok' ? 'text-[var(--ok)]' : tone === 'bad' ? 'text-[var(--bad)]' : 'text-muted'}">{delta}</span>{/if}
	</div>
	<p class="num mt-1 text-[1.45rem] leading-none font-semibold">{value}</p>
	<div class="mt-3">{@render children?.()}</div>
</div>
