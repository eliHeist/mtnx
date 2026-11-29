import tailwindcss from '@tailwindcss/vite';
import adapter from '@sveltejs/adapter-vercel';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
	plugins: [
		tailwindcss(),
		sveltekit({
			compilerOptions: {
				// Force runes mode for the project, except for libraries. Can be removed in svelte 6.
				runes: ({ filename }) =>
					filename.split(/[/\\]/).includes('node_modules') ? undefined : true
			},
			adapter: adapter()
		})
	],
	ssr: {
		// gsap ships ESM files with a `.js` extension but no `"type": "module"` in its
		// package.json. When Node loads it as an external dependency during SSR
		// (Vercel functions / prerender), it throws
		// "SyntaxError: Cannot use import statement outside a module".
		// Bundling it into the server build avoids that entirely.
		noExternal: ['gsap', 'lenis']
	}
});
