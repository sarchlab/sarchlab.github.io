<script lang="ts">
    import { ArrowRight } from 'lucide-svelte'
    import { news } from '$lib/data/news'

    import { paperById, paperUrl } from '$lib/data/publications'

    export let archive = false
    export let featured = false

    const minEntries = 5
    const maxEntries = 12
    let visibleCount = minEntries

    const dateOptions: Intl.DateTimeFormatOptions = {
        month: 'short',
        year: 'numeric',
        timeZone: 'UTC',
    }
    const month = new Intl.DateTimeFormat('en-US', dateOptions)
    const day = new Intl.DateTimeFormat('en-US', {
        ...dateOptions,
        day: 'numeric',
    })
    $: entries = archive ? news : news.slice(0, maxEntries)

    function fitSidebar(feed: HTMLElement) {
        if (archive || typeof ResizeObserver === 'undefined') return

        const content = feed.previousElementSibling
        if (!content) return

        const list = feed.querySelector('ul')!
        const items = Array.from(list.children)
        const link = feed.querySelector('.all-news')!

        const measure = () => {
            if (!feed.offsetWidth || !items.length) return

            // Compare the two columns' bottom edges, including the link's margin.
            const linkSpace =
                link.getBoundingClientRect().bottom -
                list.getBoundingClientRect().bottom
            let available =
                content.getBoundingClientRect().bottom -
                items[0].getBoundingClientRect().top -
                linkSpace
            let count = 0
            for (const item of items) {
                available -= item.getBoundingClientRect().height
                if (available < 0) break
                count++
            }
            visibleCount = Math.max(minEntries, count)
        }

        let frame: number
        const observer = new ResizeObserver(() => {
            cancelAnimationFrame(frame)
            frame = requestAnimationFrame(measure)
        })
        observer.observe(content)
        observer.observe(link)
        for (const item of items) observer.observe(item)

        return {
            destroy() {
                observer.disconnect()
                cancelAnimationFrame(frame)
            },
        }
    }
</script>

<svelte:element
    this={archive ? 'div' : 'aside'}
    use:fitSidebar
    class="news-feed"
    class:archive
    class:featured
    id="news"
    aria-labelledby={archive ? undefined : 'news-title'}
>
    {#if !archive}
        <h2 id="news-title">Lab News</h2>
    {/if}
    <ul>
        {#each entries as entry, index}
            <li class:overflow-entry={!archive && index >= visibleCount}>
                <time datetime={entry.date}>
                    {(entry.date.length === 7 ? month : day).format(
                        new Date(entry.date)
                    )}
                </time>
                {#each entry.content as part}
                    {#if typeof part === 'string'}
                        {part}
                    {:else if 'href' in part}
                        <a href={part.href}>{part.text}</a>
                    {:else}
                        {@const paper = paperById(part.paper)}
                        <a class="news-paper" href={paperUrl(paper)}
                            >{paper.title}</a
                        >
                    {/if}
                {/each}
            </li>
        {/each}
    </ul>
    {#if !archive}
        <a class="all-news" href="/news">
            All news <ArrowRight size={16} aria-hidden="true" />
        </a>
    {/if}
</svelte:element>

<style>
    .news-feed .news-paper {
        padding-block: 0.22em;
        box-decoration-break: clone;
        -webkit-box-decoration-break: clone;
        text-decoration-color: color-mix(
            in srgb,
            var(--brand) 55%,
            transparent
        );
    }
    .news-feed .news-paper:hover {
        text-decoration-color: var(--brand);
    }
</style>
