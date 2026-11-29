<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import { img } from '#lib/img.ts';
	import { reveal, splitReveal, parallax } from '#lib/motion.ts';
	import Arrow from '#lib/components/Arrow.svelte';

	const team = [
		{
			name: 'Adrian Vale',
			role: ['Founder', 'Creative Director'],
			bio: [
				'Adrian founded motionX in 2016 after a decade spent between architecture practices and fit-out contractors, watching good designs get diluted on the way to site. He set up the studio to close that gap, with one team responsible for both the drawing and the build.',
				'He leads the design direction on every project and still visits each site weekly. His conviction is simple: a space is only as good as the way it is made.'
			]
		},
		{
			name: 'Mira Okafor',
			role: ['Managing Director', 'Client Relations'],
			bio: [
				'Mira runs the studio day to day and is usually the first person a client meets. She shapes each brief, the budget and the programme, and makes sure every promise in the proposal is kept on site.',
				'Before motionX she managed hospitality developments, which is where she learned to deliver beautiful spaces on fixed opening dates.'
			]
		},
		{
			name: 'Jonah Reyes',
			role: ['Head of', 'Build & Delivery'],
			bio: [
				'Jonah leads our site teams and trade partners. Programmes, sequencing, quality and safety are all his, from the strip-out to the snag list.',
				'He trained as a carpenter, and it shows: no detail leaves the drawing board until he knows exactly how it will be built.'
			]
		},
		{
			name: 'Leila Haddad',
			role: ['Senior', 'Interior Designer'],
			bio: [
				'Leila leads our residential work, from early space planning through material selection to the final styling. She is known for calm palettes and for rooms that work as well as they look.'
			]
		},
		{
			name: 'Tomas Lind',
			role: ['Head of', 'Workshop'],
			bio: [
				'Tomas runs the motionX joinery workshop, where our kitchens, wardrobes, panelling and furniture are made. He prototypes the difficult details at full scale before they ever reach site.'
			]
		},
		{
			name: 'Sana Iqbal',
			role: ['Commercial', 'Interior Designer'],
			bio: [
				'Sana leads our workplace, retail and hospitality projects. She brings brand, operations and planning together into interiors that perform commercially.'
			]
		},
		{
			name: 'Elias Moreau',
			role: ['Lighting &', 'Technical Design'],
			bio: [
				'Elias coordinates lighting, services and technical detailing. He turns design intent into drawings that contractors, engineers and authorities can rely on.'
			]
		},
		{
			name: 'Nora Bennett',
			role: ['Procurement', '& FF&E'],
			bio: [
				'Nora sources, orders and tracks every finish, fixture and piece of furniture. She keeps the project on budget and makes sure what arrives on site is exactly what was specified.'
			]
		}
	];
	let selected = $state(0);
	const facts = [
		{ k: 'Established', v: site.established },
		{ k: 'Studio', v: `${site.location}, ${site.visits.toLowerCase()}` },
		{ k: 'Discipline', v: 'Interior Design, Build, Joinery & Furniture' }
	];
</script>

<svelte:head>
	<title>Studio | {site.name}</title>
	<meta name="description" content="Inside {site.name}: an interior design studio that builds what it draws." />
</svelte:head>

<main class="main">
	<header class="lead-block container-x">
		<p class="eyebrow" use:reveal={{ y: 12 }}>The Studio</p>
		<h1 class="display" use:splitReveal>
			<span data-line>Inside</span>
			<span data-line>the Studio</span>
		</h1>
	</header>

	<section class="intro container-x">
		<figure class="intro-media">
			<img use:parallax src={img('1497366811353-6870744d04b2', 1600)} alt="The {site.name} studio" loading="lazy" />
		</figure>
		<div class="intro-copy">
			<div class="block" use:reveal>
				<p class="lead">Designed with intent. Built with care.</p>
				<p>
					{site.name} is an interior design studio that builds what it draws. We design homes, workplaces, restaurants,
					hotels and shops, and then our own team brings them to life on site. Design and delivery stay under one roof,
					so the idea you fall in love with on paper is the one you walk into on handover day.
				</p>
				<p class="motto">Concept, Craft, Completion.</p>
			</div>
			<div class="block" use:reveal>
				<p>
					We believe that interiors are felt before they are seen: in the weight of a door, the warmth of timber under
					the hand, and the way light settles across a room at the end of the day. Getting those moments right takes
					more than drawings. It takes a workshop, a site team and designers who stay with the project until the
					very last detail is in place.
				</p>
				<p class="motto">One team. One standard. From first sketch to final fitting.</p>
			</div>
			<dl class="facts" use:reveal={{ children: true, y: 16 }}>
				{#each facts as f (f.k)}
					<div><dt class="meta-label">{f.k}</dt><dd class="meta-value">{f.v}</dd></div>
				{/each}
			</dl>
		</div>
	</section>

	<section class="team container-x">
		<h2 class="eyebrow" use:reveal={{ y: 12 }}>The Team</h2>
		<p class="team-intro lead" use:reveal>
			<strong>{site.wordmark}</strong> is a multidisciplinary team of designers, makers and project specialists. We
			share one belief: thoughtful design, carefully built, makes everyday life better.
		</p>

		<div class="team-grid">
			<div class="bio" aria-live="polite">
				{#key selected}
					<div class="bio-inner">
						<p class="bio-name">{team[selected].name}</p>
						<p class="meta-label">{team[selected].role.join(' ')}</p>
						{#each team[selected].bio as para, i (i)}
							<p class="bio-p">{para}</p>
						{/each}
					</div>
				{/key}
			</div>
			<div class="people" use:reveal={{ children: true, y: 20, stagger: 0.05 }}>
				{#each team as m, i (m.name)}
					<button class="person" class:on={i === selected} onclick={() => (selected = i)} aria-pressed={i === selected}>
						<span class="p-idx">{String(i + 1).padStart(2, '0')}</span>
						<span class="p-name">{m.name}</span>
						<span class="p-role">{m.role[0]}<br />{m.role[1]}</span>
					</button>
				{/each}
			</div>
		</div>
	</section>

	<section class="workshop">
		<div class="workshop-media">
			<img use:parallax={16} src={img('1600585152220-90363fe7e115', 2200)} alt="Custom oak joinery made in the {site.name} workshop" loading="lazy" />
		</div>
		<div class="workshop-copy container-x" use:reveal>
			<span class="eyebrow light">The Workshop</span>
			<p class="lead">
				Kitchens, wardrobes, panelling and furniture are made by our own joiners, then installed by the people who made them.
			</p>
		</div>
	</section>

	<section class="closing container-x" use:reveal>
		<p class="lead">An interior design and build studio for residential and commercial spaces.</p>
		<a class="close-link link-line" href="/work">See the work <Arrow /></a>
	</section>
</main>

<style>
	.main {
		padding-top: clamp(128px, 18vh, 200px);
	}
	.lead-block .eyebrow {
		margin-bottom: 18px;
	}
	.intro {
		display: grid;
		grid-template-columns: 1fr 1.15fr;
		gap: clamp(32px, 6vw, 120px);
		padding-top: clamp(56px, 10vh, 120px);
		padding-bottom: clamp(64px, 12vh, 140px);
	}
	.intro-media {
		overflow: hidden;
		aspect-ratio: 4 / 5;
		align-self: start;
		position: sticky;
		top: 110px;
	}
	.intro-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.intro-copy {
		display: flex;
		flex-direction: column;
		gap: 56px;
		font-size: 15px;
	}
	.block {
		display: flex;
		flex-direction: column;
		gap: 20px;
		max-width: 60ch;
	}
	.motto {
		font-family: var(--font-display-f);
		font-size: 13px;
		letter-spacing: 0.08em;
		text-transform: uppercase;
		color: var(--walnut);
	}
	.facts {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 24px;
		padding-top: 28px;
		border-top: 1px solid var(--hairline);
	}
	.facts > div {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.team {
		padding-bottom: clamp(80px, 14vh, 160px);
		border-top: 1px solid var(--hairline);
		padding-top: clamp(56px, 10vh, 120px);
	}
	.team-intro {
		max-width: 34ch;
		margin: 20px 0 clamp(48px, 8vh, 96px);
	}
	.team-intro strong {
		font-weight: 400;
		letter-spacing: 0.14em;
		font-size: 0.8em;
	}
	.team-grid {
		display: grid;
		grid-template-columns: 1fr 1.2fr;
		gap: clamp(32px, 6vw, 120px);
	}
	.bio {
		min-height: 340px;
	}
	.bio-inner {
		display: flex;
		flex-direction: column;
		gap: 14px;
		max-width: 52ch;
		animation: rise 0.9s var(--ease-out);
		position: sticky;
		top: 120px;
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
	}
	.bio-name {
		font-family: var(--font-display-f);
		font-size: clamp(28px, 3vw, 40px);
		font-weight: 300;
		letter-spacing: -0.02em;
		line-height: 1.1;
	}
	.bio-p {
		font-size: 14px;
	}
	.people {
		display: grid;
		grid-template-columns: 1fr 1fr;
		border-top: 1px solid var(--hairline);
	}
	.person {
		display: grid;
		grid-template-columns: 28px 1fr;
		grid-template-rows: auto auto;
		gap: 2px 8px;
		text-align: left;
		padding: 20px 12px 20px 0;
		border: 0;
		border-bottom: 1px solid var(--hairline);
		background: none;
		cursor: pointer;
		color: var(--slate);
		opacity: 0.5;
		transition: opacity 0.4s var(--ease-out);
	}
	.person:hover,
	.person.on {
		opacity: 1;
	}
	.p-idx {
		grid-row: 1 / 3;
		font-size: 10px;
		color: var(--walnut);
		padding-top: 4px;
	}
	.p-name {
		font-family: var(--font-display-f);
		font-size: 17px;
	}
	.person.on .p-name {
		text-decoration: underline;
		text-underline-offset: 5px;
		text-decoration-thickness: 1px;
	}
	.p-role {
		font-size: 10px;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--walnut);
		line-height: 1.5;
	}
	.workshop {
		position: relative;
		height: 90svh;
		min-height: 520px;
		overflow: hidden;
		color: var(--wool);
		background: var(--slate);
	}
	.workshop-media {
		position: absolute;
		inset: 0;
		overflow: hidden;
	}
	.workshop-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.workshop::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(var(--scrim), 0.8), rgba(var(--scrim), 0) 60%);
	}
	.workshop-copy {
		position: absolute;
		left: 0;
		right: 0;
		bottom: clamp(40px, 8vh, 88px);
		z-index: 1;
		display: flex;
		flex-direction: column;
		gap: 14px;
	}
	.workshop-copy .lead {
		max-width: 30ch;
	}
	.light {
		color: var(--sand);
	}
	.closing {
		padding-top: clamp(80px, 14vh, 160px);
		padding-bottom: clamp(80px, 14vh, 160px);
		display: flex;
		flex-direction: column;
		gap: 24px;
		align-items: flex-start;
	}
	.closing .lead {
		max-width: 26ch;
	}
	.close-link {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		display: inline-flex;
		gap: 8px;
		align-items: center;
	}
	@media (max-width: 900px) {
		.intro,
		.team-grid {
			grid-template-columns: 1fr;
		}
		.intro-media {
			position: static;
			aspect-ratio: 4 / 3;
		}
		.facts {
			grid-template-columns: 1fr;
		}
		.bio {
			min-height: 0;
		}
		.bio-inner {
			position: static;
		}
	}
</style>
