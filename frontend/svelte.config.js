import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// Every page is built in advance. 404.html handles unknown addresses, as Netlify expects.
		adapter: adapter({ fallback: '404.html' })
	},
	preprocess: vitePreprocess()
};
export default config;
