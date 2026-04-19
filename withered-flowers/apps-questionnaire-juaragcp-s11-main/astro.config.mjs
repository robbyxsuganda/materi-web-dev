import db from "@astrojs/db";
import react from "@astrojs/react";
import tailwindcss from "@tailwindcss/vite";
// @ts-check
import { defineConfig, envField } from "astro/config";

import netlify from "@astrojs/netlify";

import icon from "astro-icon";

// https://astro.build/config
export default defineConfig({
	devToolbar: {
		enabled: false,
	},

	env: {
		schema: {
			IS_ENDED: envField.boolean({
				context: "server",
				access: "public",
				default: false,
			}),
		},
	},

	vite: {
		plugins: [tailwindcss()],
	},

	integrations: [db(), react(), icon()],
	adapter: netlify(),
});
