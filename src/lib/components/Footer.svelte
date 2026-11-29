<script lang="ts">
	import { footerLinks, site } from '#lib/data/site.ts';
	import { reveal } from '#lib/motion.ts';
	import Arrow from './Arrow.svelte';
	const year = new Date().getFullYear();
</script>

<footer class="footer">
	<div class="inner">
		<div class="cta" use:reveal>
			<div class="cta-text">
				<span class="kicker">Start a project</span>
				<a class="cta-link" href="/contact">Tell us about your space <Arrow size="0.52em" /></a>
			</div>
			<span class="mark" aria-hidden="true">X</span>
		</div>
		<div class="rule"></div>
		<div class="cols" use:reveal={{ children: true, y: 24 }}>
			<nav class="col" aria-label="Footer">
				<span class="label">Index</span>
				<div class="index">
					{#each footerLinks as l (l.href)}
						<a class="link-line" href={l.href}>{l.label}</a>
					{/each}
				</div>
			</nav>
			<div class="col">
				<span class="label">Studio</span>
				<span>{site.location}</span>
				<span>{site.visits}</span>
				<span>{site.hours[0]}, {site.hours[1]}</span>
			</div>
			<div class="col">
				<span class="label">Connect</span>
				<a class="link-line" href="mailto:{site.email}">{site.email}</a>
				<a class="link-line" href={site.phoneHref}>{site.phone}</a>
				<a class="link-line" href={site.instagram} target="_blank" rel="noopener">Instagram</a>
			</div>
		</div>
		<div class="rule"></div>
		<div class="base">
			<span>© {year} {site.name}</span>
			<span>{site.tagline}</span>
			<span>Design · Build · Furnish</span>
		</div>
	</div>
</footer>

<style>
	.footer {
		position: relative;
		z-index: 2;
		background: var(--slate);
		color: var(--sand);
		padding: clamp(56px, 8vh, 100px) var(--pad-x) clamp(28px, 4vh, 44px);
		font-size: 13px;
	}
	.inner {
		max-width: 1480px;
		margin: 0 auto;
	}
	.cta {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 40px;
		padding-bottom: clamp(40px, 6vh, 76px);
	}
	.cta-text {
		display: flex;
		flex-direction: column;
		gap: clamp(16px, 2.4vh, 24px);
	}
	.kicker,
	.label {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		color: var(--oak);
	}
	.cta-link {
		max-width: 16ch;
		font-family: var(--font-display-f);
		font-size: clamp(1.875rem, 4.4vw, 3.5rem);
		font-weight: 300;
		letter-spacing: -0.02em;
		line-height: 1.15;
		color: var(--wool);
		text-decoration: none;
		transition: opacity 0.4s var(--ease-out);
	}
	.cta-link:hover {
		opacity: 0.62;
	}
	.cta-link:hover :global(.arrow) {
		translate: 0.22em 0;
	}
	.mark {
		font-family: var(--font-display-f);
		font-size: clamp(56px, 7vw, 96px);
		font-weight: 200;
		line-height: 1;
		color: var(--oak);
	}
	.rule {
		height: 1px;
		background: var(--hairline-dark);
	}
	.cols {
		display: grid;
		grid-template-columns: 1.5fr 1fr 1fr;
		gap: 36px 40px;
		padding: clamp(34px, 5vh, 56px) 0;
	}
	.col {
		display: flex;
		flex-direction: column;
		align-items: flex-start;
		gap: 11px;
	}
	.col a {
		color: var(--wool);
	}
	.label {
		margin-bottom: 6px;
	}
	.index {
		display: grid;
		grid-template-columns: repeat(2, max-content);
		gap: 11px 48px;
	}
	.base {
		display: flex;
		justify-content: space-between;
		gap: 16px;
		flex-wrap: wrap;
		padding-top: 24px;
		font-size: 10px;
		letter-spacing: 0.18em;
		text-transform: uppercase;
		color: var(--oak);
	}
	@media (max-width: 800px) {
		.cols {
			grid-template-columns: 1fr 1fr;
		}
		.cols > :first-child {
			grid-column: 1 / -1;
		}
	}
</style>
