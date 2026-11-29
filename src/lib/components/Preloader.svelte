<script lang="ts">
	import { onMount } from 'svelte';
	import { gsap, prefersReducedMotion } from '#lib/motion.ts';
	import { img } from '#lib/img.ts';
	import { projects } from '#lib/data/projects.ts';
	import { site } from '#lib/data/site.ts';

	let { ondone }: { ondone: () => void } = $props();

	// Cycle through the projects and finish on the first one, which is the home hero,
	// so the frame expanding to full screen lands exactly on the homepage image.
	const frames = [...projects.slice(1), projects[0]].map((p) => p.hero);
	const last = frames.length - 1;
	const src = (id: string, i: number) => (i === last ? img(id, 2000) : img(id, 900, 620, 70));
	let root = $state<HTMLDivElement>()!;
	let frame = $state<HTMLDivElement>()!;
	let mark = $state<HTMLDivElement>()!;
	let count = $state<HTMLSpanElement>()!;
	let active = $state(0);
	let gone = $state(false);

	onMount(() => {
		if (prefersReducedMotion()) {
			finish();
			return;
		}

		// Warm the first images so the cycle never shows an empty frame.
		const loads = frames.map(
			(id) =>
				new Promise<void>((res) => {
					const i = new Image();
					i.onload = i.onerror = () => res();
					i.src = src(id, frames.indexOf(id));
				})
		);

		// Hand the CSS centring transforms over to GSAP so they compose with y moves.
		gsap.set(frame, { x: 0, y: 0, xPercent: -50, yPercent: -50 });
		gsap.set(mark, { x: 0, xPercent: -50 });

		const counter = { v: 0 };
		const tl = gsap.timeline({ paused: true });
		tl.from(mark, { yPercent: 100, autoAlpha: 0, duration: 0.9, ease: 'expo.out' })
			.from(frame, { clipPath: 'inset(50% 50% 50% 50%)', duration: 0.9, ease: 'power4.inOut' }, 0.1)
			.to(
				counter,
				{
					v: 100,
					duration: 1.9,
					ease: 'power2.inOut',
					onUpdate: () => {
						count.textContent = String(Math.round(counter.v)).padStart(3, '0');
						active = Math.min(frames.length - 1, Math.floor((counter.v / 100) * frames.length));
					}
				},
				0.2
			)
			.addLabel('settle')
			.to(frame, { width: '100vw', height: '100svh', borderRadius: 0, duration: 1.1, ease: 'power4.inOut' }, 'settle')
			.to(mark, { y: () => -window.innerHeight * 0.18, duration: 1.1, ease: 'power4.inOut' }, 'settle')
			.to(root, { autoAlpha: 0, duration: 0.6, ease: 'power2.out', onComplete: finish }, 'settle+=0.95');

		// Start once the first few frames are ready (or after 1.2s at worst).
		Promise.race([Promise.all(loads.slice(0, 3)), new Promise((r) => setTimeout(r, 1200))]).then(() => tl.play());

		return () => tl.kill();
	});

	function finish() {
		gone = true;
		ondone();
	}
</script>

<svelte:head>
	<noscript><style>.preloader { display: none !important; }</style></noscript>
</svelte:head>

{#if !gone}
	<div class="preloader" bind:this={root} aria-hidden="true">
		<div class="frame" bind:this={frame}>
			{#each frames as id, i (id)}
				<img class="slot" class:on={i === active} src={src(id, i)} alt="" />
			{/each}
			<div class="overlay"></div>
		</div>
		<div class="mark" bind:this={mark}>
			<span class="word">{site.wordmark}</span>
			<span class="count" bind:this={count}>000</span>
		</div>
		<div class="foot">
			<span>{site.tagline}</span>
			<span>Residential · Commercial</span>
		</div>
	</div>
{/if}

<style>
	.preloader {
		position: fixed;
		inset: 0;
		z-index: var(--z-preloader);
		background: var(--wool);
		overflow: hidden;
	}
	.frame {
		position: absolute;
		top: 50%;
		left: 50%;
		width: min(440px, 78vw);
		height: min(300px, 52vh);
		transform: translate(-50%, -50%);
		overflow: hidden;
		border-radius: 2px;
		will-change: width, height;
	}
	.slot {
		position: absolute;
		inset: 0;
		width: 100%;
		height: 100%;
		object-fit: cover;
		opacity: 0;
	}
	.slot.on {
		opacity: 1;
	}
	.overlay {
		position: absolute;
		inset: 0;
		background: linear-gradient(to top, rgba(var(--scrim), 0.6), rgba(var(--scrim), 0) 65%);
	}
	.mark {
		position: absolute;
		left: 50%;
		top: calc(50vh + min(150px, 26vh) + 28px);
		transform: translateX(-50%);
		display: flex;
		align-items: baseline;
		gap: 18px;
		z-index: 3;
		mix-blend-mode: difference;
		color: var(--wool);
	}
	.word {
		font-size: 18px;
		font-weight: 500;
		letter-spacing: 0.22em;
	}
	.count {
		font-size: 10px;
		letter-spacing: 0.16em;
		font-variant-numeric: tabular-nums;
	}
	.foot {
		position: absolute;
		left: var(--pad-x);
		right: var(--pad-x);
		bottom: 32px;
		display: flex;
		justify-content: space-between;
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--walnut);
	}
</style>
