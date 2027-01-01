import { redirect } from '@sveltejs/kit'
export function load() {
    redirect(301, '/research/performance-modeling-ai-workloads')
}
