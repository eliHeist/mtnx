<script lang="ts">
	import { onNavigate, afterNavigate } from '$app/navigation';
	import { gsap, ScrollTrigger, getLenis, prefersReducedMotion } from '#lib/motion.ts';
	import { site } from '#lib/data/site.ts';

	let shutter: HTMLDivElement;

	onNavigate((nav) => {
		const from = nav.from?.url.pathname;
		const to = nav.to?.url.pathname;
		if (!from || !to || from === to || prefersReducedMotion()) return;
		return new Promise<void>((resolve) => {
			gsap.killTweensOf(shutter);
			gsap
				.timeline({ onComplete: resolve })
				.set(shutter, { visibility: 'visible' })
				.fromTo(shutter, { clipPath: 'inset(100% 0 0 0)' }, { clipPath: 'inset(0% 0 0 0)', duration: 0.6, ease: 'power4.inOut' })
				.fromTo(shutter.firstElementChild, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: 0.4, ease: 'power2.out' }, '-=0.25');
		});
	});

	afterNavigate((nav) => {
		if (nav.type === 'enter') return;
		const lenis = getLenis();
		if (nav.type !== 'popstate' && !nav.to?.url.hash) lenis?.scrollTo(0, { immediate: true, force: true });
		lenis?.resize();
		requestAnimationFrame(() => ScrollTrigger.refresh());
		if (gsap.getProperty(shutter, 'visibility') !== 'visible') return;
		gsap
			.timeline()
			.to(shutter.firstElementChild, { autoAlpha: 0, duration: 0.25 })
			.to(shutter, { clipPath: 'inset(0 0 100% 0)', duration: 0.7, ease: 'power4.inOut' }, 0.1)
			.set(shutter, { visibility: 'hidden' });
	});
</script>

<div class="shutter" bind:this={shutter} aria-hidden="true">
	<span class="mark">{site.wordmark}</span>
</div>

<style>
	.shutter {
		position: fixed;
		inset: 0;
		z-index: var(--z-transition);
		background: var(--wool);
		display: flex;
		align-items: center;
		justify-content: center;
		visibility: hidden;
		pointer-events: none;
	}
	.mark {
		font-size: 18px;
		font-weight: 500;
		letter-spacing: 0.22em;
		color: var(--slate);
		animation: pulse 1.1s ease-in-out infinite alternate;
	}
	@keyframes pulse {
		to {
			opacity: 0.45;
		}
	}
</style>
