<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import { img } from '#lib/img.ts';
	import { reveal, splitReveal, parallax } from '#lib/motion.ts';
	import Arrow from '#lib/components/Arrow.svelte';

	const phases = [
		{
			name: 'Getting started',
			intro: 'We get to know you, the space and what you are hoping for, then put it all down in plain language before any work begins.',
			image: '1517502884422-41eaead166d4',
			steps: [
				{
					title: 'Discovery conversation',
					text: 'We meet in the studio, on site or over a call to understand how you live or trade, what the space is like, where your budget sits and what success looks like for you.',
					part: 'Share the vision'
				},
				{
					title: 'Site survey and proposal',
					text: 'We measure and survey the space, then set out the scope, the stages, the fees and the timeline in language anyone can follow. Nothing starts until you are comfortable saying yes.',
					part: 'Read it over, ask anything'
				}
			]
		},
		{
			name: 'Design',
			intro: 'The idea takes shape on paper first and then in three dimensions, so you can see and feel the space long before it is built.',
			image: '1600607687939-ce8a6c25118c',
			steps: [
				{
					title: 'Concept design',
					text: 'Layouts, mood, materials and the thinking that holds it all together: how the space flows, how the light moves through it and how it will be used day to day.',
					part: 'Take in the big idea'
				},
				{
					title: 'Design development and costing',
					text: 'We refine every finish, fixture and detail and show them in realistic 3D views and physical samples. Because we build it ourselves, we can give you a fixed build cost at this stage, with no surprises later.',
					part: 'Touch, react, refine'
				}
			]
		},
		{
			name: 'Execution',
			intro: 'The same team that designed your space builds it. One contract, one site lead and a weekly update from start to finish.',
			image: '1497366216548-37526070297c',
			steps: [
				{
					title: 'Technical drawings and approvals',
					text: 'We prepare the construction drawings and the joinery and lighting details, and handle the building and management approvals. All the paperwork is taken care of.',
					part: 'Leave it with us'
				},
				{
					title: 'Workshop and site build',
					text: 'Joinery is made in our workshop while our site team prepares the space. Trades are scheduled, quality is checked daily, and you can walk the site with us whenever you like.',
					part: 'Watch it come to life'
				}
			]
		},
		{
			name: 'Handover',
			intro: 'The space is furnished, styled and finished down to the last detail, and then it is yours.',
			image: '1616486338812-3dadae4b4ace',
			steps: [
				{
					title: 'Furnishing, styling and snagging',
					text: 'Furniture, lighting, art and textiles are delivered and placed. We walk every room with you, fix anything that is not perfect and leave the space clean and ready to use.',
					part: 'Walk through with us'
				},
				{
					title: 'Keys and aftercare',
					text: 'You receive the keys along with a care guide for every material we used. We come back after six months to adjust and touch up anything that needs it.',
					part: 'Move in, open up'
				}
			]
		}
	];
	let n = 0;
	const numbered = phases.map((p) => ({ ...p, steps: p.steps.map((s) => ({ ...s, n: ++n })) }));
</script>

<svelte:head>
	<title>Process | {site.name}</title>
	<meta name="description" content="How {site.name} works: from the first conversation to the day you receive the keys." />
</svelte:head>

<main class="main">
	<header class="head container-x">
		<p class="eyebrow" use:reveal={{ y: 12 }}>Process</p>
		<h1 class="display" use:splitReveal><span data-line>How we work</span></h1>
		<p class="lead sub" use:reveal={{ delay: 0.2 }}>
			From the first conversation to the day the keys are in your hand. Design and build, set down plainly.
		</p>
	</header>

	{#each numbered as phase, pi (phase.name)}
		<section class="phase container-x">
			<div class="phase-side">
				<div class="sticky">
					<p class="meta-label" use:reveal={{ y: 12 }}>Phase {String(pi + 1).padStart(2, '0')}</p>
					<h2 class="phase-name" use:splitReveal><span data-line>{phase.name}</span></h2>
					<p class="phase-intro" use:reveal>{phase.intro}</p>
					<figure class="phase-media">
						<img use:parallax src={img(phase.image, 1000, 760)} alt="" loading="lazy" />
					</figure>
				</div>
			</div>
			<ol class="steps">
				{#each phase.steps as s (s.n)}
					<li class="step" use:reveal>
						<span class="step-n">{String(s.n).padStart(2, '0')}</span>
						<div>
							<h3 class="step-title">{s.title}</h3>
							<p class="step-text">{s.text}</p>
							<p class="part"><span class="meta-label">Your part</span><span>{s.part}</span></p>
						</div>
					</li>
				{/each}
			</ol>
		</section>
	{/each}

	<section class="close container-x" use:reveal>
		<p class="display small">And the keys are yours.</p>
		<a class="close-link link-line" href="/work">See the work <Arrow /></a>
	</section>
</main>

<style>
	.main {
		padding-top: clamp(128px, 18vh, 200px);
	}
	.head {
		padding-bottom: clamp(56px, 10vh, 120px);
	}
	.head .eyebrow {
		margin-bottom: 18px;
	}
	.sub {
		max-width: 30ch;
		margin-top: 28px;
	}
	.phase {
		display: grid;
		grid-template-columns: 1fr 1.25fr;
		gap: clamp(32px, 6vw, 120px);
		padding-top: clamp(48px, 9vh, 110px);
		padding-bottom: clamp(48px, 9vh, 110px);
		border-top: 1px solid var(--hairline);
	}
	.sticky {
		position: sticky;
		top: 110px;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.phase-name {
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(32px, 4vw, 56px);
		letter-spacing: -0.03em;
		line-height: 1.05;
	}
	.phase-intro {
		font-size: 15px;
		max-width: 40ch;
	}
	.phase-media {
		margin-top: 20px;
		overflow: hidden;
		aspect-ratio: 4 / 3;
		max-width: 440px;
	}
	.phase-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.steps {
		list-style: none;
	}
	.step {
		display: grid;
		grid-template-columns: 56px 1fr;
		gap: 16px;
		padding: 32px 0;
		border-bottom: 1px solid var(--hairline);
	}
	.step:first-child {
		padding-top: 0;
	}
	.step-n {
		font-family: var(--font-display-f);
		font-size: 13px;
		color: var(--walnut);
		padding-top: 6px;
	}
	.step-title {
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(22px, 2vw, 28px);
		letter-spacing: -0.01em;
		line-height: 1.2;
		margin-bottom: 12px;
	}
	.step-text {
		font-size: 15px;
		max-width: 56ch;
	}
	.part {
		margin-top: 18px;
		display: flex;
		gap: 14px;
		align-items: baseline;
		font-size: 13px;
	}
	.close {
		padding-top: clamp(80px, 14vh, 160px);
		padding-bottom: clamp(80px, 14vh, 160px);
		border-top: 1px solid var(--hairline);
		display: flex;
		flex-direction: column;
		gap: 28px;
	}
	.small {
		font-size: clamp(2.4rem, 6vw, 5.5rem);
	}
	.close-link {
		align-self: flex-start;
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		display: inline-flex;
		gap: 8px;
		align-items: center;
	}
	@media (max-width: 900px) {
		.phase {
			grid-template-columns: 1fr;
		}
		.sticky {
			position: static;
		}
	}
</style>
