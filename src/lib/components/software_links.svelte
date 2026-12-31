<script lang="ts">
    import { paperById, paperUrl } from '$lib/data/publications'
    export let paper = ''
    export let title: string
    export let website: string | undefined
    export let github: string
</script>

<div class="links">
    {#if website}
        <a href={website} aria-label="Website for {title}">Website ↗</a>
    {/if}
    <a href={github} aria-label="GitHub for {title}">GitHub ↗</a>
    {#if paper}<a
            href={paperUrl(paperById(paper))}
            aria-label="Paper for {title}">Paper</a
        >{/if}
</div>

<style>
    .links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.2rem 1rem;
        font-size: 0.9rem;
        font-weight: 600;
    }

    a {
        white-space: nowrap;
        line-height: 1.5rem;
    }

    @media (max-width: 690px) {
        .links {
            font-size: 0.845rem;
        }
    }
</style>
