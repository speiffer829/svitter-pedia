import { svelteDevtools } from '@sveltejs/vite-devtools-svelte';
import { sveltekit } from '@sveltejs/kit/vite';

/** @type {import('vite').UserConfig} */
const config = {
	plugins: [svelteDevtools(), sveltekit()],
	devtools: { apply: 'serve', clientAuth: true }
};

export default config;
