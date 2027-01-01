<script lang="ts">
    import { ArrowUpRight } from 'lucide-svelte'
    import type { ResearchTopic } from '$lib/data/research_topics'

    export let topic: ResearchTopic
</script>

<a class="topic" href="/research/{topic.slug}" aria-label={topic.title}>
    <img
        src="/research/topics/{topic.slug}.webp"
        alt=""
        width={topic.figure.width}
        height={topic.figure.height}
        loading="lazy"
    />
    <h3>{topic.title} <ArrowUpRight size={18} /></h3>
    <p>{topic.summary}</p>
</a>

<style>
    .topic {
        display: grid;
        grid-template-columns: min(26%, 12rem) minmax(0, 1fr);
        gap: 0.45rem 1.35rem;
        padding-block: 1.55rem;
        text-decoration: none;
        align-items: start;
    }

    .topic img {
        grid-row: span 2;
        width: 100%;
        height: auto;
        border-radius: 0.5rem;
    }

    :global(.topic) + .topic {
        border-top: 1px solid var(--rule);
    }

    h3 {
        font-size: clamp(1.1rem, 1.44vw, 1.3rem);
        line-height: 1.3;
        letter-spacing: -0.02em;
        color: var(--primary);
        font-weight: 650;
        display: flex;
        gap: 0.55rem;
        align-items: baseline;
        justify-content: space-between;
    }

    h3 :global(svg) {
        flex-shrink: 0;
        color: var(--brand);
        align-self: flex-start;
        margin-top: 0.2rem;
    }

    .topic:hover h3 {
        text-decoration: underline var(--brand);
        text-underline-offset: 4px;
    }

    p {
        font-size: 0.97rem;
        line-height: 1.6;
        color: var(--copy);
    }

    @media (max-width: 620px) {
        .topic {
            grid-template-columns: min(33%, 7.5rem) minmax(0, 1fr);
            align-items: center;
            gap: 0.75rem 0.9rem;
            padding-block: 1.25rem;
        }

        .topic img {
            grid-row: auto;
        }

        .topic h3 {
            font-size: 1.0625rem;
            text-wrap: balance;
            gap: 0.3rem;
        }

        .topic p {
            grid-column: 1 / -1;
        }
    }
</style>
