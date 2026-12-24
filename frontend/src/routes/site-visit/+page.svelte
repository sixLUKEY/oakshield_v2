<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { pushState } from '$app/navigation';
	import { page } from '$app/state';
	import { Phone } from 'lucide-svelte';
	import {
		site,
		services,
		industries,
		contactIsReady,
		emailHref,
		whatsappHref
	} from '$lib/content';
	import {
		questions,
		cleanAnswers,
		choose,
		summary,
		ELSEWHERE,
		type Answers
	} from '$lib/site-visit';

	const STORE = 'oakshield-site-visit';
	const whatsapp = whatsappHref();

	let answers = $state<Answers>({});
	let serviceId = $state<string | null>(null);
	let ready = $state(false);
	let problem = $state('');
	let copied = $state<'' | 'yes' | 'no'>('');
	let heading = $state<HTMLHeadingElement>();

	const step = $derived(Math.min(page.state.step ?? 0, questions.length));
	const question = $derived(questions[step]);
	const service = $derived(services.find(({ id }) => id === serviceId));
	const text = $derived(summary(answers, serviceId));

	onMount(() => {
		try {
			answers = cleanAnswers(JSON.parse(sessionStorage.getItem(STORE) ?? '{}'));
		} catch {
			answers = {};
		}
		const chosen = industries.find(({ id }) => id === page.url.searchParams.get('site'));
		if (chosen) answers.site = [chosen.name];
		serviceId = page.url.searchParams.get('service');
		ready = true;
	});

	$effect(() => {
		const value = JSON.stringify(answers);
		if (!ready) return;
		try {
			sessionStorage.setItem(STORE, value);
		} catch {
			// Private windows can refuse storage. The answers still live on the page.
		}
	});

	let shown = 0;
	$effect(() => {
		if (step === shown) return;
		shown = step;
		problem = '';
		copied = '';
		tick().then(() => {
			heading?.focus({ preventScroll: true });
			window.scrollTo({ top: 0, behavior: 'instant' });
		});
	});

	function next(event: SubmitEvent) {
		event.preventDefault();
		if (!answers[question.id]?.length) {
			problem = 'Choose an answer to continue.';
			return;
		}
		pushState('', { step: page.state.changing ? questions.length : step + 1 });
	}

	async function copy(then?: string) {
		try {
			await navigator.clipboard.writeText(text);
			copied = 'yes';
		} catch {
			copied = 'no';
			return;
		}
		if (then) window.location.href = then;
	}
</script>

<svelte:head>
	<title>{site.seo.siteVisitTitle}</title>
	<meta name="description" content={site.seo.siteVisitDescription} />
	<meta property="og:title" content={site.seo.siteVisitTitle} />
	<meta property="og:description" content={site.seo.siteVisitDescription} />
	<meta property="og:type" content="website" />
</svelte:head>

<div class="container page">
	<div class="request">
		{#if step < questions.length}
			{#if step > 0}
				<button class="link" type="button" onclick={() => history.back()}>Back</button>
			{/if}
			<p class="progress">
				Request a site visit · Question {step + 1} of {questions.length}
				{#if service}<br />About: {service.title}{/if}
			</p>
			<form onsubmit={next} novalidate>
				<fieldset
					disabled={!ready}
					aria-describedby={problem ? 'problem' : question.hint ? 'hint' : undefined}
				>
					<legend><h1 tabindex="-1" bind:this={heading}>{question.title}</h1></legend>
					{#if question.hint}<p id="hint">{question.hint}</p>{/if}
					{#if problem}<p id="problem" role="alert">{problem}</p>{/if}
					{#key question.id}
						{#each question.options as option}
							<label>
								<input
									type={question.multiple ? 'checkbox' : 'radio'}
									name={question.id}
									value={option}
									checked={answers[question.id]?.includes(option) ?? false}
									onchange={(event) => {
										problem = '';
										answers[question.id] = choose(
											question,
											answers[question.id] ?? [],
											option,
											event.currentTarget.checked
										);
									}}
								/>
								{option}
							</label>
						{/each}
					{/key}
				</fieldset>
				{#if question.id === 'area' && answers.area?.includes(ELSEWHERE)}
					<p class="note">
						We mainly work in {site.company.region}. You can still ask us, or call first.
					</p>
				{/if}
				<button class="button button-gold" type="submit" disabled={!ready}>Continue</button>
			</form>
		{:else}
			<button class="link" type="button" onclick={() => history.back()}>Back</button>
			<h1 tabindex="-1" bind:this={heading}>Check your details</h1>
			<dl>
				{#if service}
					<div>
						<dt>Service</dt>
						<dd>{service.title}</dd>
					</div>
				{/if}
				{#each questions as item, index}
					<div>
						<dt>{item.label}</dt>
						<dd>{answers[item.id]?.join(', ') ?? 'Not answered'}</dd>
						<dd>
							<button
								class="link"
								type="button"
								aria-label={`Change ${item.label.toLowerCase()}`}
								onclick={() => pushState('', { step: index, changing: true })}>Change</button
							>
						</dd>
					</div>
				{/each}
			</dl>
			{#if contactIsReady()}
				<p class="note">
					<strong>Nothing has been sent yet.</strong> We copy these details so that you can paste them
					into your message. Add your name and the site address there.
				</p>
				<div class="actions">
					{#if whatsapp}
						<button class="button button-gold" type="button" onclick={() => copy(whatsapp)}
							>Copy and open WhatsApp</button
						>
					{/if}
					<button
						class="button"
						class:button-gold={!whatsapp}
						class:plain={whatsapp}
						type="button"
						onclick={() => copy(emailHref(service))}>Copy and open email</button
					>
					<button class="button plain" type="button" onclick={() => copy()}>Copy only</button>
				</div>
				<p>
					Our address is <a href={emailHref(service)}>{site.contact.email}</a>.
				</p>
			{:else}
				<p class="note">{site.contact.unavailableMessage}</p>
			{/if}
			<div role="status">
				{#if copied === 'yes'}
					<p>Copied. Paste the details into your message and send it there.</p>
				{:else if copied === 'no'}
					<p>Your browser did not allow copying. Select the text below and copy it yourself.</p>
				{/if}
			</div>
			{#if copied === 'no'}
				<textarea readonly rows="7" aria-label="Your details">{text}</textarea>
			{/if}
		{/if}
	</div>

	<div class="without-scripts">
		<h2>Request a site visit</h2>
		<p>Call or email us with the answers to these questions:</p>
		<ul>
			{#each questions as item}<li>{item.title}</li>{/each}
		</ul>
	</div>

	{#if contactIsReady()}
		<aside aria-label="Call us instead">
			<h2>Rather talk?</h2>
			<p>Office</p>
			<a href={`tel:${site.contact.officePhoneE164}`}
				><Phone size={18} aria-hidden="true" />{site.contact.officePhone}</a
			>
			<p>24/7 response</p>
			<a href={`tel:${site.contact.phoneE164}`}
				><Phone size={18} aria-hidden="true" />{site.contact.phone}</a
			>
		</aside>
	{/if}
</div>

<style>
	.without-scripts {
		display: none;
	}
	@media (scripting: none) {
		.request {
			display: none;
		}
		.without-scripts {
			display: block;
		}
	}
	.page {
		display: grid;
		grid-template-columns: minmax(0, 620px) minmax(220px, 300px);
		justify-content: space-between;
		align-items: start;
		gap: 48px;
		padding-block: 48px 88px;
		min-height: 70vh;
	}
	h1 {
		font-size: clamp(1.9rem, 4vw, 2.75rem);
		line-height: 1.12;
	}
	h1:focus {
		outline: none;
	}
	.progress {
		color: var(--muted);
		font-size: 0.92rem;
		margin-bottom: 8px;
	}
	fieldset {
		border: 0;
		margin: 0;
		padding: 0;
		min-width: 0;
	}
	legend {
		padding: 0;
		margin-bottom: 16px;
	}
	#hint {
		color: var(--muted);
		margin-bottom: 12px;
	}
	#problem {
		color: #a3211b;
		font-weight: 650;
		margin-bottom: 12px;
	}
	label {
		display: flex;
		align-items: center;
		gap: 14px;
		min-height: 56px;
		padding: 12px 18px;
		margin-bottom: 10px;
		border: 1px solid #8a8781;
		border-radius: 5px;
		font-weight: 550;
		line-height: 1.4;
		cursor: pointer;
	}
	label:hover {
		background: var(--paper-deep);
	}
	label:has(:checked) {
		border-color: var(--gold-ink);
		box-shadow: inset 0 0 0 1px var(--gold-ink);
		background: #fbf4e6;
	}
	label:has(:focus-visible) {
		outline: 3px solid #91651a;
		outline-offset: 3px;
	}
	input {
		flex: none;
		width: 20px;
		height: 20px;
		margin: 0;
		accent-color: var(--gold-ink);
	}
	input:focus-visible {
		outline: none;
	}
	form .button {
		width: 100%;
		margin-top: 14px;
	}
	.button {
		cursor: pointer;
	}
	.plain {
		border-color: #8a8781;
		background: var(--paper);
	}
	.plain:hover {
		background: var(--paper-deep);
	}
	.link {
		min-height: 44px;
		padding: 0;
		border: 0;
		background: none;
		color: var(--gold-ink);
		font-weight: 600;
		text-decoration: underline;
		text-underline-offset: 4px;
		cursor: pointer;
	}
	.note {
		margin: 20px 0;
	}
	dl {
		margin: 20px 0;
	}
	dl > div {
		display: grid;
		grid-template-columns: 5.5rem minmax(0, 1fr) auto;
		gap: 12px;
		align-items: center;
		min-height: 60px;
		padding: 6px 0;
		border-bottom: 1px solid var(--line);
	}
	dt {
		color: var(--muted);
	}
	dd {
		margin: 0;
		font-weight: 650;
		line-height: 1.4;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-bottom: 20px;
	}
	[role='status'] p {
		margin-top: 16px;
		font-weight: 600;
	}
	textarea {
		width: 100%;
		margin-top: 12px;
		padding: 14px;
		border: 1px solid #8a8781;
		border-radius: 5px;
		font: inherit;
		line-height: 1.6;
	}
	aside {
		padding: 24px;
		border-top: 3px solid var(--bronze);
		background: var(--paper-deep);
	}
	aside h2 {
		font-size: 1.3rem;
		letter-spacing: -0.03em;
	}
	aside p {
		margin-top: 16px;
		color: var(--muted);
		font-size: 0.9rem;
	}
	aside a {
		display: inline-flex;
		align-items: center;
		gap: 10px;
		min-height: 44px;
		font-size: 1.1rem;
		font-weight: 680;
		text-decoration: none;
	}
	aside a:hover {
		text-decoration: underline;
	}
	@media (max-width: 860px) {
		.page {
			grid-template-columns: minmax(0, 1fr);
			gap: 36px;
			padding-block: 24px 56px;
		}
		.actions .button {
			width: 100%;
		}
	}
</style>
