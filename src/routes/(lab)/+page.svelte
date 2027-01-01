<script>
    import News from '$components/news.svelte'
    import LabIntro from '$components/labintro.svelte'
    import { Mail } from 'lucide-svelte'
    import ResearchInterests from '$components/research_interests.svelte'
    import Sponsor from '$components/sponsor.svelte'
    import Seo from '$components/seo.svelte'
    import '$src/app.css'

    const organizationStructuredData = {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        '@id': 'https://huscarl.studio/#organization',
        name: 'HUSCARL',
        alternateName: 'Human-Centered System & Computer Architecture Lab',
        url: 'https://huscarl.studio/',
        logo: 'https://huscarl.studio/branding/huscarl_full_light.png',
        parentOrganization: {
            '@type': 'CollegeOrUniversity',
            name: 'William & Mary',
            url: 'https://www.wm.edu/',
        },
        sameAs: ['https://github.com/sarchlab'],
    }
</script>

<Seo
    title="HUSCARL | Human-Centered System & Computer Architecture Lab"
    description="HUSCARL at William & Mary develops human-centered computer architecture tools, open-source simulators, visualizations, and AI agents."
    path="/"
    structuredData={organizationStructuredData}
/>

<main>
    <LabIntro />
    <div class="columns with-news">
        <ResearchInterests />
        <News featured />
    </div>

    <section id="join">
        <div>
            <h2>Join HUSCARL</h2>
            <p>
                Interested in joining us as a Ph.D. student, master’s student,
                undergraduate researcher, or research intern? Email
                <a href="/syifan">Yifan Sun</a>. You can include what you’d
                like to explore, when you could start, and a project you’re
                proud of.
            </p>
        </div>
        <a class="contact" href="mailto:profyifansun@gmail.com">
            <Mail size={18} /> profyifansun@gmail.com
        </a>
    </section>

    <section class="sponsors">
        <h2>Sponsors</h2>
        <Sponsor img="NSF_logo.png" name="U.S. National Science Foundation" />
        <Sponsor
            img="AMD_Logo.svg.png"
            name="Advanced Micro Devices"
            invertInDark
        />
    </section>
</main>

<style>
    .columns,
    #join,
    .sponsors {
        width: var(--measure);
        margin-inline: auto;
    }

    .columns {
        padding-block: 3rem;
    }

    p {
        font-size: 0.97rem;
        line-height: 1.6;
        color: var(--copy);
    }

    #join {
        display: flex;
        gap: 1.25rem 3rem;
        align-items: center;
        justify-content: space-between;
        padding: 2rem;
        background: var(--wash);
        border-left: 4px solid var(--amber);
        border-radius: 0.45rem;
    }

    #join p {
        max-width: 70ch;
    }

    .contact {
        display: inline-flex;
        align-items: center;
        gap: 0.6rem;
        padding: 0.8rem 1rem;
        color: var(--ocean);
        background: var(--amber);
        font-weight: 600;
        border-radius: 0.45rem;
        text-decoration: none;
    }

    .contact:hover {
        text-decoration: underline;
    }

    .sponsors {
        display: flex;
        flex-wrap: wrap;
        gap: 1rem 3rem;
        align-items: center;
        padding-block: 3rem;
    }

    .sponsors :global(img) {
        height: 3.5rem;
        width: 7rem;
    }

    .sponsors :global(.text-lg) {
        font-size: 0.9rem;
    }

    @media (max-width: 1024px) {
        #join {
            flex-direction: column;
            align-items: flex-start;
            padding: 1.5rem 1rem;
        }
    }

    @media (max-width: 620px) {
        .contact {
            font-size: 0.875rem;
            padding-inline: 0.65rem;
        }

        .sponsors {
            flex-direction: column;
        }
    }
</style>
