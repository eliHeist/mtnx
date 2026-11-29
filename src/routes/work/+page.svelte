<script lang="ts">
	import { tick } from 'svelte';
	import { projects, type Category } from '#lib/data/projects.ts';
	import { site } from '#lib/data/site.ts';
	import { img, srcset } from '#lib/img.ts';
	import { gsap, ScrollTrigger, reveal, splitReveal, prefersReducedMotion } from '#lib/motion.ts';

	type Filter = 'All' | Category;
	let filter = $state<Filter>('All');
	let view = $state<'grid' | 'index'>('grid');
	let hovered = $state<number | null>(null);
	let list: HTMLElement | undefined = $state();
	let preview: HTMLDivElement | undefined = $state();

	const filters: { key: Filter; count: number }[] = [
		{ key: 'All', count: projects.length },
		{ key: 'Residential', count: projects.filter((p) => p.category === 'Residential').length },
		{ key: 'Commercial', count: projects.filter((p) => p.category === 'Commercial').length }
	];
	const shown = $derived(filter === 'All' ? projects : projects.filter((p) => p.category === filter));

	async function change(fn: () => void) {
		if (!list || prefersReducedMotion()) {
			fn();
			return;
		}
		await gsap.to(list, { autoAlpha: 0, y: 12, duration: 0.3, ease: 'power2.in' });
		fn();
		await tick();
		ScrollTrigger.refresh();
		gsap.fromTo(list, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.9, ease: 'expo.out' });
	}

	function movePreview(e: MouseEvent) {
		if (!preview) return;
		gsap.to(preview, { x: e.clientX, y: e.clientY, duration: 0.6, ease: 'expo.out' });
	}
</script>

<svelte:head>
	<title>Work | {site.name}</title>
	<meta name="description" content="Selected residential and commercial interiors designed and built by {site.name}." />
</svelte:head>

<main class="section container-x">
	<h1 class="visually-hidden">Work: selected residential and commercial interiors</h1>
	<header class="head">
		<p class="display" use:splitReveal><span data-line>All Work</span></p>
		<div class="views" role="group" aria-label="View">
			<button class="view-btn" class:on={view === 'grid'} onclick={() => view !== 'grid' && change(() => (view = 'grid'))}>Grid</button>
			<button class="view-btn" class:on={view === 'index'} onclick={() => view !== 'index' && change(() => (view = 'index'))}>Index</button>
		</div>
	</header>

	<div class="filters" role="group" aria-label="Filter by type" use:reveal={{ y: 16 }}>
		{#each filters as f (f.key)}
			<button class="filter" class:on={filter === f.key} onclick={() => filter !== f.key && change(() => (filter = f.key))}>
				{f.key}<span class="count">{f.count}</span>
			</button>
		{/each}
	</div>
	<p class="visually-hidden" aria-live="polite">Showing {shown.length} projects.</p>

	<div bind:this={list}>
		{#if view === 'grid'}
			<div class="grid" use:reveal={{ children: true, y: 60, stagger: 0.1 }}>
				{#each shown as p, i (p.slug)}
					<a class="card" class:wide={i % 3 === 0} href="/work/{p.slug}" data-card>
						<div class="media">
							<img
								src={img(p.hero, 1400)}
								srcset={srcset(p.hero, [640, 1024, 1600, 2200])}
								sizes={i % 3 === 0 ? '(max-width: 800px) 100vw, 84vw' : '(max-width: 800px) 100vw, 42vw'}
								alt="{p.title}, {p.subtitle.toLowerCase()}; {p.category.toLowerCase()} interior in {p.location} by {site.name}"
								loading={i < 2 ? 'eager' : 'lazy'}
							/>
						</div>
						<div class="info">
							<span class="title">{p.title}</span>
							<span class="meta">
								<span class="tag">{p.category}</span><span class="dot">·</span><span class="tag">{p.year}</span>
								<span class="loc">{p.location}</span>
							</span>
						</div>
					</a>
				{/each}
			</div>
		{:else}
			<!-- svelte-ignore a11y_no_static_element_interactions -->
			<div class="index" onmousemove={movePreview} onmouseleave={() => (hovered = null)}>
				<div class="row row-head" aria-hidden="true">
					<span>Project</span><span>Location</span><span>Type</span><span>Year</span>
				</div>
				{#each shown as p, i (p.slug)}
					<a class="row" href="/work/{p.slug}" data-card onmouseenter={() => (hovered = i)} class:dim={hovered !== null && hovered !== i}>
						<span class="row-title">{p.title}</span>
						<span>{p.location}</span>
						<span class="tag">{p.category}</span>
						<span>{p.year}</span>
					</a>
				{/each}
				<div class="preview" class:on={hovered !== null} bind:this={preview} aria-hidden="true">
					{#each shown as p, i (p.slug)}
						<img class:on={hovered === i} src={img(p.hero, 640, 440)} alt="" loading="lazy" />
					{/each}
				</div>
			</div>
		{/if}
	</div>
</main>

<style>
	.section {
		padding-top: clamp(128px, 18vh, 200px);
		padding-bottom: clamp(64px, 10vh, 120px);
	}
	.head {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 24px;
	}
	.views {
		display: flex;
		gap: 20px;
		padding-bottom: 14px;
	}
	.view-btn,
	.filter {
		background: none;
		border: 0;
		cursor: pointer;
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--oak);
		transition: color 0.4s var(--ease-out);
		padding: 4px 0;
	}
	.view-btn.on,
	.filter.on,
	.view-btn:hover,
	.filter:hover {
		color: var(--slate);
	}
	.view-btn.on {
		background-image: linear-gradient(currentColor, currentColor);
		background-size: 100% 1px;
		background-repeat: no-repeat;
		background-position: 0 100%;
	}
	.filters {
		display: flex;
		gap: 32px;
		margin: 28px 0 48px;
		padding-top: 20px;
		border-top: 1px solid var(--hairline);
	}
	.count {
		margin-left: 5px;
		font-weight: 300;
		letter-spacing: 0.04em;
		color: var(--walnut);
	}
	.grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(48px, 7vw, 96px) clamp(20px, 3vw, 48px);
	}
	.card {
		display: flex;
		flex-direction: column;
		color: inherit;
		text-decoration: none;
		min-width: 0;
	}
	.card.wide {
		grid-column: 1 / -1;
	}
	.media {
		overflow: hidden;
		aspect-ratio: 4 / 3;
		background: var(--linen);
	}
	.card.wide .media {
		aspect-ratio: 16 / 8;
	}
	.media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1.4s var(--ease-out), filter 0.6s;
	}
	.card:hover .media img {
		transform: scale(1.04);
	}
	.info {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 16px;
		padding-top: 14px;
	}
	.title {
		font-family: var(--font-display-f);
		font-size: 13px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.meta {
		display: flex;
		align-items: baseline;
		gap: 6px;
		flex-wrap: wrap;
		justify-content: flex-end;
	}
	.tag {
		font-size: 10px;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}
	.dot {
		color: var(--walnut);
	}
	.loc {
		margin-left: 14px;
		font-size: 12px;
		letter-spacing: 0.04em;
	}

	.index {
		position: relative;
	}
	.row {
		display: grid;
		grid-template-columns: 2fr 1.4fr 1fr 80px;
		align-items: baseline;
		gap: 16px;
		padding: 22px 0;
		border-bottom: 1px solid var(--hairline);
		color: inherit;
		text-decoration: none;
		font-size: 13px;
		transition: opacity 0.4s var(--ease-out), padding 0.6s var(--ease-out);
	}
	.row:not(.row-head):hover {
		padding-left: 12px;
	}
	.row.dim {
		opacity: 0.35;
	}
	.row-head {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.2em;
		text-transform: uppercase;
		color: var(--walnut);
		padding-top: 0;
	}
	.row-title {
		font-family: var(--font-display-f);
		font-size: clamp(20px, 2.2vw, 30px);
		letter-spacing: -0.01em;
	}
	.preview {
		position: fixed;
		top: 0;
		left: 0;
		width: 320px;
		height: 220px;
		margin: -110px 0 0 32px;
		pointer-events: none;
		overflow: hidden;
		opacity: 0;
		scale: 0.9;
		transition: opacity 0.4s var(--ease-out), scale 0.5s var(--ease-out);
		z-index: 5;
	}
	.preview.on {
		opacity: 1;
		scale: 1.1;
	}
	.preview img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
		transition: opacity 0.3s;
	}
	.preview img.on {
		opacity: 1;
	}
	@media (max-width: 800px) {
		.grid {
			grid-template-columns: 1fr;
		}
		.card.wide .media {
			aspect-ratio: 4 / 3;
		}
		.info {
			flex-direction: column;
			gap: 6px;
		}
		.meta {
			justify-content: flex-start;
		}
		.loc {
			margin-left: 8px;
		}
		.row {
			grid-template-columns: 1fr auto;
		}
		.row > :nth-child(2),
		.row > :nth-child(3) {
			display: none;
		}
		.preview {
			display: none;
		}
	}
</style>
