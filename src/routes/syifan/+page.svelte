<script>
    import ResearchInterests from '$src/lib/components/research_interests.svelte'
    import Seo from '$components/seo.svelte'
    import '$src/app.css'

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

<div>
    <p>
        I am the Class of 1953 Associate Professor of Computer Science at
        William & Mary. I am the lead of <a href="/"
            >HUSCARL (Human-Centered System & Computer Architecture Lab)</a
        >. I received my Ph.D. degree from the Department of Electrical and
        Computer Engineering at Northeastern University in 2020. My research
        interests lie in GPU architecture, performance evaluation, and
        performance modeling.
    </p>

    <section class="join">
        <h2>Join My Lab</h2>

        <p>
            If you are interested in joining HUSCARL, either as a Ph.D.
            student, master's student, undergraduate researcher, or research
            intern, you can contact me by sending an email to
            <a href="mailto:profyifansun@gmail.com">profyifansun@gmail.com</a>.
            Feel free to tell me what you’d like to explore, when you could
            start, and about a project you’re proud of.
        </p>
    </section>
    <ResearchInterests />
</div>

<style>
    .join {
        margin-top: 1.75rem;
        padding: 1.25rem 1.5rem;
        background: var(--wash);
        border-left: 4px solid var(--amber);
        border-radius: 0.45rem;
    }
    .join h2 {
        font-size: 1.35rem;
    }
    p:first-child {
        margin-top: 0;
    }
</style>
