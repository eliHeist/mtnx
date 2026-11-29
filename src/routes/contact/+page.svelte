<script lang="ts">
	import { enhance } from '$app/forms';
	import { site } from '#lib/data/site.ts';
	import { reveal, splitReveal } from '#lib/motion.ts';
	import Arrow from '#lib/components/Arrow.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
	let sending = $state(false);
	let openFaq = $state<number | null>(0);

	const errors = $derived((form && 'errors' in form ? form.errors : {}) as Record<string, string>);
	const values = $derived((form && 'values' in form ? form.values : {}) as Record<string, string>);

	const selects = [
		{ name: 'property', label: 'Property type', options: ['House', 'Apartment / Penthouse', 'Villa', 'Office', 'Retail', 'Restaurant / Café', 'Hotel', 'Other'] },
		{ name: 'scope', label: 'Scope', options: ['Design only', 'Design & build', 'Build only', 'Joinery / furniture', 'Furnishing & styling'] },
		{ name: 'budget', label: 'Budget range', options: ['Under 50k', '50k to 150k', '150k to 500k', '500k and above', 'Not sure yet'] }
	];

	const faqs = [
		{
			q: `What does ${site.name} do?`,
			a: `${site.name} is an interior design and build studio. We design residential and commercial interiors and then build them ourselves, with our own site team and joinery workshop, from the first conversation through to handover.`
		},
		{
			q: 'Do you only design, or do you also build?',
			a: 'Both. Most clients ask us for design and build together, which gives one contract, one team and one point of responsibility. We also take on design-only commissions and can build to another designer’s drawings.'
		},
		{
			q: 'What kinds of projects do you take on?',
			a: 'Residential work, including houses, apartments, penthouses and villas, and commercial work, including offices, retail, restaurants and hotels. We work on new fit-outs as well as full renovations.'
		},
		{
			q: 'How does a project start?',
			a: `Send a note through the form or email ${site.email}. It begins with a conversation about your space, how you use it and what you are hoping for. From there the project moves through four phases: getting started, design, execution and handover.`
		},
		{
			q: 'How long does a project take?',
			a: 'A single room or a small shop can take eight to twelve weeks. A whole home or a large commercial floor usually takes six to fourteen months from the first meeting to handover. We agree the programme with you before we start.'
		},
		{
			q: 'How quickly do you reply?',
			a: 'Every enquiry is read personally by one of us, and we reply within two working days.'
		}
	];
</script>

<svelte:head>
	<title>Contact | {site.name}</title>
	<meta name="description" content="Start a project with {site.name}. Tell us about your space and what you are hoping for." />
</svelte:head>

<main class="main container-x">
	<header class="lead-block">
		<p class="eyebrow" use:reveal={{ y: 12 }}>Contact</p>
		<h1 class="display" use:splitReveal>
			<span data-line>Let’s start</span>
			<span data-line>a conversation.</span>
		</h1>
		<p class="sub" use:reveal={{ delay: 0.2 }}>
			Tell us about your space, how you use it and what you are hoping for. Every note is read by one of us, and we reply
			within two working days.
		</p>
	</header>

	<div class="grid">
		{#if form && 'success' in form && form.success}
			<div class="thanks" role="status">
				<p class="lead">Thank you. Your note is with us.</p>
				<p>We will be in touch within two working days. In the meantime, have a look through <a class="link-line" href="/work">our work</a>.</p>
			</div>
		{:else}
			<form
				class="form"
				method="POST"
				novalidate
				use:enhance={() => {
					sending = true;
					return async ({ update }) => {
						await update({ reset: false });
						sending = false;
					};
				}}
				use:reveal
			>
				<p class="req-note">Name, email and a few words are required.</p>
				<div class="two">
					<label class="field" class:err={errors.name}>
						<span class="f-label">Name <i>*</i></span>
						<input name="name" autocomplete="name" value={values.name ?? ''} required />
						{#if errors.name}<span class="f-err">{errors.name}</span>{/if}
					</label>
					<label class="field" class:err={errors.email}>
						<span class="f-label">Email <i>*</i></span>
						<input name="email" type="email" autocomplete="email" value={values.email ?? ''} required />
						{#if errors.email}<span class="f-err">{errors.email}</span>{/if}
					</label>
				</div>

				<fieldset class="about">
					<legend class="meta-label">About the project (optional)</legend>
					<div class="three">
						{#each selects as s (s.name)}
							<label class="field">
								<span class="f-label">{s.label}</span>
								<span class="select">
									<select name={s.name} value={values[s.name] ?? ''}>
										<option value="">Select</option>
										{#each s.options as o (o)}<option>{o}</option>{/each}
									</select>
								</span>
							</label>
						{/each}
						<label class="field">
							<span class="f-label">Location</span>
							<input name="location" value={values.location ?? ''} />
						</label>
						<label class="field">
							<span class="f-label">Approx. size (m²)</span>
							<input name="size" inputmode="numeric" value={values.size ?? ''} />
						</label>
						<label class="field">
							<span class="f-label">Timeline</span>
							<input name="timeline" placeholder="e.g. Start in spring" value={values.timeline ?? ''} />
						</label>
					</div>
				</fieldset>

				<label class="field" class:err={errors.vision}>
					<span class="f-label">Your vision <i>*</i></span>
					<textarea name="vision" rows="5" placeholder="The mood, how you live or trade, any references from Pinterest or Instagram, and anything else on your mind." required>{values.vision ?? ''}</textarea>
					{#if errors.vision}<span class="f-err">{errors.vision}</span>{/if}
				</label>

				<label class="hp" aria-hidden="true">Leave this field empty <input name="company_website" tabindex="-1" autocomplete="off" /></label>

				<button class="submit" type="submit" disabled={sending}>
					<span>{sending ? 'Sending…' : 'Send enquiry'}</span><Arrow />
				</button>
			</form>
		{/if}

		<aside class="details" use:reveal={{ children: true, y: 20 }}>
			<div>
				<p class="meta-label">Studio</p>
				<p>{site.location}</p>
				<p>{site.visits}</p>
			</div>
			<div>
				<p class="meta-label">New projects</p>
				<a class="link-line" href="mailto:{site.email}">{site.email}</a><br />
				<a class="link-line" href={site.phoneHref}>{site.phone}</a>
			</div>
			<div>
				<p class="meta-label">Hours</p>
				<p>{site.hours[0]}</p>
				<p>{site.hours[1]}</p>
				<p class="muted">{site.workshopHours[0]}, {site.workshopHours[1]}</p>
			</div>
		</aside>
	</div>

	<section class="faq">
		<h2 class="faq-heading" use:reveal>Common questions</h2>
		<div class="faq-list">
			{#each faqs as f, i (f.q)}
				<div class="faq-item" class:open={openFaq === i} use:reveal={{ y: 16 }}>
					<button class="faq-q" aria-expanded={openFaq === i} onclick={() => (openFaq = openFaq === i ? null : i)}>
						<span>{f.q}</span><span class="plus" aria-hidden="true"></span>
					</button>
					<div class="faq-a"><div><p>{f.a}</p></div></div>
				</div>
			{/each}
		</div>
	</section>
</main>

<style>
	.main {
		padding-top: clamp(128px, 18vh, 200px);
		padding-bottom: clamp(80px, 14vh, 160px);
	}
	.lead-block .eyebrow {
		margin-bottom: 18px;
	}
	.sub {
		max-width: 52ch;
		font-size: 15px;
		margin-top: 28px;
	}
	.grid {
		display: grid;
		grid-template-columns: 1.7fr 1fr;
		gap: clamp(40px, 7vw, 140px);
		margin-top: clamp(56px, 10vh, 120px);
	}
	.form {
		display: flex;
		flex-direction: column;
		gap: 32px;
	}
	.req-note {
		font-size: 12px;
		color: var(--walnut);
	}
	.two {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 32px;
	}
	.three {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 28px 24px;
		margin-top: 20px;
	}
	.about {
		border: 0;
	}
	.field {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}
	.f-label {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.18em;
		text-transform: uppercase;
	}
	.f-label i {
		font-style: normal;
		color: var(--clay);
	}
	input,
	textarea,
	select {
		font: inherit;
		font-size: 15px;
		color: var(--slate);
		background: transparent;
		border: 0;
		border-bottom: 1px solid var(--sand);
		padding: 8px 0 10px;
		border-radius: 0;
		outline: none;
		transition: border-color 0.3s;
		width: 100%;
	}
	input:focus,
	textarea:focus,
	select:focus {
		border-color: var(--slate);
	}
	textarea {
		resize: vertical;
		line-height: 1.6;
	}
	::placeholder {
		color: var(--oak);
	}
	.select {
		position: relative;
	}
	.select select {
		appearance: none;
		cursor: pointer;
		padding-right: 20px;
	}
	.select::after {
		content: '';
		position: absolute;
		right: 4px;
		top: 14px;
		width: 6px;
		height: 6px;
		border-right: 1px solid var(--walnut);
		border-bottom: 1px solid var(--walnut);
		transform: rotate(45deg);
		pointer-events: none;
	}
	.err input,
	.err textarea {
		border-color: var(--clay);
	}
	.f-err {
		font-size: 12px;
		color: var(--clay);
	}
	.hp {
		position: absolute;
		left: -9999px;
	}
	.submit {
		align-self: flex-start;
		display: inline-flex;
		align-items: center;
		gap: 14px;
		padding: 18px 28px;
		background: var(--slate);
		color: var(--wool);
		border: 0;
		cursor: pointer;
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		transition: background 0.4s var(--ease-out);
	}
	.submit:hover {
		background: var(--walnut);
	}
	.submit:hover :global(.arrow) {
		translate: 4px 0;
	}
	.submit:disabled {
		opacity: 0.6;
		cursor: progress;
	}
	.thanks {
		display: flex;
		flex-direction: column;
		gap: 16px;
		padding: 40px 0;
		border-top: 1px solid var(--hairline);
	}
	.details {
		display: flex;
		flex-direction: column;
		gap: 36px;
		font-size: 14px;
	}
	.details .meta-label {
		margin-bottom: 8px;
	}
	.muted {
		color: var(--walnut);
		font-size: 12px;
		margin-top: 6px;
	}
	.faq {
		margin-top: clamp(80px, 14vh, 160px);
		display: grid;
		grid-template-columns: 1fr 1.7fr;
		gap: clamp(32px, 6vw, 120px);
		padding-top: clamp(40px, 7vh, 80px);
		border-top: 1px solid var(--hairline);
	}
	.faq-heading {
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(28px, 3vw, 44px);
		letter-spacing: -0.02em;
		line-height: 1.1;
	}
	.faq-item {
		border-bottom: 1px solid var(--hairline);
	}
	.faq-q {
		width: 100%;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
		padding: 22px 0;
		background: none;
		border: 0;
		cursor: pointer;
		text-align: left;
		font-family: var(--font-display-f);
		font-size: 17px;
		font-weight: 300;
		color: var(--slate);
	}
	.plus {
		position: relative;
		width: 12px;
		height: 12px;
		flex: none;
	}
	.plus::before,
	.plus::after {
		content: '';
		position: absolute;
		left: 0;
		top: 50%;
		width: 100%;
		height: 1px;
		background: currentColor;
		transition: transform 0.5s var(--ease-settle);
	}
	.plus::after {
		transform: rotate(90deg);
	}
	.faq-item.open .plus::after {
		transform: rotate(0);
	}
	.faq-a {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.6s var(--ease-settle);
	}
	.faq-a > div {
		overflow: hidden;
	}
	.faq-item.open .faq-a {
		grid-template-rows: 1fr;
	}
	.faq-a p {
		padding-bottom: 24px;
		max-width: 62ch;
		font-size: 15px;
	}
	@media (max-width: 900px) {
		.grid,
		.faq {
			grid-template-columns: 1fr;
		}
		.three {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (max-width: 560px) {
		.two,
		.three {
			grid-template-columns: 1fr;
		}
	}
</style>
