<script>
	import { goto } from '$app/navigation';
	import Mail from '@lucide/svelte/icons/mail';
	import Lock from '@lucide/svelte/icons/lock';
	import User from '@lucide/svelte/icons/user';
	import Button from '$lib/components/Button.svelte';
	import Input from '$lib/components/Input.svelte';
	import AuthCard from '$lib/layout/AuthCard.svelte';
	import { toast } from '$lib/stores/toast.svelte.js';
	import { t } from '$lib/i18n/index.svelte.js';
	import { link } from '$lib/utils/paths.js';

	let name = $state('');
	let email = $state('');
	let password = $state('');
	let loading = $state(false);
	let errors = $state(/** @type {Record<string, string>} */ ({}));

	/** @param {SubmitEvent} e */
	async function submit(e) {
		e.preventDefault();
		errors = {};
		if (name.trim().length < 3) errors.name = t('validation.name');
		if (!/^\S+@\S+\.\S+$/.test(email)) errors.email = t('validation.email');
		if (password.length < 6) errors.password = t('validation.minPassword', { min: 6 });
		if (Object.keys(errors).length) return;
		loading = true;
		await new Promise((r) => setTimeout(r, 500));
		loading = false;
		toast.success(t('auth.register.success'));
		goto(link('/login'));
	}
</script>

<svelte:head><title>{t('auth.register.title')} · {t('brand.name')}</title></svelte:head>

<AuthCard kind={t('auth.kind.register')} serial="KJ-0002">
	<h1 class="font-display text-2xl font-semibold">{t('auth.register.title')}</h1>
	<p class="lbl mt-1 text-muted">{t('auth.register.hint')}</p>
	<form class="mt-6 grid grid-cols-1 gap-4" onsubmit={submit} novalidate>
		<Input label={t('form.fullName')} icon={User} bind:value={name} autocomplete="name" required error={errors.name} />
		<Input label={t('form.email')} type="email" icon={Mail} bind:value={email} autocomplete="email" required error={errors.email} />
		<Input label={t('form.password')} type="password" icon={Lock} bind:value={password} autocomplete="new-password" required error={errors.password} />
		<Button type="submit" size="lg" block {loading}>{t('auth.register.submit')}</Button>
	</form>
	<p class="mt-6 border-t border-dashed border-line pt-4 text-sm text-muted">
		{t('auth.register.hasAccount')}
		<a href={link('/login')} class="font-semibold text-fg underline underline-offset-4">{t('auth.register.login')}</a>
	</p>
</AuthCard>
