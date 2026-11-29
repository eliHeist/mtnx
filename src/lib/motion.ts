import { browser } from '$app/env';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type Lenis from 'lenis';

// Register plugins only in the browser. Calling registerPlugin during SSR touches
// window/document and is one of the usual causes of GSAP crashing on Vercel.
if (browser) {
	gsap.registerPlugin(ScrollTrigger);
	gsap.config({ nullTargetWarn: false });
}

export { gsap, ScrollTrigger };

export const EASE = 'expo.out';
export const EASE_SETTLE = 'power4.inOut';

let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (lenis = l);
export const getLenis = () => lenis;

let resolveReady: () => void = () => {};
const readyPromise = new Promise<void>((r) => (resolveReady = r));
/** Called by the layout once the preloader has finished. */
export const markReady = () => resolveReady();
export const whenReady = () => readyPromise;

/** Create a tween after the preloader, hiding the targets right away so nothing flashes. */
function deferred(targets: gsap.TweenTarget, hidden: gsap.TweenVars, make: () => gsap.core.Animation) {
	let anim: gsap.core.Animation | null = null;
	let dead = false;
	gsap.set(targets, hidden);
	readyPromise.then(() => {
		if (!dead) anim = make();
	});
	return {
		destroy() {
			dead = true;
			(anim as gsap.core.Tween | null)?.scrollTrigger?.kill();
			anim?.kill();
		}
	};
}

export function prefersReducedMotion(): boolean {
	return browser && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

type RevealOpts = { y?: number; delay?: number; stagger?: number; children?: boolean };

/** Fade/slide an element (or its children) in as it enters the viewport. */
export function reveal(node: HTMLElement, opts: RevealOpts = {}) {
	if (prefersReducedMotion()) return;
	const targets = opts.children ? Array.from(node.children) : node;
	return deferred(targets, { y: opts.y ?? 40, autoAlpha: 0 }, () =>
		gsap.to(targets, {
			y: 0,
			autoAlpha: 1,
			duration: 1.2,
			ease: EASE,
			delay: opts.delay ?? 0,
			stagger: opts.stagger ?? 0.08,
			scrollTrigger: { trigger: node, start: 'top 88%', once: true }
		})
	);
}

/** Split heading lines into masked spans and slide them up. */
export function splitReveal(node: HTMLElement, opts: { delay?: number } = {}) {
	if (prefersReducedMotion()) return;
	const lines = node.querySelectorAll<HTMLElement>('[data-line]');
	const targets = lines.length ? lines : [node];
	targets.forEach((el) => {
		const wrap = document.createElement('span');
		wrap.style.display = 'block';
		wrap.style.overflow = 'hidden';
		wrap.style.paddingBottom = '0.08em';
		el.parentNode?.insertBefore(wrap, el);
		wrap.appendChild(el);
		el.style.display = 'block';
	});
	return deferred(targets, { yPercent: 110 }, () =>
		gsap.to(targets, {
			yPercent: 0,
			duration: 1.4,
			ease: EASE,
			stagger: 0.1,
			delay: opts.delay ?? 0.15,
			scrollTrigger: { trigger: node, start: 'top 92%', once: true }
		})
	);
}

/** Image parallax inside an overflow-hidden frame. */
export function parallax(node: HTMLElement, amount = 12) {
	if (prefersReducedMotion()) return;
	const tween = gsap.fromTo(
		node,
		{ yPercent: -amount / 2, scale: 1.12 },
		{
			yPercent: amount / 2,
			ease: 'none',
			scrollTrigger: { trigger: node.parentElement ?? node, start: 'top bottom', end: 'bottom top', scrub: true }
		}
	);
	return { destroy: () => { tween.scrollTrigger?.kill(); tween.kill(); } };
}
