<script lang="ts">
	import { tick } from 'svelte';
	import { site } from '#lib/data/site.ts';
	import { elements } from '#lib/data/elements.ts';
	import { getProject } from '#lib/data/projects.ts';
	import { img } from '#lib/img.ts';
	import { gsap, ScrollTrigger, reveal, splitReveal, prefersReducedMotion } from '#lib/motion.ts';

	let current = $state(0);
	let stage: HTMLDivElement | undefined = $state();

	async function select(i: number) {
		if (i === current) return;
		current = i;
		await tick();
		ScrollTrigger.refresh();
		if (!stage || prefersReducedMotion()) return;
		gsap.fromTo(
			stage.querySelectorAll('.set.on img'),
			{ clipPath: 'inset(100% 0 0 0)', scale: 1.15 },
			{ clipPath: 'inset(0% 0 0 0)', scale: 1, duration: 1.2, ease: 'power4.inOut', stagger: 0.08 }
		);
	}
</script>

<svelte:head>
	<title>Elements | {site.name}</title>
	<meta name="description" content="Elements: an index of the materials and details that recur across {site.name} interiors." />
</svelte:head>

<main class="main container-x">
	<h1 class="visually-hidden">Elements: an index of interior details</h1>
	<header class="head">
		<p class="eyebrow" use:reveal={{ y: 12 }}>Elements</p>
		<p class="display" use:splitReveal>
			<span data-line>An index</span>
			<span data-line>of details</span>
		</p>
		<p class="sub" use:reveal={{ delay: 0.2 }}>
			The materials and moves that recur across our work. Each is drawn in the studio and made real by our workshop and site teams.
		</p>
	</header>

	<div class="layout">
		<ul class="list">
			{#each elements as el, i (el.name)}
				<li class="item" class:on={i === current} use:reveal={{ y: 20, delay: i * 0.05 }}>
					<h2>
						<button class="row" onclick={() => select(i)} aria-expanded={i === current}>
							<span class="idx">{String(i + 1).padStart(2, '0')}</span>
							<span class="name"><span class="paren">(</span>{el.name}<span class="paren">)</span></span>
						</button>
					</h2>
					<div class="panel" class:open={i === current}>
						<div class="panel-inner">
							<div class="m-images">
								{#each el.images as id (id)}<img src={img(id, 600, 450)} alt="" loading="lazy" />{/each}
							</div>
							<p class="desc">{el.description}</p>
							<p class="meta-label">Seen in</p>
							<div class="refs">
								{#each el.seenIn as slug, j (slug)}
									{@const proj = getProject(slug)}
									{#if proj}
										<a class="ref link-line" href="/work/{slug}"><span class="ref-n">{String(j + 1).padStart(2, '0')}</span>{proj.title}</a>
									{/if}
								{/each}
							</div>
						</div>
					</div>
				</li>
			{/each}
		</ul>

		<div class="stage-wrap" aria-hidden="true">
			<div class="stage" bind:this={stage}>
				{#each elements as el, i (el.name)}
					<div class="set" class:on={i === current}>
						{#each el.images as id, j (id)}
							<div class="tile t{j}">
								<img src={img(id, j === 0 ? 1200 : 700, j === 0 ? 1500 : 700)} alt="{el.name}, interior detail by {site.name}" loading={i === 0 ? 'eager' : 'lazy'} />
							</div>
						{/each}
					</div>
				{/each}
				<p class="stage-label">({elements[current].name})</p>
			</div>
		</div>
	</div>
</main>

<style>
	.main {
		padding-top: clamp(128px, 18vh, 200px);
		padding-bottom: clamp(80px, 14vh, 160px);
	}
	.head .eyebrow {
		margin-bottom: 18px;
	}
	.sub {
		max-width: 52ch;
		font-size: 15px;
		margin-top: 28px;
	}
	.layout {
		display: grid;
		grid-template-columns: 1fr 1.1fr;
		gap: clamp(32px, 6vw, 120px);
		margin-top: clamp(56px, 10vh, 120px);
		border-top: 1px solid var(--hairline);
	}
	.list {
		list-style: none;
	}
	.item {
		border-bottom: 1px solid var(--hairline);
	}
	.row {
		width: 100%;
		display: flex;
		gap: 24px;
		align-items: baseline;
		padding: 26px 0;
		background: none;
		border: 0;
		cursor: pointer;
		text-align: left;
		color: var(--slate);
		opacity: 0.4;
		transition: opacity 0.5s var(--ease-out), padding 0.6s var(--ease-out);
	}
	.item.on .row,
	.row:hover {
		opacity: 1;
	}
	.item.on .row {
		padding-left: 10px;
	}
	.idx {
		font-size: 10px;
		color: var(--walnut);
	}
	.name {
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(32px, 4.4vw, 64px);
		letter-spacing: -0.03em;
		line-height: 1;
	}
	.paren {
		color: var(--oak);
		font-weight: 200;
	}
	.panel {
		display: grid;
		grid-template-rows: 0fr;
		transition: grid-template-rows 0.8s var(--ease-settle);
	}
	.panel.open {
		grid-template-rows: 1fr;
	}
	.panel-inner {
		overflow: hidden;
		display: flex;
		flex-direction: column;
		gap: 14px;
		padding-left: 44px;
	}
	.panel.open .panel-inner {
		padding-bottom: 32px;
	}
	.desc {
		font-size: 15px;
		max-width: 52ch;
	}
	.refs {
		display: flex;
		flex-wrap: wrap;
		gap: 8px 28px;
		font-size: 13px;
	}
	.ref-n {
		font-size: 10px;
		color: var(--walnut);
		margin-right: 8px;
	}
	.m-images {
		display: none;
	}
	.stage-wrap {
		position: relative;
	}
	.stage {
		position: sticky;
		top: 110px;
		height: calc(100svh - 160px);
		min-height: 480px;
		margin-top: 26px;
	}
	.set {
		position: absolute;
		inset: 0;
		visibility: hidden;
	}
	.set.on {
		visibility: visible;
	}
	.tile {
		position: absolute;
		overflow: hidden;
		background: var(--linen);
	}
	.tile img {
		width: 100%;
		height: 100%;
		object-fit: cover;
	}
	.t0 {
		left: 0;
		top: 0;
		width: 64%;
		height: 100%;
	}
	.t1 {
		right: 0;
		top: 0;
		width: 32%;
		height: 48%;
	}
	.t2 {
		right: 0;
		bottom: 0;
		width: 32%;
		height: 48%;
	}
	.stage-label {
		position: absolute;
		left: 20px;
		bottom: 16px;
		z-index: 2;
		color: var(--wool);
		font-family: var(--font-display-f);
		font-size: 14px;
		mix-blend-mode: difference;
	}
	@media (max-width: 900px) {
		.layout {
			grid-template-columns: 1fr;
		}
		.stage-wrap {
			display: none;
		}
		.m-images {
			display: grid;
			grid-template-columns: repeat(3, 1fr);
			gap: 8px;
		}
		.m-images img {
			aspect-ratio: 1;
			object-fit: cover;
			width: 100%;
		}
		.panel-inner {
			padding-left: 0;
		}
	}
</style>
