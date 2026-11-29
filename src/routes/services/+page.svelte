<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import { img } from '#lib/img.ts';
	import { reveal, splitReveal } from '#lib/motion.ts';

	const services = [
		{
			name: 'Interior Design',
			text: 'Space planning, concept, materials, lighting and detailed design for homes and commercial spaces. Every room is planned around how it will be used, then refined until each proportion and finish feels right.',
			points: ['Space planning & layouts', 'Concept & mood development', 'Material & finish palettes', 'Lighting design', '3D visualisation'],
			image: '1600210491892-03d54c0aaf87'
		},
		{
			name: 'Build & Execution',
			text: 'We build what we design. Our site team manages the trades, the programme and the quality from strip-out to handover, so you have one contract and one point of contact.',
			points: ['Turnkey fit-out', 'Renovation & remodelling', 'Site management', 'Permits & approvals', 'Snagging & handover'],
			image: '1497366216548-37526070297c'
		},
		{
			name: 'Joinery & Furniture',
			text: 'Kitchens, wardrobes, panelling, reception desks and loose furniture, designed for a specific space and made in our own workshop to last for decades.',
			points: ['Custom kitchens', 'Built-in storage', 'Wall panelling', 'Bespoke furniture', 'Retail & display systems'],
			image: '1600585152220-90363fe7e115'
		},
		{
			name: 'Furnishing & Styling',
			text: 'The final layer: furniture, textiles, art and objects, sourced, delivered and placed so the space is ready to live or trade in from day one.',
			points: ['FF&E specification', 'Procurement & logistics', 'Art & object curation', 'Installation & styling'],
			image: '1616486338812-3dadae4b4ace'
		}
	];
	const sectors = [
		{ k: 'Residential', v: 'Houses, apartments, penthouses, villas' },
		{ k: 'Commercial', v: 'Offices, retail, restaurants, hotels' }
	];
</script>

<svelte:head>
	<title>Services | {site.name}</title>
	<meta name="description" content="Interior design, build, joinery and furnishing: {site.name} services for residential and commercial spaces." />
</svelte:head>

<main class="main container-x">
	<header class="title-block">
		<p class="eyebrow" use:reveal={{ y: 12 }}>Services</p>
		<h1 class="display" use:splitReveal><span data-line>Disciplines</span></h1>
		<dl class="facts" use:reveal={{ children: true, y: 16 }}>
			<div><dt class="meta-label">Count</dt><dd class="meta-value">{String(services.length).padStart(2, '0')}</dd></div>
			<div><dt class="meta-label">Scope</dt><dd class="meta-value">Design, Build, Joinery, Furnishing</dd></div>
			{#each sectors as s (s.k)}
				<div><dt class="meta-label">{s.k}</dt><dd class="meta-value">{s.v}</dd></div>
			{/each}
		</dl>
	</header>

	<p class="intro lead" use:reveal>Interior design and build, under one practice. One team, from the first sketch to the final fitting.</p>

	{#each services as s, i (s.name)}
		<section class="row" class:last={i === services.length - 1}>
			<div class="rail" use:reveal={{ y: 20 }}>
				<span class="idx">{String(i + 1).padStart(2, '0')}</span>
				<h2 class="rail-label">{s.name}</h2>
			</div>
			<div class="body" use:reveal>
				<p class="text">{s.text}</p>
				<ul class="points">
					{#each s.points as pt (pt)}<li>{pt}</li>{/each}
				</ul>
			</div>
			<figure class="thumb" use:reveal={{ delay: 0.1 }}>
				<img src={img(s.image, 800, 600)} alt="" loading="lazy" />
			</figure>
		</section>
	{/each}
</main>

<style>
	.main {
		padding-top: clamp(128px, 18vh, 200px);
		padding-bottom: clamp(80px, 14vh, 160px);
	}
	.title-block .eyebrow {
		margin-bottom: 18px;
	}
	.facts {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 24px;
		margin-top: 40px;
		padding-top: 24px;
		border-top: 1px solid var(--hairline);
	}
	.facts > div {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.intro {
		max-width: 28ch;
		margin: clamp(64px, 12vh, 140px) 0 clamp(48px, 8vh, 96px);
	}
	.row {
		display: grid;
		grid-template-columns: 1fr 1.4fr 0.9fr;
		gap: clamp(24px, 4vw, 72px);
		padding: clamp(32px, 6vh, 64px) 0;
		border-top: 1px solid var(--hairline);
	}
	.row.last {
		border-bottom: 1px solid var(--hairline);
	}
	.rail {
		display: flex;
		gap: 20px;
		align-items: baseline;
	}
	.idx {
		font-size: 10px;
		color: var(--walnut);
		letter-spacing: 0.1em;
	}
	.rail-label {
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(24px, 2.6vw, 36px);
		letter-spacing: -0.02em;
		line-height: 1.1;
	}
	.body {
		display: flex;
		flex-direction: column;
		gap: 20px;
	}
	.text {
		font-size: 15px;
		max-width: 52ch;
	}
	.points {
		list-style: none;
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 6px 24px;
		font-size: 12px;
		letter-spacing: 0.04em;
	}
	.points li::before {
		content: '— ';
		color: var(--oak);
	}
	.thumb {
		overflow: hidden;
		aspect-ratio: 4 / 3;
		background: var(--linen);
	}
	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1.2s var(--ease-out);
	}
	.row:hover .thumb img {
		transform: scale(1.05);
	}
	@media (max-width: 900px) {
		.row {
			grid-template-columns: 1fr;
		}
		.facts {
			grid-template-columns: 1fr 1fr;
		}
	}
</style>
