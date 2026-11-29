<script lang="ts">
	import { page } from '$app/state';
	import { site } from '#lib/data/site.ts';
	import Arrow from '#lib/components/Arrow.svelte';
</script>

<svelte:head>
	<title>{page.status} | {site.name}</title>
</svelte:head>

<main class="main container-x">
	<p class="eyebrow">Error {page.status}</p>
	<h1 class="display">{page.status === 404 ? 'This room is empty.' : 'Something went wrong.'}</h1>
	<p class="sub">{page.status === 404 ? 'The page you were looking for has moved or never existed.' : page.error?.message}</p>
	<a class="link-line back" href="/work">See the work <Arrow /></a>
</main>

<style>
	.main {
		min-height: 80vh;
		padding-top: clamp(128px, 18vh, 200px);
		padding-bottom: 120px;
		display: flex;
		flex-direction: column;
		gap: 24px;
		align-items: flex-start;
	}
	.sub {
		font-size: 15px;
	}
	.back {
		font-size: 10px;
		font-weight: 500;
		letter-spacing: 0.22em;
		text-transform: uppercase;
		display: inline-flex;
		gap: 8px;
		align-items: center;
	}
</style>
