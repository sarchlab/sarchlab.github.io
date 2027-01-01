<script lang="ts">
    import AkitaDescription from './akita_description.svelte'
    import AkitaEnabledResearch from './akita_enabled_research.svelte'
    import AkitaSubProject from './akita_sub_project.svelte'
    import Seo from '$components/seo.svelte'
</script>

<Seo
    title="Akita | Computer Architecture Simulation Framework"
    description="Akita is a flexible, high-performance simulation framework for building and analyzing computer architecture models."
    path="/akita"
    image="/akita_logo.png"
    imageAlt="Akita simulator logo"
/>

<div class="overview">
    <AkitaDescription />
    <AkitaSubProject />

    <section id="events" aria-labelledby="events-title">
        <h2 id="events-title" class="section-heading">Events</h2>
        <div class="event">
            <time datetime="2024-03-13">Mar 13, 2024</time>
            <a href="/akita/akita24">
                The First Lightweight Workshop on Akita and MGPUSim (Akita '24)
            </a>
        </div>
    </section>

    <section id="research" aria-labelledby="research-title">
        <AkitaEnabledResearch />
    </section>
</div>

<style>
    .overview {
        max-width: 57rem;
        margin-inline: auto;
        padding-block: clamp(1.375rem, 2.6vw, 2.5rem) 1.5rem;
    }

    .overview > section {
        margin-top: clamp(2.25rem, 4vw, 3.25rem);
    }

    .overview :global(h2.section-heading) {
        font-size: clamp(1.3rem, 1.8vw, 1.55rem);
    }

    .event {
        display: flex;
        align-items: baseline;
        flex-wrap: wrap;
        gap: 0.4rem 1.25rem;
        font-size: 0.97rem;
    }

    time {
        font-size: 0.9rem;
        color: var(--primary);
        font-weight: 600;
    }

    time::before {
        content: '';
        display: inline-block;
        background: var(--amber);
        width: 0.5625rem;
        height: 0.5625rem;
        margin-right: 0.65rem;
        border-radius: 50%;
    }
</style>
