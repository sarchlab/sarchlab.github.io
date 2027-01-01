<script>
    import Nav from '$components/nav.svelte'
    import LabShell from '$components/lab_shell.svelte'
</script>

<LabShell>
    <Nav
        slot="navigation"
        logoLink="/akita"
        logoAlt="Akita home"
        logoImg="/akita_logo.png"
        navItems={[
            { name: 'HUSCARL', link: '/' },
            { name: 'Software', link: '/software' },
        ]}
    />
    <main class="project page-content">
        <slot />
    </main>
</LabShell>

<style>
    .project {
        width: var(--measure);
        margin-inline: auto;
        padding-bottom: 2.5rem;
    }
    .project :global(.block-content) {
        width: 100%;
        max-width: 64rem;
        padding: 2rem 0;
        margin-inline: auto;
    }
    .project :global(.block:first-child) {
        background: var(--wash);
        border-block: 1px solid var(--rule);
        padding-inline: 5%;
        margin-bottom: 1rem;
    }
    .project :global(.block h1) {
        font-size: clamp(2rem, 3vw, 2.8rem);
        line-height: 1.14;
        letter-spacing: -0.035em;
        text-wrap: balance;
    }
    .project :global(.block h2) {
        margin-bottom: 1.25rem;
        width: 100%;
    }
    .project :global(button) {
        color: var(--primary);
        font-weight: 600;
        text-decoration: underline var(--brand);
        text-underline-offset: 0.25rem;
    }
    .project :global(.block .button) {
        background: var(--amber);
        color: var(--ocean);
    }
    .project :global(table) {
        table-layout: fixed;
        font-size: 0.94rem;
    }
    .project :global(iframe) {
        max-width: 100%;
    }
    @media (max-width: 600px) {
        .project :global(#schedule td) {
            padding: 0.6rem 0.25rem;
        }
    }
</style>
