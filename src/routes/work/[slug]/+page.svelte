<script lang="ts">
	import { tick } from 'svelte';
	import { site } from '#lib/data/site.ts';
	import { img, srcset } from '#lib/img.ts';
	import { gsap, reveal, splitReveal, parallax } from '#lib/motion.ts';
	import Arrow from '#lib/components/Arrow.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
	const p = $derived(data.project);
	const gallery = $derived([p.hero, ...p.images, ...p.portraits]);

	let slide = $state(0);
	let galleryIdx = $state(0);
	let stage: HTMLDivElement | undefined = $state();

	// reset sliders when moving between projects
	$effect(() => {
		p.slug;
		slide = 0;
		galleryIdx = 0;
	});

	async function show(i: number) {
		const next = (i + gallery.length) % gallery.length;
		if (next === galleryIdx) return;
		galleryIdx = next;
		await tick();
		if (stage)
			gsap.fromTo(stage.querySelector('.on'), { clipPath: 'inset(0 0 0 100%)' }, { clipPath: 'inset(0 0 0 0%)', duration: 1.1, ease: 'power4.inOut' });
	}

	const facts = $derived([
		{ k: 'Year', v: String(p.year) },
		{ k: 'Area', v: p.area },
		{ k: 'Location', v: p.location },
		{ k: 'Status', v: p.status }
	]);
</script>

<svelte:head>
	<title>{p.title} | {site.name}</title>
	<meta name="description" content="{p.title}: {p.subtitle}. {p.category} interior in {p.location}, designed and built by {site.name}." />
	<meta property="og:image" content={img(p.hero, 1200, 630)} />
</svelte:head>

{#key p.slug}
	<main class="detail">
		<section class="hero">
			<div class="hero-media">
				<img
					use:parallax={10}
					src={img(p.hero, 2000)}
					srcset={srcset(p.hero, [1024, 1600, 2400, 3000])}
					sizes="100vw"
					alt="{p.title}, {p.subtitle.toLowerCase()}; {p.category.toLowerCase()} interior in {p.location} by {site.name}"
					fetchpriority="high"
				/>
			</div>
			<div class="hero-scrim"></div>
			<div class="hero-text container-x">
				<nav class="crumbs" aria-label="Breadcrumb" use:reveal={{ y: 12 }}>
					<a class="link-line" href="/work">Work</a> / <span>{p.category}</span>
				</nav>
				<h1 class="display" use:splitReveal={{ delay: 0.2 }}><span data-line>{p.title}</span></h1>
				<p class="hero-sub" use:reveal={{ delay: 0.35 }}>{p.subtitle}</p>
			</div>
		</section>

		<section class="facts container-x" use:reveal={{ children: true, y: 20 }}>
			{#each facts as f (f.k)}
				<div><span class="meta-label">{f.k}</span><span class="meta-value">{f.v}</span></div>
			{/each}
		</section>

		<section class="overview container-x">
			<aside class="side" use:reveal>
				<span class="meta-label">Timeline</span>
				<span class="meta-value">{p.timeline}</span>
				<span class="meta-label gap">Scope</span>
				<span class="meta-value">{p.scope}</span>
				<span class="meta-label gap">Delivered by</span>
				<span class="meta-value">{site.name} design & build team</span>
			</aside>
			<div class="copy">
				<p class="lead" use:reveal>{p.overview[0]}</p>
				{#each p.overview.slice(1) as para, i (i)}
					<p class="para" use:reveal>{para}</p>
				{/each}
			</div>
		</section>

		<section class="stack container-x">
			<figure class="frame big">
				<img use:parallax src={img(p.images[0], 1800)} srcset={srcset(p.images[0])} sizes="(max-width: 800px) 100vw, 84vw" alt="{p.title}, view 2" loading="lazy" />
			</figure>
			<div class="pair">
				{#each p.images.slice(1, 3) as id, i (id)}
					<figure class="frame" class:offset={i === 1}>
						<img use:parallax src={img(id, 1200)} srcset={srcset(id, [640, 1024, 1600])} sizes="(max-width: 800px) 100vw, 42vw" alt="{p.title}, view {i + 3}" loading="lazy" />
					</figure>
				{/each}
			</div>
		</section>

		{#if p.portraits.length}
			<section class="portraits" aria-roledescription="carousel" aria-label="{p.title} details">
				<div class="portraits-head container-x">
					<span class="eyebrow">Details</span>
					<div class="arrows">
						<button onclick={() => (slide = Math.max(0, slide - 1))} disabled={slide === 0} aria-label="Previous image">‹</button>
						<span class="meta-value">{String(slide + 1).padStart(2, '0')} / {String(p.portraits.length).padStart(2, '0')}</span>
						<button onclick={() => (slide = Math.min(p.portraits.length - 1, slide + 1))} disabled={slide === p.portraits.length - 1} aria-label="Next image">›</button>
					</div>
				</div>
				<div class="portrait-track" style="--i: {slide}">
					{#each p.portraits as id, i (id)}
						<figure class="portrait" class:on={i === slide}>
							<img src={img(id, 900, 1200)} alt="{p.title}, detail {i + 1}" loading="lazy" />
						</figure>
					{/each}
				</div>
			</section>
		{/if}

		<section class="gallery container-x" use:reveal>
			<div class="stage" bind:this={stage}>
				{#each gallery as id, i (id + i)}
					<img class:on={i === galleryIdx} src={img(id, 2000)} alt="{p.title}, image {i + 1} of {gallery.length}" loading="lazy" />
				{/each}
				<button class="nav-btn prev" onclick={() => show(galleryIdx - 1)} aria-label="Previous image"><Arrow dir="left" size="14px" /></button>
				<button class="nav-btn next" onclick={() => show(galleryIdx + 1)} aria-label="Next image"><Arrow size="14px" /></button>
			</div>
			<div class="thumbs" data-lenis-prevent>
				{#each gallery as id, i (id + i)}
					<button class="thumb" class:on={i === galleryIdx} onclick={() => show(i)} aria-label="Show image {i + 1}">
						<img src={img(id, 240, 160, 60)} alt="" loading="lazy" />
					</button>
				{/each}
			</div>
			<p class="g-count">Image {galleryIdx + 1} of {gallery.length}</p>
		</section>

		<nav class="next container-x" aria-label="Project navigation">
			<a class="all link-line" href="/work"><Arrow dir="left" /> All work</a>
			<a class="next-link" href="/work/{data.next.slug}">
				<span class="eyebrow">Next project</span>
				<span class="next-title">{data.next.title} <Arrow size="0.5em" /></span>
				<span class="next-media"><img src={img(data.next.hero, 900, 560)} alt="" loading="lazy" /></span>
			</a>
		</nav>
	</main>
{/key}

<style>
	.hero {
		position: relative;
		height: 100svh;
		min-height: 560px;
		overflow: hidden;
		color: var(--wool);
		background: var(--slate);
	}
	.hero-media {
		position: absolute;
		inset: 0;
		overflow: hidden;
	}
	.hero-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.hero-scrim {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(var(--scrim), 0.85), rgba(var(--scrim), 0.2) 50%, rgba(var(--scrim), 0.35));
	}
	.hero-text {
		position: absolute;
		left: 0;
		right: 0;
		bottom: clamp(48px, 9vh, 96px);
	}
	.crumbs {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		margin-bottom: 18px;
		opacity: 0.85;
	}
	.hero-sub {
		margin-top: 18px;
		font-family: var(--font-display-f);
		font-size: clamp(1.1rem, 1.6vw, 1.5rem);
		font-weight: 300;
		opacity: 0.9;
	}
	.facts {
		display: grid;
		grid-template-columns: repeat(4, 1fr);
		gap: 24px;
		padding-top: 36px;
		padding-bottom: 36px;
		border-bottom: 1px solid var(--hairline);
	}
	.facts > div,
	.side {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}
	.overview {
		display: grid;
		grid-template-columns: 1fr 2fr;
		gap: clamp(32px, 6vw, 120px);
		padding-top: clamp(64px, 12vh, 140px);
		padding-bottom: clamp(64px, 12vh, 140px);
	}
	.side {
		position: sticky;
		top: 120px;
		align-self: start;
	}
	.gap {
		margin-top: 18px;
	}
	.copy {
		max-width: 760px;
		display: flex;
		flex-direction: column;
		gap: 28px;
	}
	.para {
		font-size: 15px;
		max-width: 62ch;
	}
	.stack {
		display: flex;
		flex-direction: column;
		gap: clamp(24px, 4vw, 56px);
	}
	.frame {
		overflow: hidden;
		background: var(--linen);
		aspect-ratio: 4 / 5;
	}
	.frame.big {
		aspect-ratio: 16 / 9;
	}
	.frame img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.pair {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: clamp(20px, 3vw, 48px);
		align-items: start;
	}
	.pair .offset {
		margin-top: clamp(40px, 12vw, 180px);
	}
	.portraits {
		padding: clamp(80px, 14vh, 160px) 0 0;
		overflow: hidden;
	}
	.portraits-head {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 28px;
	}
	.arrows {
		display: flex;
		align-items: center;
		gap: 18px;
	}
	.arrows button {
		background: none;
		border: 1px solid var(--sand);
		width: 40px;
		height: 40px;
		border-radius: 50%;
		cursor: pointer;
		font-size: 18px;
		color: var(--slate);
		transition: background 0.3s, color 0.3s, opacity 0.3s;
	}
	.arrows button:hover:not(:disabled) {
		background: var(--slate);
		color: var(--wool);
	}
	.arrows button:disabled {
		opacity: 0.3;
		cursor: default;
	}
	.portrait-track {
		--w: clamp(260px, 30vw, 460px);
		--g: clamp(16px, 2vw, 32px);
		display: flex;
		gap: var(--g);
		padding-left: var(--pad-x);
		transform: translateX(calc(var(--i) * (var(--w) + var(--g)) * -1));
		transition: transform 1.1s var(--ease-out);
	}
	.portrait {
		flex: none;
		width: var(--w);
		aspect-ratio: 3 / 4;
		overflow: hidden;
		opacity: 0.45;
		transition: opacity 0.8s var(--ease-out);
	}
	.portrait.on {
		opacity: 1;
	}
	.portrait img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.gallery {
		padding-top: clamp(80px, 14vh, 160px);
	}
	.stage {
		position: relative;
		aspect-ratio: 16 / 9;
		overflow: hidden;
		background: var(--linen);
	}
	.stage img {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		visibility: hidden;
	}
	.stage img.on {
		visibility: visible;
		z-index: 1;
	}
	.nav-btn {
		position: absolute;
		top: 50%;
		z-index: 2;
		width: 48px;
		height: 48px;
		margin-top: -24px;
		border-radius: 50%;
		border: 0;
		background: #f6f2ebd9;
		color: var(--slate);
		cursor: pointer;
		display: grid;
		place-items: center;
		opacity: 0;
		transition: opacity 0.4s;
	}
	.stage:hover .nav-btn,
	.nav-btn:focus-visible {
		opacity: 1;
	}
	.prev {
		left: 20px;
	}
	.nav-btn.next {
		right: 20px;
	}
	.thumbs {
		display: flex;
		gap: 8px;
		margin-top: 12px;
		overflow-x: auto;
		scrollbar-width: none;
	}
	.thumb {
		flex: none;
		width: 96px;
		aspect-ratio: 3 / 2;
		padding: 0;
		border: 0;
		cursor: pointer;
		overflow: hidden;
		opacity: 0.45;
		transition: opacity 0.3s;
		background: var(--linen);
	}
	.thumb.on,
	.thumb:hover {
		opacity: 1;
	}
	.thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.g-count {
		margin-top: 12px;
		font-size: 10px;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--walnut);
	}
	.next {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		gap: 32px;
		padding-top: clamp(80px, 14vh, 160px);
		padding-bottom: clamp(64px, 10vh, 120px);
	}
	.all {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		display: inline-flex;
		gap: 8px;
		align-items: center;
	}
	.next-link {
		display: grid;
		gap: 10px;
		justify-items: end;
		text-align: right;
		color: inherit;
		text-decoration: none;
	}
	.next-title {
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(2rem, 4.6vw, 4.2rem);
		letter-spacing: -0.03em;
		line-height: 1.05;
		display: inline-flex;
		align-items: center;
		gap: 0.3em;
	}
	.next-link:hover :global(.arrow) {
		translate: 0.2em 0;
	}
	.next-media {
		width: min(360px, 60vw);
		aspect-ratio: 16 / 10;
		overflow: hidden;
	}
	.next-media img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transition: transform 1.2s var(--ease-out);
	}
	.next-link:hover .next-media img {
		transform: scale(1.05);
	}
	@media (max-width: 800px) {
		.facts {
			grid-template-columns: 1fr 1fr;
		}
		.overview {
			grid-template-columns: 1fr;
		}
		.side {
			position: static;
		}
		.pair {
			grid-template-columns: 1fr;
		}
		.pair .offset {
			margin-top: 0;
		}
		.next {
			flex-direction: column-reverse;
			align-items: flex-start;
		}
		.next-link {
			justify-items: start;
			text-align: left;
		}
	}
</style>
