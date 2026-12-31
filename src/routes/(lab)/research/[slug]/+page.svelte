<script lang="ts">
    import '$src/app.css'
    import PublicationList from '$lib/components/publication_list.svelte'
    import LabPage from '$components/lab_page.svelte'
    import Seo from '$lib/components/seo.svelte'
    import type { PageData } from './$types'

    import { resources, paperUrl } from '$lib/data/publications'
    import PublicationLink from '$components/publication_link.svelte'
    export let data: PageData
    $: example = data.topic.example
    $: paper = data.examplePaper
</script>

<Seo
    title="HUSCARL | {data.topic.title}"
    description={data.topic.summary}
    path="/research/{data.topic.slug}"
/>

<LabPage title={data.topic.title} research sidebar>
    <svelte:fragment slot="links">
        <a
            href="/research/{data.previousTopic.slug}"
            aria-label="Previous topic: {data.previousTopic.title}"
            rel="prev">← Previous</a
        >
        <a
            href="/research/{data.nextTopic.slug}"
            aria-label="Next topic: {data.nextTopic.title}"
            rel="next">Next →</a
        >
    </svelte:fragment>
    <article>
        <figure>
            <img
                src="/research/overview/{data.topic.slug}.webp"
                alt={data.topic.figure.alt}
                width={data.topic.figure.width}
                height={data.topic.figure.height}
                class="block h-auto w-full rounded-lg"
                fetchpriority="high"
            />
            <figcaption>{data.topic.figure.caption}</figcaption>
        </figure>

        <section aria-labelledby="research-questions">
            <h2 id="research-questions" class="section-heading">
                Research questions
            </h2>
            <ul class="list-disc space-y-2 pl-6">
                {#each data.topic.questions as question}
                    <li>{question}</li>
                {/each}
            </ul>
        </section>

        <section aria-labelledby="example-title" class="example">
            <h2 class="section-heading" id="example-title">
                {example.source}
            </h2>
            <figure>
                <img
                    src="/research/selected/{example.image}.svg"
                    alt={example.alt}
                    width={example.width}
                    height={example.height}
                    loading="lazy"
                />
                <figcaption>
                    <div><strong>{example.title}</strong> {example.body}</div>
                </figcaption>
            </figure>
            <div class="resources">
                <a
                    href={paperUrl(paper)}
                    aria-label="Publication and authors for {paper.title}"
                    >{paper.venue} paper</a
                >
                {#each resources(paper).filter((l) => l.text !== 'DOI' || !paper.links.some((p) => p.text === 'PDF')) as resource}
                    <PublicationLink title={paper.title} {...resource} />
                {/each}
            </div>
        </section>

        <section aria-labelledby="related-software">
            <h2 id="related-software" class="section-heading">
                Related software
            </h2>
            <ul class="resources">
                {#each data.topic.software as software}
                    <li><a href={software.href}>{software.name}</a></li>
                {/each}
            </ul>
        </section>

        <section aria-labelledby="publications">
            <h2 id="publications" class="section-heading">Publications</h2>
            <PublicationList nested publications={data.publications} />
        </section>
        {#if data.architecturePublications.length}
            <section aria-labelledby="architecture">
                <h2 id="architecture" class="section-heading">
                    GPU Architecture
                </h2>
                <PublicationList
                    nested
                    publications={data.architecturePublications}
                />
            </section>
        {/if}
    </article>
</LabPage>

<style>
    .example figure {
        background: #eff8fc;
        border-radius: 0.5rem;
        overflow: hidden;
    }
    .example img {
        display: block;
        width: 100%;
        max-width: 36rem;
        height: auto;
        margin: 0 auto;
    }
    .example figcaption {
        background: var(--paper);
        margin: 0;
        padding-top: 1rem;
    }
    .example strong {
        color: var(--primary);
        display: block;
        margin-bottom: 0.22rem;
    }
    .resources {
        display: flex;
        flex-wrap: wrap;
        gap: 0.4rem 1.2rem;
        font-size: 0.93rem;
        font-weight: 600;
    }
    .example .resources {
        margin: 1rem 0 0 2.3rem;
    }
    @media (max-width: 600px) {
        .example .resources {
            margin-left: 0;
        }
    }
    figcaption {
        display: flex;
        gap: 0.8rem;
        margin-top: 1rem;
        font-size: 0.96875rem;
        line-height: 1.6;
        text-wrap: pretty;
    }

    figcaption::before {
        content: '';
        flex: 0 0 1.5rem;
        height: 3px;
        margin-top: calc(0.8em - 1.5px);
        background: var(--amber);
    }
</style>
