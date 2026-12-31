<script lang="ts">
    import ResearchTopic from '$components/research_topic.svelte'
    import { researchTopics } from '$lib/data/research_topics'
    import Seo from '$components/seo.svelte'
    import '$src/app.css'
    import type { PageData } from './$types'

    export let data: PageData

    const interests: Record<string, string> = {
        'human-centered-performance-analysis':
            'I design visual tools that help architects trace a GPU slowdown back to the events that caused it.',
        'ai-agents-for-systems-research':
            'I study how researchers can delegate experiments to AI agents and check the evidence behind each result.',
        'performance-modeling-ai-workloads':
            'I build simulators to predict how long a training run will take when it spans thousands of GPUs.',
        'wafer-scale-multi-gpu':
            'I explore how GPUs can share memory efficiently when data has to travel across a wafer or between chips.',
    }

    const personStructuredData = {
        '@context': 'https://schema.org',
        '@type': 'ProfilePage',
        mainEntity: {
            '@type': 'Person',
            '@id': 'https://huscarl.studio/syifan#person',
            name: 'Yifan Sun',
            alternateName: '孙轶凡',
            url: 'https://huscarl.studio/syifan',
            image: 'https://huscarl.studio/yifan_profile.png',
            jobTitle: 'Class of 1953 Associate Professor of Computer Science',
            affiliation: {
                '@type': 'CollegeOrUniversity',
                name: 'William & Mary',
                url: 'https://www.wm.edu/',
            },
            memberOf: {
                '@id': 'https://huscarl.studio/#organization',
                '@type': 'Organization',
                name: 'HUSCARL',
            },
            sameAs: [
                'https://scholar.google.com/citations?user=LZg-kGAAAAAJ&hl=en',
                'https://github.com/syifan',
            ],
        },
    }
</script>

<Seo
    title="Yifan Sun | Computer Architecture Researcher"
    description="Yifan Sun is the Class of 1953 Associate Professor of Computer Science at William & Mary and leads HUSCARL."
    path="/syifan"
    image="/yifan_profile.png"
    imageAlt="Yifan Sun"
    type="profile"
    structuredData={personStructuredData}
/>

<div class="bio">
    <p>
        I am the Class of 1953 Associate Professor of Computer Science at
        William &amp; Mary, where I lead <a href="/">HUSCARL</a>, the
        Human-Centered System &amp; Computer Architecture Lab.
    </p>
    <p>
        I study the human side of chip design. When a GPU slows down, how does
        an architect figure out what to change? My students and I build
        simulators and visualization tools to help designers investigate
        questions like this. I also study how AI can help people explore new
        GPU architectures and test their ideas.
    </p>
    <p>
        I earned my Ph.D. in Electrical and Computer Engineering from
        Northeastern University in 2020.
    </p>
</div>

<section class="students">
    <h2>Prospective Students</h2>
    <p>
        If you’re interested in working with me, <a
            href="mailto:profyifansun@gmail.com">email me</a
        >
        about a question you’d like to explore or a project you enjoyed building.
    </p>
</section>

<section id="research">
    <h2 class="section-heading">Research Interests</h2>
    {#each researchTopics as topic}
        <ResearchTopic
            topic={{
                ...topic,
                summary: interests[topic.slug] ?? topic.summary,
            }}
        />
    {/each}
</section>

<section id="honors">
    <h2 class="section-heading">Selected Honors</h2>
    <ul>
        {#each data.honors as honor}
            <li>
                <time datetime={honor.date}>{honor.date}</time>
                <div><strong>{honor.title}</strong> · {honor.venue}</div>
            </li>
        {/each}
    </ul>
</section>

<section id="talks">
    <h2 class="section-heading">Selected Talks</h2>
    <ul>
        {#each data.talks as talk}
            <li>
                <span>{talk.date}</span>
                <div>
                    <strong>{talk.title}</strong>
                    <div>{talk.venue}</div>
                </div>
            </li>
        {/each}
    </ul>
</section>

<style>
    .bio p:first-child {
        margin-top: 0;
    }
    .bio p + p {
        margin-top: 0.9rem;
    }
    .students {
        margin-top: 1.75rem;
    }
    .students h2 {
        font-size: 1.2rem;
        letter-spacing: -0.02em;
    }
    #honors {
        margin-top: 1rem;
    }
    #talks {
        margin-top: 2.5rem;
    }
    li {
        display: grid;
        grid-template-columns: 4.2rem minmax(0, 1fr);
        gap: 0.7rem;
        align-items: baseline;
        font-size: 0.93rem;
    }
    li + li {
        margin-top: 0.85rem;
    }
    li > time,
    li > span {
        font-size: 0.86rem;
        font-variant-numeric: tabular-nums;
    }
    strong {
        color: var(--primary);
        font-weight: 600;
    }
    @media (max-width: 400px) {
        li {
            grid-template-columns: minmax(0, 1fr);
            gap: 0.1rem;
        }
    }
</style>
