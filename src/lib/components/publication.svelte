<script lang="ts">
    import { bibtex } from '$lib/data/bibtex'
    import { memberLink } from '$lib/data/people'
    import {
        paperUrl,
        resources,
        summaries,
        topicsFor,
        type Publication,
    } from '$lib/data/publications'
    import PublicationLink from './publication_link.svelte'

    export let paper: Publication
    export let nested = false
    export let highlighted = false
    let expanded = false
    let clipped = false
    let panel = ''
    let copyStatus = ''
    let citation: HTMLPreElement

    $: authors = paper.authors.split(/,\s*/).map((text) => ({
        text,
        href: memberLink(text.replace(/^and | \(co-first author\)$/g, '')),
    }))
    $: summary = summaries[paper.id]
    $: topics = topicsFor(paper.id)

    // Measure the full text, including the co-first author notes. Without JS it stays readable.
    function measure(node: HTMLElement) {
        const mobile = matchMedia('(max-width: 600px)')
        function update() {
            const limit = parseFloat(getComputedStyle(node).lineHeight) * 3
            clipped = mobile.matches && node.scrollHeight > limit + 1
        }
        const observer = new ResizeObserver(update)
        observer.observe(node)
        mobile.addEventListener('change', update)
        update()
        return {
            destroy() {
                observer.disconnect()
                mobile.removeEventListener('change', update)
            },
        }
    }
    function toggle(name: string) {
        copyStatus = ''
        panel = panel === name ? '' : name
    }
    async function copyBib() {
        try {
            await navigator.clipboard.writeText(bibtex(paper))
            copyStatus = 'Copied'
        } catch {
            // The clipboard API can be unavailable on an HTTP preview.
            const selection = window.getSelection()
            selection?.selectAllChildren(citation)
            if (document.execCommand?.('copy')) {
                selection?.removeAllRanges()
                copyStatus = 'Copied'
            } else
                copyStatus = 'Text selected. Use your device’s Copy command.'
        }
    }
</script>

<article
    class="pub-card"
    class:highlighted
    id={paper.id}
    aria-labelledby={'title-' + paper.id}
>
    <div class="meta">
        <span class="venue">{paper.venue}</span>
        {#if !nested}
            {#each topics as topic}
                <a href={'/research/' + topic.slug}>{topic.shortTitle}</a>
            {/each}
        {/if}
    </div>
    <div id={'title-' + paper.id} class="title">
        <a href={nested ? paperUrl(paper) : '#' + paper.id}>{paper.title}</a>
    </div>
    <div>
        <div
            id={'authors-' + paper.id}
            use:measure
            class="authors"
            class:clamped={clipped && !expanded}
        >
            {#each authors as author, i}{#if i > 0}{', '}{/if}{#if author.href && (!clipped || expanded)}<a
                        href={author.href}>{author.text}</a
                    >{:else if author.href}<span class="member-name"
                        >{author.text}</span
                    >{:else}{author.text}{/if}{/each}
        </div>
        {#if clipped}
            <button
                class="more"
                type="button"
                aria-expanded={expanded}
                aria-controls={'authors-' + paper.id}
                on:click={() => (expanded = !expanded)}
                >{expanded
                    ? 'Show fewer authors'
                    : 'Show all authors (' + authors.length + ')'}</button
            >
        {/if}
    </div>
    {#if paper.note}<div class="note">{paper.note}</div>{/if}
    <div class="links">
        {#each resources(paper) as link}
            <PublicationLink title={paper.title} {...link} />
        {/each}
        {#if summary && !nested}
            <button
                type="button"
                aria-label="Summary for {paper.title}"
                aria-expanded={panel === 'summary'}
                on:click={() => toggle('summary')}>Summary</button
            >
        {/if}
        <button
            type="button"
            aria-label="BibTeX for {paper.title}"
            aria-expanded={panel === 'bib'}
            on:click={() => toggle('bib')}>BibTeX</button
        >
    </div>
    {#if panel === 'summary'}
        <p class="panel">{summary}</p>
    {:else if panel === 'bib'}
        {@const bib = bibtex(paper)}
        <div class="panel">
            <pre bind:this={citation}>{bib}</pre>
            <div class="links">
                <button type="button" on:click={copyBib}>Copy BibTeX</button>
                <a
                    download={paper.id + '.bib'}
                    href={'data:text/plain;charset=utf-8,' +
                        encodeURIComponent(bib + '\n')}>Download .bib</a
                >
                <span role="status">{copyStatus}</span>
            </div>
        </div>
    {/if}
</article>

<style>
    .pub-card {
        display: grid;
        grid-template-columns: minmax(0, 1fr);
        gap: 0.4rem;
        margin-block: 1.25rem;
        font-size: 0.93rem;
        scroll-margin-top: 3rem;
        overflow-wrap: anywhere;
    }
    :global(.pub-card) + .pub-card {
        border-top: 1px solid var(--rule);
        padding-top: 1.25rem;
    }
    .pub-card.highlighted .venue,
    .pub-card:target .venue {
        background: var(--amber);
        color: var(--ocean);
    }
    .meta,
    .links {
        display: flex;
        flex-wrap: wrap;
        gap: 0.25rem 0.95rem;
        align-items: center;
    }
    .meta {
        font-size: 0.82rem;
    }
    .venue {
        color: var(--primary);
        background: var(--wash);
        padding: 0.17rem 0.55rem;
        border-radius: 0.3rem;
        font-weight: 650;
        letter-spacing: 0.015em;
    }
    .title {
        font-weight: 650;
        font-size: 1.12rem;
        line-height: 1.36;
        letter-spacing: -0.015em;
    }
    .pub-card .title a:not(:hover, :focus-visible),
    .pub-card .authors a:not(:hover, :focus-visible) {
        text-decoration: none;
    }
    .authors {
        line-height: 1.55;
    }
    .authors a,
    .member-name {
        font-weight: 550;
    }
    .authors.clamped {
        display: -webkit-box;
        line-clamp: 3;
        -webkit-line-clamp: 3;
        -webkit-box-orient: vertical;
        overflow: hidden;
    }
    .note {
        font-style: italic;
    }
    .links,
    .more {
        font-weight: 600;
        font-size: 0.875rem;
    }
    button {
        color: var(--primary);
        text-decoration: underline var(--brand);
        text-underline-offset: 0.2em;
        min-height: 1.6rem;
    }
    button:hover,
    button[aria-expanded='true'] {
        text-decoration-thickness: 2px;
    }
    @media (max-width: 600px) {
        .pub-card {
            margin-block: 1rem;
            gap: 0.32rem;
        }
        :global(.pub-card) + .pub-card {
            padding-top: 1rem;
        }
        .links {
            gap: 0.18rem 0.8rem;
        }
        .meta {
            gap: 0.18rem 0.75rem;
        }
    }
    .panel {
        margin: 0.2rem 0 0;
        background: var(--wash);
        padding: 1rem;
        border-radius: 0.35rem;
    }
    pre {
        white-space: pre-wrap;
        overflow-wrap: anywhere;
        font-size: 0.815rem;
        margin-bottom: 0.7rem;
    }
</style>
