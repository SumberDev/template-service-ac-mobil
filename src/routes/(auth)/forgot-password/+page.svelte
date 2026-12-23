<script>
	import Mail from '@lucide/svelte/icons/mail';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import AuthCard from '$lib/layout/AuthCard.svelte';
	import { toast } from '$lib/stores/toast.svelte.js';
	import { t } from '$lib/i18n/index.svelte.js';
	import { link } from '$lib/utils/paths.js';

	let email = $state('');
	let loading = $state(false);
	let error = $state('');

	/** @param {SubmitEvent} e */
	async function submit(e) {
		e.preventDefault();
		error = /^\S+@\S+\.\S+$/.test(email) ? '' : t('validation.email');
		if (error) return;
		loading = true;
		await new Promise((r) => setTimeout(r, 500));
		loading = false;
		toast.success(t('auth.forgot.success'));
	}
</script>

<svelte:head><title>{t('auth.forgot.title')} · {t('brand.name')}</title></svelte:head>

<AuthCard kind={t('auth.kind.forgot')} serial="KJ-0003">
	<h1 class="font-display text-2xl font-semibold">{t('auth.forgot.title')}</h1>
	<p class="lbl mt-1 text-muted">{t('auth.forgot.hint')}</p>
	<form class="mt-6 grid grid-cols-1 gap-4" onsubmit={submit} novalidate>
		<Input label={t('form.email')} type="email" icon={Mail} bind:value={email} autocomplete="email" required {error} />
		<Button type="submit" size="lg" block {loading}>{t('auth.forgot.submit')}</Button>
	</form>
	<p class="mt-6 border-t border-dashed border-line pt-4 text-sm"><a href={link('/login')} class="font-semibold underline underline-offset-4">{t('auth.forgot.back')}</a></p>
</AuthCard>
