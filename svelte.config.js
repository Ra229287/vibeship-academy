import adapter from '@sveltejs/adapter-auto';

/** @type {import('@sveltejs/kit').Config} */
const config = {
	kit: {
		// adapter-auto automatically uses the correct adapter based on deploy target
		// Vercel will use @sveltejs/adapter-vercel automatically during deployment
		adapter: adapter()
	}
};

export default config;
