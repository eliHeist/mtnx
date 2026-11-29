<script lang="ts">
	let { dir = 'right', size = '0.6em' }: { dir?: 'right' | 'left' | 'up' | 'down' | 'ne'; size?: string } =
		$props();
	const rot = $derived({ right: 0, down: 90, left: 180, up: 270, ne: -45 }[dir]);
</script>

<svg
	class="arrow"
	viewBox="0 0 16 16"
	width={size}
	height={size}
	style="transform: rotate({rot}deg)"
	fill="none"
	stroke="currentColor"
	stroke-width="1.1"
	aria-hidden="true"
>
	<path d="M1 8h13M9 3l5 5-5 5" />
</svg>

<style>
	.arrow {
		display: inline-block;
		flex: none;
		transition: translate 0.6s var(--ease-out);
	}
</style>
