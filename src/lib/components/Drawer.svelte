<script>
	/** Panel detail dari kanan (berbasis <dialog>: fokus terkunci, Esc menutup). */
	import X from '@lucide/svelte/icons/x';
	import { t } from '$lib/i18n/index.svelte.js';

	/** @type {{ open?: boolean, title: string, code?: string, children?: import('svelte').Snippet, footer?: import('svelte').Snippet }} */
	let { open = $bindable(false), title, code = '', children, footer } = $props();
	/** @type {HTMLDialogElement | undefined} */
	let dialog = $state();
	const titleId = $props.id();

	$effect(() => {
		if (!dialog) return;
		if (open && !dialog.open) dialog.showModal();
		else if (!open && dialog.open) dialog.close();
	});
</script>

<dialog
	bind:this={dialog}
	aria-labelledby={titleId}
	class="m-0 ml-auto h-dvh max-h-dvh w-full max-w-md border-l-[1.5px] border-ink bg-surface p-0 text-fg backdrop:bg-black/50"
	onclose={() => (open = false)}
	onclick={(e) => {
		if (e.target === dialog) open = false;
	}}
>
	{#if open}
		<div class="flex h-full flex-col">
			<header class="flex items-start justify-between gap-3 border-b-[1.5px] border-ink px-5 py-4">
				<div class="min-w-0">
					{#if code}<p class="lbl text-muted">{code}</p>{/if}
					<h2 id={titleId} class="font-display text-xl font-semibold">{title}</h2>
				</div>
				<button type="button" class="grid size-10 shrink-0 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg" aria-label={t('action.close')} onclick={() => (open = false)}>
					<X class="size-5" aria-hidden="true" />
				</button>
			</header>
			<div class="flex-1 overflow-y-auto px-5 py-5">{@render children?.()}</div>
			{#if footer}<footer class="flex flex-wrap gap-2 border-t border-line px-5 py-3">{@render footer()}</footer>{/if}
		</div>
	{/if}
</dialog>
