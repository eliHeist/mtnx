<script lang="ts">
	import { page } from '$app/state';
	import { goto, afterNavigate } from '$app/navigation';
	import { tick } from 'svelte';
	import { gsap, getLenis } from '#lib/motion.ts';
	import { navLinks, site } from '#lib/data/site.ts';
	import { projects, type Category } from '#lib/data/projects.ts';
	import { img } from '#lib/img.ts';
	import Arrow from './Arrow.svelte';

	let menuOpen = $state(false);
	let searchOpen = $state(false);
	let scrolled = $state(false);
	let query = $state('');
	let typeFilter = $state<Category | null>(null);
	let cursor = $state(0);
	let drawer: HTMLElement | undefined = $state();
	let input: HTMLInputElement | undefined = $state();

	// Pages that open on a dark full-bleed image get a light nav until scrolled.
	const isHome = $derived(page.url.pathname === '/' || page.url.pathname.startsWith('/work/'));
	const featured = projects.slice(0, 3);
	const counts = {
		Residential: projects.filter((p) => p.category === 'Residential').length,
		Commercial: projects.filter((p) => p.category === 'Commercial').length
	};

	const results = $derived.by(() => {
		const q = query.trim().toLowerCase();
		let list = typeFilter ? projects.filter((p) => p.category === typeFilter) : projects;
		if (q)
			list = list.filter((p) =>
				[p.title, p.location, p.category, String(p.year), p.subtitle].join(' ').toLowerCase().includes(q)
			);
		else if (!typeFilter) list = featured;
		return list;
	});

	$effect(() => {
		// keep keyboard cursor in range as the result list changes
		results;
		cursor = 0;
	});

	$effect(() => {
		const lenis = getLenis();
		if (menuOpen || searchOpen) lenis?.stop();
		else lenis?.start();
	});

	afterNavigate(() => {
		menuOpen = false;
		searchOpen = false;
	});

	function onScroll() {
		scrolled = window.scrollY > 40;
	}

	async function toggleMenu() {
		menuOpen = !menuOpen;
		if (menuOpen) {
			searchOpen = false;
			await tick();
			if (drawer) {
				// Animate inner wrappers (no CSS transitions on them) with explicit
				// end values, then clear inline styles so the links' own opacity
				// (dimmed / hover / active) takes over again.
				const els = drawer.querySelectorAll('[data-stagger]');
				gsap.killTweensOf(els);
				gsap.fromTo(
					els,
					{ x: -24, autoAlpha: 0 },
					{
						x: 0,
						autoAlpha: 1,
						duration: 0.8,
						ease: 'expo.out',
						stagger: 0.05,
						delay: 0.15,
						clearProps: 'transform,opacity,visibility'
					}
				);
			}
		}
	}

	async function openSearch(type: Category | null = null) {
		menuOpen = false;
		searchOpen = true;
		typeFilter = type;
		await tick();
		input?.focus();
	}

	function closeAll() {
		menuOpen = false;
		searchOpen = false;
	}

	function onKey(e: KeyboardEvent) {
		if (e.key === 'Escape') return closeAll();
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			searchOpen ? closeAll() : openSearch();
			return;
		}
		if (!searchOpen) return;
		if (e.key === 'ArrowDown') {
			e.preventDefault();
			cursor = Math.min(results.length - 1, cursor + 1);
		} else if (e.key === 'ArrowUp') {
			e.preventDefault();
			cursor = Math.max(0, cursor - 1);
		} else if (e.key === 'Enter' && results[cursor]) {
			e.preventDefault();
			goto(`/work/${results[cursor].slug}`);
		}
	}
</script>

<svelte:window onscroll={onScroll} onkeydown={onKey} />

<header
	class="nav"
	class:home={isHome && !menuOpen && !scrolled}
	class:scrolled={scrolled && !menuOpen && !searchOpen}
	class:menu-open={menuOpen}
>
	<button class="trigger" onclick={toggleMenu} aria-expanded={menuOpen} aria-controls="drawer">
		<span class="bars" class:x={menuOpen}><i></i><i></i></span>
		<span class="trigger-label">{menuOpen ? 'Close' : 'Menu'}</span>
	</button>

	<a class="wordmark" href="/" aria-label="{site.name}, home">{site.wordmark}</a>

	<button class="trigger search-trigger" onclick={() => openSearch()} aria-label="Search projects">
		<span class="trigger-label">Search</span>
		<svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.2" aria-hidden="true">
			<circle cx="7" cy="7" r="5" /><path d="M11 11l4 4" />
		</svg>
	</button>
</header>

<div class="scrim" class:on={menuOpen} onclick={closeAll} aria-hidden="true"></div>

<aside id="drawer" class="drawer" class:open={menuOpen} bind:this={drawer} aria-hidden={!menuOpen} inert={!menuOpen} data-lenis-prevent>
	<p class="eyebrow" data-stagger>Menu</p>
	<nav class="drawer-nav" aria-label="Primary">
		{#each navLinks as l (l.href)}
			<a class="drawer-link" class:active={page.url.pathname.startsWith(l.href)} href={l.href}
				><span class="dl-in" data-stagger>{l.label}</span></a
			>
		{/each}
		<button class="drawer-link" onclick={() => openSearch()}><span class="dl-in" data-stagger>Search</span></button>
	</nav>
	<div class="drawer-foot" data-stagger>
		<a class="link-line" href="mailto:{site.email}">{site.email}</a>
		<span>{site.location} · {site.visits}</span>
		<span class="hint">Esc to close</span>
	</div>
</aside>

{#if searchOpen}
	<div class="search" role="dialog" aria-modal="true" aria-label="Search projects" data-lenis-prevent>
		<div class="search-inner">
			<div class="search-bar">
				<input
					bind:this={input}
					bind:value={query}
					type="search"
					placeholder="Search projects, places, years"
					aria-label="Search projects"
				/>
				<button class="search-close" onclick={closeAll} aria-label="Close search"><span></span></button>
			</div>

			<div class="search-grid">
				<div>
					<p class="eyebrow">
						{query ? `${results.length} result${results.length === 1 ? '' : 's'}` : typeFilter ? typeFilter : 'Featured'}
					</p>
					<ul class="results">
						{#each results as p, i (p.slug)}
							<li>
								<a
									href="/work/{p.slug}"
									class="result"
									class:cur={i === cursor}
									onmouseenter={() => (cursor = i)}
								>
									<span class="r-arrow"><Arrow /></span>
									<span class="r-title">{p.title}</span>
									<span class="r-loc">{p.location}</span>
									<span class="r-meta">{p.category} · {p.year}</span>
								</a>
							</li>
						{:else}
							<li class="empty">Nothing matches “{query}”.</li>
						{/each}
					</ul>
				</div>
				<div class="search-side">
					<p class="eyebrow">Browse by type</p>
					<div class="types">
						{#each ['Residential', 'Commercial'] as const as t (t)}
							<button class="type" class:on={typeFilter === t} onclick={() => (typeFilter = typeFilter === t ? null : t)}>
								<span>{t}</span><span class="type-n">{String(counts[t]).padStart(2, '0')}</span>
							</button>
						{/each}
					</div>
					{#if results[cursor]}
						<div class="preview">
							{#key results[cursor].slug}
								<img src={img(results[cursor].hero, 800, 560)} alt="" />
							{/key}
						</div>
					{/if}
				</div>
			</div>
			<div class="keys">
				<span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
				<span><kbd>↵</kbd> Open</span>
				<span><kbd>esc</kbd> Close</span>
			</div>
		</div>
	</div>
{/if}

<style>
	.nav {
		position: fixed;
		inset: 0 0 auto 0;
		z-index: var(--z-nav);
		display: grid;
		grid-template-columns: 1fr auto 1fr;
		align-items: center;
		padding: 28px 60px;
		color: var(--slate);
		pointer-events: none;
		transition:
			background-color 0.5s var(--ease-out),
			padding 0.5s var(--ease-out),
			color 0.4s var(--ease-out);
	}
	.nav > * {
		pointer-events: auto;
	}
	.nav.scrolled {
		background: var(--wool);
		padding-top: 18px;
		padding-bottom: 18px;
		box-shadow: 0 1px 0 var(--hairline);
	}
	.nav.home {
		color: var(--wool);
	}
	.nav.menu-open {
		z-index: calc(var(--z-drawer) + 1);
	}
	.nav.menu-open .wordmark,
	.nav.menu-open .search-trigger {
		opacity: 0;
		visibility: hidden;
	}
	.trigger {
		justify-self: start;
		display: inline-flex;
		align-items: center;
		gap: 12px;
		background: none;
		border: 0;
		color: inherit;
		cursor: pointer;
		padding: 8px 0;
	}
	.search-trigger {
		justify-self: end;
	}
	.trigger-label {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
	}
	.bars {
		position: relative;
		width: 22px;
		height: 8px;
	}
	.bars i {
		position: absolute;
		left: 0;
		width: 100%;
		height: 1px;
		background: currentColor;
		transition: transform 0.6s var(--ease-settle), top 0.6s var(--ease-settle);
	}
	.bars i:first-child {
		top: 0;
	}
	.bars i:last-child {
		top: 7px;
	}
	.bars.x i:first-child {
		top: 4px;
		transform: rotate(45deg);
	}
	.bars.x i:last-child {
		top: 4px;
		transform: rotate(-45deg);
	}
	.wordmark {
		font-size: 18px;
		font-weight: 500;
		letter-spacing: 0.22em;
		color: inherit;
		text-decoration: none;
		transition: opacity 0.4s var(--ease-out);
	}
	.wordmark:hover {
		opacity: 0.7;
	}

	.scrim {
		position: fixed;
		inset: 0;
		z-index: calc(var(--z-drawer) - 1);
		background: rgba(var(--scrim), 0.28);
		opacity: 0;
		pointer-events: none;
		transition: opacity 0.6s var(--ease-settle);
	}
	.scrim.on {
		opacity: 1;
		pointer-events: auto;
	}
	.drawer {
		position: fixed;
		top: 0;
		bottom: 0;
		left: 0;
		z-index: var(--z-drawer);
		width: min(420px, 86vw);
		padding: 120px 60px 40px;
		display: flex;
		flex-direction: column;
		background: #f6f2ebf0;
		backdrop-filter: blur(26px) saturate(125%);
		transform: translateX(-102%);
		transition: transform 0.7s var(--ease-settle), box-shadow 0.7s var(--ease-settle);
	}
	.drawer.open {
		transform: none;
		box-shadow: 0 0 60px rgba(var(--scrim), 0.18);
	}
	.drawer .eyebrow {
		margin-bottom: 36px;
	}
	.drawer-nav {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 2px;
	}
	.drawer-link {
		font-family: var(--font-display-f);
		font-size: clamp(24px, 2.8vw, 32px);
		font-weight: 300;
		letter-spacing: -0.01em;
		line-height: 1.2;
		padding: 7px 0;
		color: var(--slate);
		background: none;
		border: 0;
		cursor: pointer;
		text-decoration: none;
		opacity: 0.55;
		transition: opacity 0.4s var(--ease-out), transform 0.5s var(--ease-settle);
	}
	.drawer-link:hover,
	.drawer-link.active {
		opacity: 1;
	}
	.drawer-link:hover {
		transform: translateX(8px);
	}
	.dl-in {
		display: inline-block;
	}
	.drawer-foot {
		margin-top: auto;
		display: flex;
		flex-direction: column;
		gap: 6px;
		font-size: 12px;
	}
	.hint {
		color: var(--oak);
		font-size: 10px;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		margin-top: 14px;
	}

	.search {
		position: fixed;
		inset: 0;
		z-index: var(--z-overlay);
		background: #f6f2ebf5;
		backdrop-filter: blur(20px);
		overflow-y: auto;
		animation: fade 0.45s var(--ease-out);
	}
	@keyframes fade {
		from {
			opacity: 0;
		}
	}
	.search-inner {
		max-width: 1280px;
		margin: 0 auto;
		padding: 120px var(--pad-x) 60px;
		min-height: 100%;
		display: flex;
		flex-direction: column;
	}
	.search-bar {
		display: flex;
		align-items: center;
		border-bottom: 1px solid var(--sand);
		padding-bottom: 14px;
		margin-bottom: 48px;
	}
	.search-bar input {
		flex: 1;
		background: none;
		border: 0;
		outline: none;
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(26px, 4vw, 52px);
		letter-spacing: -0.02em;
		color: var(--slate);
	}
	.search-bar input::placeholder {
		color: var(--sand);
	}
	.search-close {
		position: relative;
		width: 32px;
		height: 32px;
		background: none;
		border: 0;
		cursor: pointer;
	}
	.search-close span,
	.search-close span::after {
		position: absolute;
		left: 6px;
		top: 50%;
		width: 20px;
		height: 1px;
		background: var(--walnut);
		transform: rotate(45deg);
		content: '';
	}
	.search-close span::after {
		left: 0;
		top: 0;
		transform: rotate(-90deg);
	}
	.search-grid {
		display: grid;
		grid-template-columns: 1.6fr 1fr;
		gap: 64px;
	}
	.results {
		list-style: none;
		margin-top: 18px;
	}
	.result {
		display: grid;
		grid-template-columns: 22px 1.3fr 1fr auto;
		align-items: baseline;
		gap: 16px;
		padding: 16px 0;
		border-bottom: 1px solid var(--hairline);
		color: var(--slate);
		text-decoration: none;
		transition: padding 0.5s var(--ease-out), opacity 0.3s;
		opacity: 0.6;
	}
	.result.cur {
		opacity: 1;
		padding-left: 8px;
	}
	.r-arrow {
		opacity: 0;
		transition: opacity 0.3s;
	}
	.result.cur .r-arrow {
		opacity: 1;
	}
	.r-title {
		font-family: var(--font-display-f);
		font-size: 20px;
		letter-spacing: -0.01em;
	}
	.r-loc {
		font-size: 12px;
	}
	.r-meta {
		font-size: 10px;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--walnut);
	}
	.empty {
		padding: 16px 0;
		color: var(--walnut);
	}
	.types {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 8px;
		margin: 18px 0 24px;
	}
	.type {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		padding: 16px;
		border: 1px solid var(--sand);
		background: none;
		cursor: pointer;
		font-size: 11px;
		letter-spacing: 0.14em;
		text-transform: uppercase;
		color: var(--slate);
		transition: background 0.3s, color 0.3s;
	}
	.type.on,
	.type:hover {
		background: var(--slate);
		color: var(--wool);
	}
	.type-n {
		font-size: 10px;
		opacity: 0.6;
	}
	.preview {
		aspect-ratio: 10 / 7;
		overflow: hidden;
		background: var(--linen);
	}
	.preview img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		animation: fade 0.5s var(--ease-out);
	}
	.keys {
		margin-top: auto;
		padding-top: 48px;
		display: flex;
		gap: 28px;
		font-size: 10px;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		color: var(--walnut);
	}
	kbd {
		font-family: inherit;
		border: 1px solid var(--sand);
		padding: 2px 6px;
		margin-right: 4px;
		border-radius: 2px;
	}

	@media (max-width: 900px) {
		.nav {
			padding: 20px 24px;
		}
		.search-grid {
			grid-template-columns: 1fr;
			gap: 40px;
		}
		.preview,
		.keys {
			display: none;
		}
		.result {
			grid-template-columns: 1fr auto;
		}
		.r-arrow,
		.r-loc {
			display: none;
		}
		.drawer {
			padding: 100px 32px 32px;
		}
	}
	@media (max-width: 560px) {
		.trigger-label {
			display: none;
		}
		.wordmark {
			font-size: 15px;
		}
	}
</style>
