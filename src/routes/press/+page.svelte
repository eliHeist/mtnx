<script lang="ts">
	import { site } from '#lib/data/site.ts';
	import { reveal, splitReveal } from '#lib/motion.ts';

	const rows = [
		{
			label: 'Enquiries',
			body: 'For press and publication enquiries, including interviews and commentary on interior design and delivery, write to'
		},
		{
			label: 'Images',
			body: 'High-resolution photography of completed projects is available on request for editorial use, credited to the studio and photographer. Ask at'
		},
		{
			label: 'Site visits',
			body: 'Where our clients agree, we are happy to arrange visits to completed homes and commercial spaces for editors and writers. Arrange a visit at'
		}
	];
</script>

<svelte:head>
	<title>Press | {site.name}</title>
	<meta name="description" content="Press and publication enquiries for {site.name}." />
</svelte:head>

<main class="main container-x">
	<header class="title-block">
		<p class="eyebrow" use:reveal={{ y: 12 }}>Press</p>
		<h1 class="display" use:splitReveal><span data-line>Enquiries</span></h1>
	</header>
	<p class="intro lead" use:reveal>We are glad to talk with editors and writers about the studio, its work and how it is made.</p>

	{#each rows as r, i (r.label)}
		<section class="row" class:last={i === rows.length - 1} use:reveal>
			<span class="idx">{String(i + 1).padStart(2, '0')}</span>
			<h2 class="rail-label">{r.label}</h2>
			<p class="note">{r.body} <a class="link-line strong" href="mailto:{site.email}">{site.email}</a>.</p>
		</section>
	{/each}
</main>

<style>
	.main {
		padding-top: clamp(128px, 18vh, 200px);
		padding-bottom: clamp(80px, 14vh, 160px);
		min-height: 80vh;
	}
	.title-block .eyebrow {
		margin-bottom: 18px;
	}
	.intro {
		max-width: 30ch;
		margin: clamp(56px, 10vh, 120px) 0 clamp(40px, 7vh, 80px);
	}
	.row {
		display: grid;
		grid-template-columns: 60px 1fr 1.6fr;
		gap: 24px;
		align-items: baseline;
		padding: 32px 0;
		border-top: 1px solid var(--hairline);
	}
	.row.last {
		border-bottom: 1px solid var(--hairline);
	}
	.idx {
		font-size: 10px;
		color: var(--walnut);
	}
	.rail-label {
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(22px, 2.2vw, 30px);
		letter-spacing: -0.01em;
	}
	.note {
		font-size: 15px;
		max-width: 56ch;
	}
	.strong {
		font-weight: 400;
	}
	@media (max-width: 800px) {
		.row {
			grid-template-columns: 40px 1fr;
		}
		.note {
			grid-column: 2;
		}
	}
</style>
