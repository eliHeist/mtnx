<script lang="ts">
	import '@fontsource/inter/300.css';
	import '@fontsource/inter/400.css';
	import '@fontsource/inter/500.css';
	import '@fontsource/sora/200.css';
	import '@fontsource/sora/300.css';
	import '@fontsource/sora/400.css';
	import './layout.css';
	import { onMount } from 'svelte';
	import { page } from '$app/state';
	import Lenis from 'lenis';
	import favicon from '#lib/assets/favicon.svg';
	import { gsap, ScrollTrigger, setLenis, getLenis, markReady, prefersReducedMotion } from '#lib/motion.ts';
	import { app } from '#lib/app.svelte.ts';
	import { site } from '#lib/data/site.ts';
	import Nav from '#lib/components/Nav.svelte';
	import Footer from '#lib/components/Footer.svelte';
	import Preloader from '#lib/components/Preloader.svelte';
	import PageTransition from '#lib/components/PageTransition.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();

	onMount(() => {
		if (prefersReducedMotion()) return;
		// Lenis smooth scroll, driven by GSAP's ticker so ScrollTrigger stays in sync.
		const lenis = new Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
		setLenis(lenis);
		lenis.stop(); // stays locked until the preloader finishes
		lenis.on('scroll', ScrollTrigger.update);
		const raf = (time: number) => lenis.raf(time * 1000);
		gsap.ticker.add(raf);
		gsap.ticker.lagSmoothing(0);

		return () => {
			gsap.ticker.remove(raf);
			lenis.destroy();
			setLenis(null);
		};
	});

	function onLoaded() {
		app.ready = true;
		markReady();
		getLenis()?.start();
		ScrollTrigger.refresh();
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="description" content={site.description} />
	<meta property="og:site_name" content={site.name} />
	<meta name="theme-color" content="#f6f2eb" />
	<link rel="preconnect" href="https://images.unsplash.com" />
</svelte:head>

<a class="skip-link" href="#main-content">Skip to content</a>

<Preloader ondone={onLoaded} />
<PageTransition />
<Nav />

<div id="main-content">
	{@render children()}
</div>

{#if page.url.pathname !== '/'}
	<Footer />
{/if}
