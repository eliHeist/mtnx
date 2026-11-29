<script lang="ts">
	import { onMount, tick } from 'svelte';
	import { goto } from '$app/navigation';
	import { projects } from '#lib/data/projects.ts';
	import { site } from '#lib/data/site.ts';
	import { img, srcset } from '#lib/img.ts';
	import { gsap, prefersReducedMotion } from '#lib/motion.ts';
	import { app } from '#lib/app.svelte.ts';

	const n = projects.length;
	const AUTOPLAY = 6; // seconds per slide
	const loop = [...projects, ...projects, ...projects];

	let pos = $state(0); // unbounded position; active project = pos mod n
	const active = $derived(((pos % n) + n) % n);

	let viewport: HTMLDivElement;
	let track: HTMLDivElement;
	let progress: HTMLSpanElement | undefined = $state();
	let items: HTMLAnchorElement[] = [];
	let progressTween: gsap.core.Tween | null = null;
	let dragging = false;
	let dragMoved = false;
	let startX = 0;
	let startOffset = 0;
	let offset = 0;

	function centerOffset(index: number) {
		const el = items[index];
		if (!el || !viewport) return 0;
		return viewport.clientWidth / 2 - (el.offsetLeft + el.offsetWidth / 2);
	}

	function place(animate: boolean) {
		const target = centerOffset(pos + n);
		offset = target;
		gsap.to(track, {
			x: target,
			duration: animate ? 1 : 0,
			ease: 'expo.out',
			overwrite: true,
			onComplete: normalise
		});
	}

	// Keep the visible copy in the middle third so the strip loops forever.
	function normalise() {
		if (pos >= 0 && pos < n) return;
		pos = ((pos % n) + n) % n;
		const target = centerOffset(pos + n);
		offset = target;
		gsap.set(track, { x: target });
	}

	async function go(next: number, animate = true) {
		pos = next;
		await tick();
		place(animate);
		restartProgress();
	}

	function restartProgress() {
		progressTween?.kill();
		if (!progress || prefersReducedMotion()) return;
		progressTween = gsap.fromTo(
			progress,
			{ scaleX: 0 },
			{ scaleX: 1, duration: AUTOPLAY, ease: 'none', onComplete: () => go(pos + 1) }
		);
		if (!app.ready || document.hidden) progressTween.pause();
	}

	function onPointerDown(e: PointerEvent) {
		dragging = true;
		dragMoved = false;
		startX = e.clientX;
		startOffset = offset;
		progressTween?.pause();
		gsap.killTweensOf(track);
	}

	function onPointerMove(e: PointerEvent) {
		if (!dragging) return;
		const dx = e.clientX - startX;
		if (Math.abs(dx) > 6) dragMoved = true;
		offset = startOffset + dx;
		gsap.set(track, { x: offset });
	}

	function onPointerUp() {
		if (!dragging) return;
		dragging = false;
		if (!dragMoved) {
			progressTween?.resume();
			return;
		}
		// snap to the item closest to the centre
		const mid = viewport.clientWidth / 2 - offset;
		let best = pos + n;
		let bestD = Infinity;
		items.forEach((el, i) => {
			const d = Math.abs(el.offsetLeft + el.offsetWidth / 2 - mid);
			if (d < bestD) {
				bestD = d;
				best = i;
			}
		});
		go(best - n);
	}

	function onItemClick(e: MouseEvent, i: number) {
		e.preventDefault();
		if (dragMoved) return;
		const p = i - n;
		if (((p % n) + n) % n === active && p === pos) goto(`/work/${projects[active].slug}`);
		else go(p);
	}

	let wheelLock = false;
	function onWheel(e: WheelEvent) {
		const d = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
		if (Math.abs(d) < 12 || wheelLock) return;
		wheelLock = true;
		setTimeout(() => (wheelLock = false), 700);
		go(pos + (d > 0 ? 1 : -1));
	}

	function onKey(e: KeyboardEvent) {
		if (e.key === 'ArrowRight') go(pos + 1);
		else if (e.key === 'ArrowLeft') go(pos - 1);
		else if (e.key === 'Enter') goto(`/work/${projects[active].slug}`);
	}

	onMount(() => {
		gsap.set(track, { visibility: 'visible' });
		place(false);
		restartProgress();
		document.fonts?.ready.then(() => place(false));
		const onResize = () => place(false);
		const onVis = () => (document.hidden ? progressTween?.pause() : progressTween?.resume());
		window.addEventListener('resize', onResize);
		document.addEventListener('visibilitychange', onVis);
		return () => {
			progressTween?.kill();
			window.removeEventListener('resize', onResize);
			document.removeEventListener('visibilitychange', onVis);
		};
	});

	// Intro once the preloader hands over.
	$effect(() => {
		if (!app.ready) return;
		progressTween?.resume();
		if (prefersReducedMotion()) return;
		gsap.from('[data-intro]', { y: 30, autoAlpha: 0, duration: 1.4, ease: 'expo.out', stagger: 0.08, delay: 0.05 });
	});
</script>

<svelte:head>
	<title>{site.name} | Interior Design & Build Studio</title>
</svelte:head>

<main class="page">
	<h1 class="visually-hidden">{site.name}, interior design and build studio for residential and commercial spaces</h1>

	<div class="bg" aria-hidden="true">
		{#each projects as p, i (p.slug)}
			<div class="bg-img" class:on={i === active}>
				<img
					src={img(p.hero, 2000)}
					srcset={srcset(p.hero, [1024, 1600, 2400, 3000])}
					sizes="100vw"
					alt=""
					loading={i === 0 ? 'eager' : 'lazy'}
					fetchpriority={i === 0 ? 'high' : 'auto'}
				/>
			</div>
		{/each}
		<div class="scrim-top"></div>
		<div class="scrim"></div>
	</div>

	<div class="caption" data-intro>
		<p class="kicker">{projects[active].category} · {projects[active].location}</p>
		{#key active}
			<p class="subtitle">{projects[active].subtitle}</p>
		{/key}
	</div>

	<section class="carousel" aria-roledescription="carousel" aria-label="Selected projects" data-intro>
		<!-- svelte-ignore a11y_no_noninteractive_tabindex, a11y_no_noninteractive_element_interactions -->
		<div
			class="viewport"
			bind:this={viewport}
			tabindex="0"
			role="group"
			aria-label="Use arrow keys to browse projects"
			onpointerdown={onPointerDown}
			onpointermove={onPointerMove}
			onpointerup={onPointerUp}
			onpointerleave={onPointerUp}
			onwheel={onWheel}
			onkeydown={onKey}
		>
			<div class="track" bind:this={track}>
				{#each loop as p, i (i)}
					<a
						bind:this={items[i]}
						class="item"
						class:active={i === pos + n}
						href="/work/{p.slug}"
						draggable="false"
						tabindex="-1"
						onclick={(e) => onItemClick(e, i)}
					>
						<span class="item-title">{p.title}</span>
						<span class="item-meta">{p.year}<i class="rule"></i>{p.category}</span>
						{#if i === pos + n}
							<span class="bar"><span class="fill" bind:this={progress}></span></span>
						{/if}
					</a>
				{/each}
			</div>
		</div>
		<p class="counter" aria-live="polite">
			<span>{String(active + 1).padStart(2, '0')}</span> / {String(n).padStart(2, '0')}
			<span class="visually-hidden">{projects[active].title}, {projects[active].category}, {projects[active].year}</span>
		</p>
	</section>
</main>

<style>
	.page {
		position: relative;
		height: 100svh;
		min-height: 560px;
		overflow: hidden;
		background: var(--slate);
		color: var(--wool);
	}
	.bg {
		position: absolute;
		inset: 0;
	}
	.bg-img {
		position: absolute;
		inset: 0;
		opacity: 0;
		transition: opacity 0.9s var(--ease-out);
	}
	.bg-img.on {
		opacity: 1;
	}
	.bg-img img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		transform: scale(1.06);
		transition: transform 6s var(--ease-out);
	}
	.bg-img.on img {
		transform: scale(1);
	}
	.scrim {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		height: 52vh;
		background: linear-gradient(to top, rgba(var(--scrim), 0.92), rgba(var(--scrim), 0.5) 42%, rgba(var(--scrim), 0) 70%);
	}
	.scrim-top {
		position: absolute;
		inset: 0 0 auto;
		height: 22vh;
		background: linear-gradient(to bottom, rgba(var(--scrim), 0.5), rgba(var(--scrim), 0));
	}
	.caption {
		position: absolute;
		left: 0;
		right: 0;
		margin: 0 auto;
		bottom: calc(clamp(56px, 9vh, 92px) + 120px);
		text-align: center;
		z-index: 2;
		width: min(90vw, 760px);
	}
	.kicker {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		opacity: 0.75;
		margin-bottom: 10px;
	}
	.subtitle {
		font-family: var(--font-display-f);
		font-weight: 300;
		font-size: clamp(1.6rem, 3.2vw, 2.8rem);
		letter-spacing: -0.02em;
		line-height: 1.15;
		animation: rise 1.1s var(--ease-out);
	}
	@keyframes rise {
		from {
			opacity: 0;
			transform: translateY(16px);
		}
	}
	.carousel {
		position: absolute;
		left: 0;
		right: 0;
		bottom: 0;
		z-index: 2;
		padding-bottom: max(clamp(56px, 9vh, 92px), calc(env(safe-area-inset-bottom) + 32px));
	}
	.viewport {
		position: relative;
		overflow: hidden;
		cursor: grab;
		touch-action: pan-y;
		user-select: none;
		outline: none;
		mask-image: linear-gradient(90deg, #0000 0, #000 13% 87%, #0000 100%);
	}
	.viewport:active {
		cursor: grabbing;
	}
	.viewport:focus-visible {
		outline: 1px solid var(--wool);
		outline-offset: -1px;
	}
	.track {
		display: flex;
		align-items: flex-end;
		gap: clamp(44px, 8vw, 132px);
		width: max-content;
		visibility: hidden;
		will-change: transform;
	}
	.item {
		position: relative;
		flex: none;
		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 4px;
		padding: 10px 10px 16px;
		color: var(--wool);
		text-decoration: none;
		text-align: center;
		opacity: 0.5;
		transition: opacity 0.6s var(--ease-out);
	}
	.item:hover,
	.item.active {
		opacity: 1;
	}
	.item-title {
		font-family: var(--font-display-f);
		font-size: 13px;
		letter-spacing: 0.01em;
		white-space: nowrap;
	}
	.item.active .item-title {
		font-size: 15px;
	}
	.item-meta {
		font-size: 8px;
		letter-spacing: 0.16em;
		text-transform: uppercase;
		white-space: nowrap;
	}
	.rule {
		display: inline-block;
		width: 1px;
		height: 0.72em;
		margin: 0 0.55em;
		background: currentColor;
		opacity: 0.5;
	}
	.bar {
		position: absolute;
		left: 10px;
		right: 10px;
		bottom: 4px;
		height: 1px;
		background: #f6f2eb40;
		overflow: hidden;
	}
	.fill {
		position: absolute;
		inset: 0;
		background: var(--wool);
		transform-origin: 0 50%;
		transform: scaleX(0);
	}
	.counter {
		margin-top: 18px;
		text-align: center;
		font-size: 10px;
		letter-spacing: 0.2em;
		opacity: 0.75;
	}
	.counter span:first-child {
		opacity: 1;
	}
	@media (max-width: 700px) {
		.caption {
			bottom: calc(clamp(56px, 9vh, 92px) + 110px);
		}
	}
</style>
