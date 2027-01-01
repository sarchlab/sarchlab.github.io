<script lang="ts">
    import { Search } from 'lucide-svelte'
    import { afterNavigate } from '$app/navigation'
    import { tick } from 'svelte'
    import { researchTopics } from '$lib/data/research_topics'
    import type { Publication } from '$lib/data/publications'
    import Paper from './publication.svelte'

    export let nested = false
    export let filter = ''
    export let publications: Publication[] = []

    let query = ''
    let year = ''
    let topic = ''

    function clear() {
        query = year = topic = ''
    }
    let fragment = ''
    // A news link may point at an article that is currently filtered out.
    // Render the list first, then position the target after mobile bylines reflow.
    async function reveal() {
        if (nested) return
        fragment = location.hash.slice(1)
        if (!fragment || !catalog.some((p) => p.id === fragment)) return
        if (!visible.some((p) => p.id === fragment)) clear()
        await tick()
        document.getElementById(fragment)?.scrollIntoView()
    }
    afterNavigate(({ type }) => {
        if (type !== 'popstate') reveal()
    })

    // Clicking the current URL again fires no hashchange. Let the router
    // handle ordinary links and restore a filtered-out target before scrolling.
    function repeatLink(event: MouseEvent) {
        if (
            nested ||
            !location.hash ||
            event.defaultPrevented ||
            event.button !== 0 ||
            event.metaKey ||
            event.ctrlKey ||
            event.altKey ||
            event.shiftKey ||
            !(event.target instanceof Element)
        )
            return
        const link = event.target.closest<HTMLAnchorElement>('a[href]')
        if (
            link?.href === location.href &&
            !link.target &&
            !link.hasAttribute('download') &&
            !document.getElementById(location.hash.slice(1))
        )
            reveal()
    }

    const searchText = (text: string) =>
        text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()
    $: catalog = publications
        .filter((p) => !filter || p.tags.includes(filter))
        .sort(
            (a, b) =>
                b.year - a.year ||
                (b.month ?? 0) - (a.month ?? 0) ||
                (b.day ?? 0) - (a.day ?? 0) ||
                a.title.localeCompare(b.title)
        )
    $: years = [...new Set(catalog.map((p) => p.year))]
    $: direction = researchTopics.find((t) => t.slug === topic)
    $: terms = searchText(query).trim().split(/\s+/)
    $: visible = catalog.filter((p) => {
        if (year && String(p.year) !== year) return false
        if (
            direction &&
            !direction.publicationIds.includes(p.id) &&
            !direction.architecturePublicationIds?.includes(p.id)
        )
            return false
        const text = searchText(
            [p.title, p.authors, p.venue, p.venue_full, p.year].join(' ')
        )
        return terms.every((term) => text.includes(term))
    })
    $: groups = years
        .map((y) => ({ year: y, papers: visible.filter((p) => p.year === y) }))
        .filter((g) => g.papers.length)
</script>

<svelte:window on:hashchange={reveal} on:click|capture={repeatLink} />
{#if !nested}
    <div class="finder">
        <div class="filters" role="search" aria-label="Find publications">
            <label
                ><Search aria-hidden="true" size={17} />
                <input
                    type="search"
                    aria-label="Search by title, author or venue"
                    placeholder="Title, author or venue"
                    bind:value={query}
                />
            </label>
            <select bind:value={year} aria-label="Publication year">
                <option value="">All years</option>
                {#each years as y}<option value={String(y)}>{y}</option>{/each}
            </select>
            <select bind:value={topic} aria-label="Research area">
                <option value="">All research areas</option>
                {#each researchTopics as t}<option value={t.slug}
                        >{t.shortTitle}</option
                    >{/each}
            </select>
        </div>
        <div class="count">
            <span aria-live="polite"
                >{visible.length}
                {visible.length === 1 ? 'publication' : 'publications'}</span
            >
            {#if query || year || topic}<button type="button" on:click={clear}
                    >Clear filters</button
                >{/if}
        </div>
    </div>
    {#if !visible.length}<p>
            No matches. Try a shorter search or clear the filters.
        </p>{/if}
{/if}

{#each groups as group (group.year)}
    {#if nested}<h3 class="year">{group.year}</h3>
    {:else}<h2 class="section-heading">{group.year}</h2>{/if}
    {#each group.papers as paper (paper.id)}
        <Paper {paper} {nested} highlighted={fragment === paper.id} />
    {/each}
{/each}

<style>
    .year {
        margin-top: 1.5rem;
    }
    .filters {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 7rem minmax(0, 12.25rem);
        gap: 0.625rem;
        font-size: 0.9rem;
    }
    label {
        display: flex;
        align-items: center;
        gap: 0.6rem;
        min-width: 0;
    }
    label :global(svg) {
        flex-shrink: 0;
        color: var(--copy);
    }
    input,
    select {
        min-width: 0;
        width: 100%;
        color: var(--primary);
        background: var(--paper);
    }
    label,
    select {
        border: 1px solid color-mix(in srgb, var(--brand) 48%, var(--paper));
        padding: 0 0.7rem;
        min-height: 2.7rem;
        border-radius: 0.4rem;
    }
    input::placeholder {
        color: var(--copy);
        opacity: 0.85;
    }
    .count {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem;
        font-size: 0.875rem;
        align-items: center;
        margin-top: 0.65rem;
    }
    button {
        color: var(--primary);
        text-decoration: underline var(--brand);
        text-underline-offset: 3px;
    }
    .finder {
        container-type: inline-size;
    }
    @container (max-width: 580px) {
        .filters {
            grid-template-columns: minmax(0, 1fr) minmax(0, 1.7fr);
        }
        label {
            grid-column: 1/-1;
        }
    }
    @media (max-width: 390px) {
        .filters {
            font-size: 0.835rem;
            gap: 0.45rem;
        }
        select {
            padding: 0 0.35rem;
        }
    }
</style>
