<script>
	/**
	 * Ilustrasi garis tinta buatan sendiri untuk stasiun dan paket yang tidak punya foto yang cocok.
	 * Memakai token warna tema, jadi otomatis ikut terang dan gelap. Tanpa teks di dalam gambar.
	 */
	import Kawung from './Kawung.svelte';

	/** @type {{ kind: 'tunggu' | 'bay' | 'rak' | 'gauge' | 'tabung' | 'flush' | 'relay' | 'kompresor', label: string, class?: string }} */
	let { kind, label, class: klass = '' } = $props();
</script>

{#snippet dial(/** @type {number} */ cx, /** @type {number} */ cy, /** @type {number} */ r, /** @type {number} */ ang, /** @type {string} */ col)}
	<g transform="translate({cx} {cy})">
		<circle {r} fill="var(--surface)" stroke="var(--ink)" stroke-width="3" />
		<circle r={r * 0.8} fill="none" stroke={col} stroke-width={Math.max(4, r * 0.12)} stroke-dasharray="2 5" />
		<path d="M{-r * 0.55} {r * 0.4} A{r * 0.7} {r * 0.7} 0 0 1 0 {-r * 0.7}" fill="none" stroke={col} stroke-width={Math.max(3, r * 0.09)} />
		<line x1="0" y1="0" x2="0" y2={-r * 0.62} stroke="var(--ink)" stroke-width="3" stroke-linecap="round" transform="rotate({ang})" />
		<circle r={Math.max(3, r * 0.1)} fill="var(--ink)" />
	</g>
{/snippet}

<div class="relative size-full overflow-hidden bg-surface-2 text-accent {klass}">
	<Kawung class="opacity-20" />
	<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" class="absolute inset-0 size-full" role="img" aria-label={label}>
		<g fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">
			{#if kind === 'tunggu'}
				<line x1="0" y1="262" x2="400" y2="262" />
				<!-- jendela ke bay: mobil terlihat dari ruang tunggu -->
				<rect x="215" y="48" width="150" height="102" rx="6" fill="var(--surface)" />
				<line x1="290" y1="48" x2="290" y2="150" />
				<path d="M228 128 h124 v-14 q0 -6 -6 -6 h-12 l-14 -18 h-44 l-12 18 h-30 q-6 0 -6 6 z" fill="var(--primary)" />
				<circle cx="262" cy="130" r="7" fill="var(--surface)" />
				<circle cx="326" cy="130" r="7" fill="var(--surface)" />
				<!-- jam dinding -->
				<circle cx="120" cy="82" r="30" fill="var(--surface)" />
				<path d="M120 62 v20 l14 8" />
				<!-- sofa -->
				<rect x="34" y="158" width="168" height="62" rx="16" fill="var(--accent)" />
				<rect x="20" y="198" width="196" height="50" rx="14" fill="var(--primary)" />
				<line x1="118" y1="200" x2="118" y2="246" />
				<line x1="44" y1="248" x2="44" y2="262" />
				<line x1="192" y1="248" x2="192" y2="262" />
				<!-- meja kecil dan gelas -->
				<rect x="248" y="214" width="84" height="12" rx="3" fill="var(--surface)" />
				<line x1="262" y1="226" x2="262" y2="262" />
				<line x1="318" y1="226" x2="318" y2="262" />
				<path d="M278 214 v-24 h26 v24 z" fill="var(--surface)" />
				<path d="M304 196 q12 2 0 14" />
				<path d="M285 182 q-4 -8 2 -12 M295 182 q-4 -8 2 -12" />
			{:else if kind === 'bay'}
				<line x1="0" y1="262" x2="400" y2="262" />
				<line x1="150" y1="276" x2="400" y2="276" stroke-dasharray="14 10" stroke="var(--primary)" stroke-width="5" />
				<!-- mobil menghadap rak manifold, kap terbuka -->
				<g transform="translate(502 0) scale(-1 1)">
				<path d="M128 236 v-52 q0 -10 10 -10 h196 q12 0 12 12 v50 z" fill="var(--primary)" />
				<path d="M168 174 l30 -44 h80 l34 44 z" fill="var(--surface)" />
				<line x1="238" y1="132" x2="238" y2="174" />
				<path d="M330 172 l44 -66 -52 -12 -22 70 z" fill="var(--accent)" />
				<path d="M334 174 h40 v34 h-40 z" fill="var(--surface)" />
				<circle cx="176" cy="240" r="25" fill="var(--ink)" />
				<circle cx="176" cy="240" r="10" fill="var(--surface)" />
				<circle cx="322" cy="240" r="25" fill="var(--ink)" />
				<circle cx="322" cy="240" r="10" fill="var(--surface)" />
				</g>
				<!-- rak manifold di samping mobil -->
				<rect x="14" y="94" width="104" height="124" rx="10" fill="var(--surface)" />
				{@render dial(46, 134, 22, -40, 'var(--c4)')}
				{@render dial(88, 134, 22, 28, 'var(--c3)')}
				<rect x="30" y="178" width="72" height="16" rx="4" fill="var(--primary)" />
				<line x1="30" y1="218" x2="30" y2="262" />
				<line x1="102" y1="218" x2="102" y2="262" />
				<path d="M46 156 C40 252 120 250 150 196" stroke="var(--c4)" stroke-width="5" />
				<path d="M88 156 C92 236 140 232 162 188" stroke="var(--c3)" stroke-width="5" />
			{:else if kind === 'rak'}
				<line x1="28" y1="40" x2="28" y2="266" />
				<line x1="372" y1="40" x2="372" y2="266" />
				{#each [112, 192, 262] as y (y)}
					<rect x="22" y={y} width="356" height="10" rx="3" fill="var(--accent)" />
				{/each}
				<!-- kompresor -->
				<circle cx="76" cy="76" r="30" fill="var(--surface)" />
				<circle cx="76" cy="76" r="17" fill="var(--primary)" />
				<circle cx="76" cy="76" r="5" fill="var(--ink)" />
				<rect x="102" y="62" width="30" height="28" rx="5" fill="var(--surface)" />
				<!-- kondensor -->
				<rect x="158" y="50" width="104" height="60" rx="4" fill="var(--surface)" />
				{#each [172, 186, 200, 214, 228, 242] as x (x)}
					<line x1={x} y1="54" x2={x} y2="106" stroke-width="1.6" />
				{/each}
				<!-- dryer -->
				<rect x="290" y="56" width="26" height="54" rx="13" fill="var(--primary)" />
				<rect x="328" y="56" width="26" height="54" rx="13" fill="var(--primary)" />
				<!-- evaporator -->
				<rect x="48" y="138" width="96" height="54" rx="4" fill="var(--surface)" />
				<path d="M58 150 h76 M58 166 h76 M58 182 h76" stroke-width="1.6" />
				<!-- gulungan selang -->
				<circle cx="210" cy="160" r="28" />
				<circle cx="210" cy="160" r="19" />
				<circle cx="210" cy="160" r="10" fill="var(--c3)" />
				<!-- kotak o-ring -->
				<rect x="266" y="150" width="58" height="42" rx="4" fill="var(--surface)" />
				<circle cx="283" cy="171" r="8" />
				<circle cx="305" cy="171" r="8" />
				<!-- tabung freon dan oli -->
				{#each [48, 84, 120] as x (x)}
					<rect {x} y="214" width="28" height="48" rx="6" fill="var(--primary)" />
					<rect x={x + 8} y="206" width="12" height="8" />
				{/each}
				<rect x="200" y="226" width="40" height="36" rx="5" fill="var(--surface)" />
				<path d="M240 238 l16 -10 v-8" />
				<rect x="290" y="222" width="56" height="40" rx="4" fill="var(--c4)" />
			{:else if kind === 'gauge'}
				<line x1="0" y1="266" x2="400" y2="266" />
				{@render dial(112, 112, 70, -48, 'var(--c4)')}
				{@render dial(288, 112, 70, 34, 'var(--c3)')}
				<rect x="150" y="198" width="100" height="32" rx="8" fill="var(--primary)" />
				<circle cx="176" cy="190" r="9" fill="var(--surface)" />
				<circle cx="224" cy="190" r="9" fill="var(--surface)" />
				<path d="M112 182 C112 214 140 210 160 214" stroke="var(--c4)" stroke-width="6" />
				<path d="M288 182 C288 214 260 210 240 214" stroke="var(--c3)" stroke-width="6" />
				<path d="M200 230 C200 262 250 252 330 266" stroke="var(--accent)" stroke-width="6" />
			{:else if kind === 'tabung'}
				<line x1="0" y1="266" x2="400" y2="266" />
				<rect x="112" y="238" width="176" height="28" rx="6" fill="var(--surface)" />
				<rect x="150" y="246" width="100" height="12" rx="2" fill="var(--c4)" />
				<path d="M168 252 h14 M188 252 h14 M208 252 h14 M228 252 h14" stroke="var(--surface)" stroke-width="3" />
				<rect x="154" y="62" width="92" height="176" rx="28" fill="var(--surface)" />
				<rect x="154" y="120" width="92" height="52" fill="var(--primary)" />
				<rect x="184" y="34" width="32" height="28" rx="5" fill="var(--accent)" />
				<circle cx="200" cy="48" r="5" fill="var(--surface)" />
				<path d="M216 44 C260 40 262 90 300 84 S330 130 352 126" stroke="var(--c3)" stroke-width="6" />
			{:else if kind === 'flush'}
				<line x1="0" y1="266" x2="400" y2="266" />
				<!-- dryer -->
				<rect x="46" y="58" width="62" height="190" rx="28" fill="var(--primary)" />
				<line x1="46" y1="112" x2="108" y2="112" />
				<line x1="46" y1="196" x2="108" y2="196" />
				<rect x="68" y="40" width="18" height="18" />
				<rect x="68" y="248" width="18" height="18" />
				<!-- gulungan selang -->
				{#each [0, 1, 2, 3] as i (i)}
					<ellipse cx="206" cy={110 + i * 28} rx="54" ry="16" fill={i % 2 ? 'var(--surface)' : 'var(--surface-2)'} />
				{/each}
				<path d="M152 110 V222 M260 110 V222" />
				<!-- kaleng oli -->
				<rect x="290" y="150" width="76" height="100" rx="8" fill="var(--surface)" />
				<rect x="290" y="184" width="76" height="30" fill="var(--c4)" />
				<path d="M310 150 l-6 -24 h32 l-6 24" fill="var(--accent)" />
				<path d="M304 126 l-20 -14" />
			{:else if kind === 'relay'}
				<line x1="0" y1="266" x2="400" y2="266" />
				<rect x="40" y="62" width="176" height="124" rx="10" fill="var(--surface)" />
				{#each [0, 1, 2] as c (c)}
					{#each [0, 1] as r (r)}
						<rect x={58 + c * 52} y={80 + r * 52} width="40" height="40" rx="5" fill={c + r === 2 ? 'var(--primary)' : 'var(--surface-2)'} />
					{/each}
				{/each}
				<path d="M78 186 C78 236 150 236 150 262 M130 186 C130 230 210 214 244 206" stroke="var(--c3)" stroke-width="5" />
				<path d="M182 186 C182 226 232 232 252 226" stroke="var(--c4)" stroke-width="5" />
				<!-- cakram kopling -->
				<circle cx="310" cy="190" r="62" fill="var(--surface)" />
				<circle cx="310" cy="190" r="44" fill="var(--primary)" />
				<circle cx="310" cy="190" r="16" fill="var(--surface)" />
				<circle cx="310" cy="190" r="4" fill="var(--ink)" />
				{#each [0, 120, 240] as a (a)}
					<circle cx={310 + 30 * Math.cos((a * Math.PI) / 180)} cy={190 + 30 * Math.sin((a * Math.PI) / 180)} r="4" fill="var(--ink)" />
				{/each}
			{:else}
				<line x1="0" y1="266" x2="400" y2="266" />
				<!-- bodi kompresor -->
				<rect x="150" y="92" width="150" height="124" rx="22" fill="var(--surface)" />
				<path d="M190 92 v124 M230 92 v124 M270 92 v124" stroke-width="1.8" />
				<rect x="134" y="216" width="182" height="16" rx="4" fill="var(--accent)" />
				<!-- puli dan kopling -->
				<circle cx="124" cy="154" r="62" fill="var(--primary)" />
				<circle cx="124" cy="154" r="46" fill="none" stroke-dasharray="3 6" />
				<circle cx="124" cy="154" r="30" fill="var(--surface)" />
				<circle cx="124" cy="154" r="12" fill="var(--ink)" />
				<!-- pipa masuk dan keluar -->
				<rect x="300" y="116" width="62" height="18" rx="4" fill="var(--c4)" />
				<rect x="300" y="170" width="62" height="18" rx="4" fill="var(--c3)" />
				<path d="M362 125 h16 M362 179 h16" />
			{/if}
		</g>
	</svg>
</div>
