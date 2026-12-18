import { defineEnvVars } from '@sveltejs/kit/env';

export const variables = defineEnvVars({
	PUBLIC_REALTIME_URL: {
		public: true,
		static: true
	}
});
