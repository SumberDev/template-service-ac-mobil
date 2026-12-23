<script>
	/** Motif kawung buatan sendiri: empat elips berpotongan. Dekor saja (aria-hidden). */
	/** @type {{ class?: string, size?: number }} */
	let { class: klass = '', size = 56 } = $props();
	const id = $props.id();
</script>

<svg class="pointer-events-none absolute inset-0 size-full {klass}" aria-hidden="true" focusable="false">
	<defs>
		<pattern id="kw-{id}" width={size} height={size} patternUnits="userSpaceOnUse">
			<g fill="none" stroke="currentColor" stroke-width="1.2">
				<ellipse cx={size / 2} cy={size * 0.25} rx={size * 0.19} ry={size * 0.25} />
				<ellipse cx={size / 2} cy={size * 0.75} rx={size * 0.19} ry={size * 0.25} />
				<ellipse cx={size * 0.25} cy={size / 2} rx={size * 0.25} ry={size * 0.19} />
				<ellipse cx={size * 0.75} cy={size / 2} rx={size * 0.25} ry={size * 0.19} />
			</g>
			<circle cx={size / 2} cy={size / 2} r="1.6" fill="currentColor" />
		</pattern>
	</defs>
	<rect width="100%" height="100%" fill="url(#kw-{id})" />
</svg>
