<script>
    import News from './news.svelte'

    export let title
    export let sidebar = false
    export let research = false
    export let narrow = false
    export let compact = false
</script>

<main class="inner-page">
    <div class="body" class:with-news={sidebar} class:narrow class:compact>
        <div class="primary">
            <header>
                {#if research}
                    <nav class="research" aria-label="Research topics">
                        <a class="topics" href="/#research">Research Topics</a>
                        <slot name="links" />
                    </nav>
                {/if}
                <h1>{title}</h1>
                {#if !research && $$slots.links}
                    <nav aria-label={title + ' sections'}>
                        <slot name="links" />
                    </nav>
                {/if}
            </header>
            <div class="page-content">
                <slot />
            </div>
        </div>
        {#if sidebar}
            <News />
        {/if}
    </div>
</main>

<style>
    .inner-page {
        border-top: 1px solid var(--rule);
    }
    .body {
        width: var(--measure);
        margin-inline: auto;
        padding-block: clamp(1.375rem, 2.6vw, 2.5rem) 4rem;
        align-items: baseline;
    }
    .narrow {
        max-width: 57rem;
    }
    .primary {
        min-width: 0;
    }
    header {
        display: flex;
        flex-wrap: wrap;
        justify-content: space-between;
        align-items: baseline;
        gap: 0.75rem 1.5rem;
        margin-bottom: clamp(1.25rem, 2vw, 1.75rem);
    }
    h1 {
        margin: 0;
        font-size: clamp(1.75rem, 2.5vw, 2.125rem);
        line-height: 1.2;
        font-weight: 700;
        letter-spacing: -0.035em;
        text-wrap: balance;
    }
    .primary :global(h2.section-heading) {
        font-size: clamp(1.3rem, 1.8vw, 1.55rem);
    }
    .compact h1 {
        font-size: clamp(1.625rem, 2.35vw, 1.875rem);
        font-weight: 600;
        letter-spacing: -0.025em;
    }
    .compact .primary :global(h2.section-heading) {
        font-size: clamp(1.1875rem, 1.65vw, 1.3125rem);
        font-weight: 500;
        letter-spacing: -0.015em;
        color: color-mix(in srgb, var(--brand) 48%, var(--primary));
        gap: 1rem;
        margin-bottom: 1rem;
    }
    .research {
        width: 100%;
    }
    .topics {
        margin-right: auto;
    }
    nav {
        display: flex;
        flex-wrap: wrap;
        gap: 0.6rem 1.25rem;
        font-size: 0.9rem;
        font-weight: 550;
    }
    nav :global(a) {
        text-decoration: none;
        border-bottom: 1px solid var(--brand);
    }
    nav :global(a:hover) {
        border-color: var(--amber);
    }
    @media (max-width: 767px) {
        nav {
            font-size: 0.875rem;
            column-gap: clamp(0.625rem, 4vw - 0.125rem, 1rem);
        }
    }
</style>
