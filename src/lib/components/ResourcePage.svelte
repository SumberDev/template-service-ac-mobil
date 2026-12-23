<script>
	/**
	 * Halaman manajemen generik: strip ringkasan, tabel (cari, filter cepat, sortir, paginasi),
	 * form tambah/ubah di modal, konfirmasi hapus, toast, badge status.
	 * Filter cepat dibaca dari ?f= (dipakai sub-menu sidebar).
	 */
	import { page } from '$app/state';
	import Plus from '@lucide/svelte/icons/plus';
	import Pencil from '@lucide/svelte/icons/pencil';
	import Trash2 from '@lucide/svelte/icons/trash-2';
	import PageHeader from './PageHeader.svelte';
	import DataTable from './DataTable.svelte';
	import Badge from './Badge.svelte';
	import Button from './Button.svelte';
	import Modal from './Modal.svelte';
	import Input from './Input.svelte';
	import Select from './Select.svelte';
	import { formatRupiah, formatDate, formatNumber } from '$lib/utils/format.js';
	import { toast } from '$lib/stores/toast.svelte.js';
	import { i18n, t } from '$lib/i18n/index.svelte.js';

	/**
	 * @typedef {{ key: string, label: string, sortable?: boolean, align?: 'left'|'right'|'center', hideBelow?: 'sm'|'md'|'lg'|'xl'|'2xl', type?: 'text'|'mono'|'rupiah'|'date'|'badge'|'i18n'|'num'|'psi', prefix?: string, tones?: Record<string, any>, suffix?: string }} Col
	 * @typedef {{ key: string, label: string, type?: 'text'|'number'|'select'|'date', options?: { value: any, label: string }[], required?: boolean, min?: number, placeholder?: string, span?: boolean }} Field
	 */

	/** @type {{ title: string, code: string, rows: any[], columns: Col[], searchKeys: string[], quick?: { key: string, options: { value: string, label: string }[], label: string }, fields: Field[], blank: () => any, nextId: () => string, addLabel: string, pageSize?: number, strip?: import('svelte').Snippet, formTitleNew: string, formTitleEdit: string }} */
	let { title, code, rows = $bindable(), columns, searchKeys, quick, fields, blank, nextId, addLabel, pageSize = 10, strip, formTitleNew, formTitleEdit } = $props();

	let qv = $state('all');
	$effect(() => {
		qv = new URLSearchParams(page.url.search).get('f') ?? 'all';
	});
	const shown = $derived(quick && qv !== 'all' ? rows.filter((r) => r[quick.key] === qv) : rows);

	let open = $state(false);
	let confirmOpen = $state(false);
	let editingId = $state(/** @type {string | null} */ (null));
	let deletingId = $state(/** @type {string | null} */ (null));
	let form = $state(/** @type {Record<string, any>} */ ({}));
	let errors = $state(/** @type {Record<string, string>} */ ({}));

	function openNew() {
		editingId = null;
		form = blank();
		errors = {};
		open = true;
	}
	/** @param {any} row */
	function openEdit(row) {
		editingId = row.id;
		form = Object.fromEntries(fields.map((f) => [f.key, row[f.key]]));
		errors = {};
		open = true;
	}
	function save() {
		/** @type {Record<string, string>} */
		const e = {};
		for (const f of fields) {
			const v = form[f.key];
			if (f.required && (v === '' || v == null)) e[f.key] = t('validation.required');
			else if (f.type === 'number' && v !== '' && (Number.isNaN(Number(v)) || Number(v) < (f.min ?? 0))) e[f.key] = t('validation.min', { min: f.min ?? 0 });
		}
		errors = e;
		if (Object.keys(e).length) return;
		const clean = Object.fromEntries(fields.map((f) => [f.key, f.type === 'number' ? Number(form[f.key]) : form[f.key]]));
		if (editingId) {
			rows = rows.map((r) => (r.id === editingId ? { ...r, ...clean } : r));
			toast.success(t('toast.updated'));
		} else {
			rows = [{ ...blank(), ...clean, id: nextId() }, ...rows];
			toast.success(t('toast.created'));
		}
		open = false;
	}
	function remove() {
		rows = rows.filter((r) => r.id !== deletingId);
		confirmOpen = false;
		toast.success(t('toast.deleted'));
	}
</script>

<svelte:head><title>{title} · {t('brand.name')}</title></svelte:head>

<PageHeader {title} {code}>
	{#snippet actions()}
		<Button data-testid="open-modal" onclick={openNew}><Plus class="size-4" aria-hidden="true" />{addLabel}</Button>
	{/snippet}
</PageHeader>

{#if strip}
	<div class="mb-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">{@render strip()}</div>
{/if}

<section class="min-w-0 rounded-[10px] border-[1.5px] border-ink bg-surface p-5" aria-label={title}>
	<DataTable rows={shown} {columns} {searchKeys} {pageSize} searchPlaceholder={t('table.search')}>
		{#snippet toolbar()}
			{#if quick}
				<div class="w-full sm:w-52">
					<Select aria-label={quick.label} bind:value={qv} options={quick.options} />
				</div>
			{/if}
		{/snippet}
		{#snippet cell(row, col)}
			{@const c = /** @type {Col} */ (col)}
			{@const v = row[c.key]}
			{#if c.type === 'badge'}
				<Badge tone={c.tones?.[v] ?? 'neutral'} dot>{t(`${c.prefix}.${v}`)}</Badge>
			{:else if c.type === 'i18n'}
				{t(`${c.prefix}.${v}`)}
			{:else if c.type === 'rupiah'}
				<span class="num whitespace-nowrap">{formatRupiah(v)}</span>
			{:else if c.type === 'date'}
				<span class="whitespace-nowrap">{v ? formatDate(new Date(v), 'medium', i18n.intl) : t('common.none')}</span>
			{:else if c.type === 'num'}
				<span class="num">{formatNumber(v, i18n.intl)}{c.suffix ?? ''}</span>
			{:else if c.type === 'psi'}
				<span class="num">{row.low} / {row.high}</span>
			{:else if c.type === 'mono'}
				<span class="num whitespace-nowrap">{v}</span>
			{:else}
				{v}
			{/if}
		{/snippet}
		{#snippet actions(row)}
			<button type="button" class="inline-grid size-10 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-fg" aria-label={t('action.edit')} onclick={() => openEdit(row)}><Pencil class="size-4" aria-hidden="true" /></button>
			<button type="button" class="inline-grid size-10 place-items-center rounded-lg text-muted hover:bg-surface-2 hover:text-[var(--bad)]" aria-label={t('action.delete')} onclick={() => { deletingId = row.id; confirmOpen = true; }}><Trash2 class="size-4" aria-hidden="true" /></button>
		{/snippet}
	</DataTable>
</section>

<Modal bind:open title={editingId ? formTitleEdit : formTitleNew} size="lg">
	<form id="resource-form" class="grid grid-cols-1 gap-4 sm:grid-cols-2" onsubmit={(e) => { e.preventDefault(); save(); }} novalidate>
		{#each fields as f (f.key)}
			{#if f.type === 'select'}
				<Select class={f.span ? 'sm:col-span-2' : ''} label={f.label} bind:value={form[f.key]} options={f.options ?? []} />
			{:else}
				<Input class={f.span ? 'sm:col-span-2' : ''} label={f.label} type={f.type ?? 'text'} bind:value={form[f.key]} error={errors[f.key]} required={f.required} placeholder={f.placeholder} min={f.min} />
			{/if}
		{/each}
	</form>
	{#snippet footer()}
		<Button variant="outline" onclick={() => (open = false)}>{t('action.cancel')}</Button>
		<Button type="submit" form="resource-form">{t('action.save')}</Button>
	{/snippet}
</Modal>

<Modal bind:open={confirmOpen} title={t('confirm.deleteTitle')} size="sm">
	<p class="text-sm text-muted">{t('confirm.deleteText')}</p>
	{#snippet footer()}
		<Button variant="outline" onclick={() => (confirmOpen = false)}>{t('action.cancel')}</Button>
		<Button variant="danger" onclick={remove}>{t('action.delete')}</Button>
	{/snippet}
</Modal>
