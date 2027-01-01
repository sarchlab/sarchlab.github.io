import { sveltekit } from '@sveltejs/kit/vite'
import { defineConfig } from 'vite'

import { validatePublications } from './scripts/validate-publications'

validatePublications()

export default defineConfig({
    plugins: [sveltekit()],
})
