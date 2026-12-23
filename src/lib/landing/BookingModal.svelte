<script>
	import Modal from '$lib/components/Modal.svelte';
	import Input from '$lib/components/Input.svelte';
	import Select from '$lib/components/Select.svelte';
	import Button from '$lib/components/Button.svelte';
	import { booking } from '$lib/stores/booking.svelte.js';
	import { toast } from '$lib/stores/toast.svelte.js';
	import { t } from '$lib/i18n/index.svelte.js';

	const empty = () => ({ name: '', phone: '', plate: '', car: '', issue: 'warm', date: '2026-12-28', time: '09.00' });
	let f = $state(empty());
	let err = $state(/** @type {Record<string, string>} */ ({}));

	const issues = $derived(['warm', 'macet', 'noisy', 'smell', 'other'].map((v) => ({ value: v, label: t(`landing.book.issue.${v}`) })));
	const times = ['08.00', '09.00', '10.00', '11.00', '13.00', '14.00', '15.00'].map((v) => ({ value: v, label: v }));

	function submit(/** @type {SubmitEvent} */ e) {
		e.preventDefault();
		/** @type {Record<string, string>} */
		const x = {};
		if (f.name.trim().length < 3) x.name = t('validation.name');
		if (!/^08\d{8,11}$/.test(f.phone.replace(/[\s-]/g, ''))) x.phone = t('validation.phone');
		if (!/^[A-Za-z]{1,2}\s?\d{1,4}\s?[A-Za-z]{0,3}$/.test(f.plate.trim())) x.plate = t('validation.plate');
		if (f.car.trim().length < 3) x.car = t('validation.car');
		err = x;
		if (Object.keys(x).length) return;
		booking.open = false;
		toast.success(t('landing.book.done'));
		f = empty();
	}
</script>

<Modal bind:open={booking.open} title={t('landing.book.title')} description={t('landing.book.desc')} size="lg">
	<form id="booking-form" class="grid grid-cols-1 gap-4 sm:grid-cols-2" onsubmit={submit} novalidate>
		<Input label={t('landing.book.name')} bind:value={f.name} error={err.name} required autocomplete="name" />
		<Input label={t('landing.book.phone')} bind:value={f.phone} error={err.phone} type="tel" placeholder="0812-5550-0000" required autocomplete="tel" />
		<Input label={t('landing.book.plate')} bind:value={f.plate} error={err.plate} placeholder={t('landing.book.platePh')} required />
		<Input label={t('landing.book.car')} bind:value={f.car} error={err.car} placeholder={t('landing.book.carPh')} required />
		<Select class="sm:col-span-2" label={t('landing.book.issueLabel')} bind:value={f.issue} options={issues} />
		<Input label={t('landing.book.date')} bind:value={f.date} type="date" required />
		<Select label={t('landing.book.time')} bind:value={f.time} options={times} />
	</form>
	{#snippet footer()}
		<Button variant="outline" onclick={() => (booking.open = false)}>{t('action.cancel')}</Button>
		<Button type="submit" form="booking-form">{t('landing.book.submit')}</Button>
	{/snippet}
</Modal>
